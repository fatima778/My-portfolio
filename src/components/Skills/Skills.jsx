import { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "../../data/skills";
import { useReducedExperience } from "../../hooks/useReducedExperience";
import "./Skills.css";

export default function Skills() {
  const [active, setActive] = useState(null);
  const { isMobile } = useReducedExperience();
  const radius = 42;

  return (
    <section id="skills" className="section">
      <p className="section-eyebrow">Skills</p>
      <h2 className="section-heading">Technology Constellation.</h2>
      <p className="section-sub">
        {isMobile
          ? "Tap a node to see how it's actually been used, not just a percentage bar."
          : "Hover a node to see how it's actually been used, not just a percentage bar."}
      </p>

      {isMobile ? (
        <div className="constellation constellation--mobile">
          <div className="constellation__core glass constellation__core--static">
            <span>FATIMA</span>
            <small>TECH STACK</small>
          </div>
          <div className="constellation__grid">
            {skills.map((skill, i) => {
              const isActive = active === i;
              return (
                <motion.button
                  key={skill.name}
                  className={`constellation__node constellation__node--grid glass ${isActive ? "constellation__node--active" : ""}`}
                  onClick={() => setActive(isActive ? null : i)}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.94 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                >
                  {skill.name}
                </motion.button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="constellation">
          <div className="constellation__core glass">
            <span>FATIMA</span>
            <small>TECH STACK</small>
          </div>

          {skills.map((skill, i) => {
            const angle = (i / skills.length) * 2 * Math.PI;
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);
            const isActive = active === i;
            return (
              <motion.button
                key={skill.name}
                className={`constellation__node glass ${isActive ? "constellation__node--active" : ""}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                whileHover={{ scale: 1.12 }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
              >
                {skill.name}
              </motion.button>
            );
          })}
        </div>
      )}

      <div className="constellation__detail glass" aria-live="polite">
        {active !== null ? (
          <>
            <h4>{skills[active].name.toUpperCase()}</h4>
            <p>{skills[active].category}</p>
            <span className="constellation__detail-badge">
              Projects: {skills[active].projects}
            </span>
          </>
        ) : (
          <p>{isMobile ? "Tap a node above to see details." : "Hover or focus a node above to see details."}</p>
        )}
      </div>
    </section>
  );
}
