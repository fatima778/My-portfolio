import { motion } from "framer-motion";
import { perspectiveReveal, perspectiveStyle } from "../../utils/motionVariants";
import "./About.css";

const FACTS = [
  { n: "01", label: "Software Engineering Student" },
  { n: "02", label: "Full-Stack Developer" },
  { n: "03", label: "3D Web Enthusiast" },
  { n: "04", label: "Always Building" },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about__text">
        <p className="section-eyebrow">About</p>
        <h2 className="section-heading">More Than Just Code.</h2>
        <p className="section-sub">
          I'm Fatima, a Software Engineering student and full-stack developer
          who enjoys turning ideas into functional, interactive products.
        </p>

        <div className="about__facts">
          {FACTS.map((f, i) => (
            <motion.div
              key={f.n}
              className="about__fact"
              style={perspectiveStyle}
              {...perspectiveReveal(i * 0.06)}
            >
              <span className="about__fact-num">{f.n}</span>
              <span>{f.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="about__card glass"
        style={perspectiveStyle}
        {...perspectiveReveal(0.1)}
      >
        <div className="about__card-glow" aria-hidden="true" />
        <p className="about__card-label">DIGITAL ID</p>
        <h3>FATIMA KHALID</h3>
        <p className="about__card-role">FULL-STACK DEVELOPER</p>
        <p className="about__card-loc">Karachi, Pakistan</p>
        <div className="about__card-stack">
          {["React", "Node.js", "MongoDB", "Three.js"].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
