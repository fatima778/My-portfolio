import { motion } from "framer-motion";
import { experience, education } from "../../data/experience";
import { perspectiveReveal, perspectiveStyle } from "../../utils/motionVariants";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <p className="section-eyebrow">Journey</p>
      <h2 className="section-heading">My Journey</h2>
      <p className="section-sub">
        From client-facing outreach to production-style full-stack builds —
        here's how it's unfolded.
      </p>

      {education.map((edu, i) => (
        <motion.div
          key={i}
          className="education-card glass"
          style={perspectiveStyle}
          {...perspectiveReveal(i * 0.06)}
        >
          <span className="education-card__icon" aria-hidden="true">🎓</span>
          <div>
            <span className="timeline__period">{edu.period}</span>
            <h3>{edu.degree}</h3>
            <p className="timeline__org">{edu.org}</p>
            {edu.description && <p>{edu.description}</p>}
          </div>
        </motion.div>
      ))}

      <h3 className="timeline__label">Work Experience</h3>

      <div className="timeline">
        <div className="timeline__line" aria-hidden="true" />
        {experience.map((item, i) => (
          <motion.div
            key={i}
            className="timeline__item"
            style={perspectiveStyle}
            {...perspectiveReveal(i * 0.06)}
          >
            <div className="timeline__dot" />
            <div className="timeline__card glass">
              <span className="timeline__period">{item.period}</span>
              <h3>{item.title}</h3>
              <p className="timeline__org">{item.org}</p>
              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
