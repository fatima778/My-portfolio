import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificates } from "../../data/certificates";
import { perspectiveReveal, perspectiveStyle } from "../../utils/motionVariants";
import "./Certificates.css";

export default function Certificates() {
  const [open, setOpen] = useState(null);

  return (
    <section id="certificates" className="section">
      <p className="section-eyebrow">Certifications</p>
      <h2 className="section-heading">Continuous Learning.</h2>
      <p className="section-sub">
        Certificates earned along the way — click any frame for the full
        certificate.
      </p>

      <div className="cert-grid">
        {certificates.map((cert, i) => (
          <motion.button
            key={cert.id}
            className="cert-frame glass"
            onClick={() => setOpen(cert)}
            style={perspectiveStyle}
            {...perspectiveReveal(i * 0.06)}
            whileHover={{ rotateX: 4, rotateY: -4, scale: 1.02 }}
          >
            <div className="cert-frame__plate">
              {cert.image ? (
                <img src={cert.image} alt={cert.title} />
              ) : (
                <span className="cert-frame__placeholder">🎓</span>
              )}
            </div>
            <span className="cert-frame__year">
              {cert.year} · {cert.issuer}
            </span>
            <h4>{cert.title}</h4>
            <span className="cert-frame__cta">View Certificate</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="cert-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <motion.div
              className="cert-lightbox__panel glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {open.image ? (
                <img src={open.image} alt={open.title} />
              ) : (
                <div className="cert-lightbox__placeholder">🎓</div>
              )}
              <h3>{open.title}</h3>
              <p>{open.issuer} · {open.year}</p>
              <button className="btn btn-ghost" onClick={() => setOpen(null)}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
