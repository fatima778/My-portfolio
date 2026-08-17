import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./LoadingScreen.css";

export default function LoadingScreen({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1700;

    let raf;
    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setPercent(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <div className="loading-screen__hex-wrap">
            <svg viewBox="0 0 200 200" className="loading-screen__hex loading-screen__hex--a">
              <polygon points="100,10 175,55 175,145 100,190 25,145 25,55" />
            </svg>
            <svg viewBox="0 0 200 200" className="loading-screen__hex loading-screen__hex--b">
              <polygon points="100,10 175,55 175,145 100,190 25,145 25,55" />
            </svg>
            <span className="loading-screen__percent">{percent}%</span>
          </div>

          <div className="loading-screen__label">
            <span>SYSTEM BOOT</span>
            <span className="loading-screen__cursor">|</span>
          </div>

          <div className="loading-screen__bar">
            <motion.div
              className="loading-screen__bar-fill"
              animate={{ width: `${percent}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
