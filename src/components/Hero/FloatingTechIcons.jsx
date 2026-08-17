import { motion } from "framer-motion";

const ICONS = [
  { label: "React", glyph: "⚛", color: "#61dafb", top: "14%", left: "62%", delay: 0 },
  { label: "Node.js", glyph: "⬡", color: "#8cc84b", top: "30%", left: "80%", delay: 0.4 },
  { label: "MongoDB", glyph: "🍃", color: "#4db33d", top: "58%", left: "70%", delay: 0.8 },
  { label: "JavaScript", glyph: "JS", color: "#f0db4f", top: "70%", left: "55%", delay: 1.2 },
  { label: "Three.js", glyph: "△", color: "#c9b6ff", top: "20%", left: "45%", delay: 0.2 },
  { label: "Git", glyph: "⑂", color: "#ff5fb8", top: "50%", left: "88%", delay: 1.6 },
];

export default function FloatingTechIcons() {
  return (
    <div className="floating-tech" aria-hidden="true">
      {ICONS.map((icon) => (
        <motion.div
          key={icon.label}
          className="floating-tech__badge"
          style={{ top: icon.top, left: icon.left, "--icon-color": icon.color }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: [0, -14, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: icon.delay },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: icon.delay },
          }}
        >
          <span className="floating-tech__glyph">{icon.glyph}</span>
          <span className="floating-tech__label">{icon.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
