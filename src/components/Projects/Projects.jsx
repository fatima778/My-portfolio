import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import { perspectiveReveal, perspectiveStyle } from "../../utils/motionVariants";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <p className="section-eyebrow">Projects</p>
      <h2 className="section-heading">What I Can Build.</h2>
      <p className="section-sub">
        Not a list of links — a set of production-style experiences, each
        with its own architecture and story.
      </p>

      <div className="projects__featured">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            className={`project-row ${i % 2 === 1 ? "project-row--reverse" : ""}`}
            style={perspectiveStyle}
            {...perspectiveReveal()}
          >
            <div
              className="project-row__visual glass"
              style={{ "--accent": project.accent }}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="project-row__thumb"
                />
              ) : (
                <span className="project-row__glow" aria-hidden="true" />
              )}
              <span className="project-row__category">{project.category}</span>
            </div>

            <div className="project-row__content">
              <span className="project-row__year">{project.year}</span>
              <h3>{project.title}</h3>
              <p className="project-row__tagline">{project.tagline}</p>
              <p>{project.description}</p>
              <ul className="project-row__tech">
                {project.technologies.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-row__actions">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                    Live Demo ↗
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
