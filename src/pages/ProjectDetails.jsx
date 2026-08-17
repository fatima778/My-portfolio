import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./ProjectDetails.css";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) return <Navigate to="/" replace />;

  const { caseStudy } = project;

  return (
    <>
      <Navbar />
      <main className="case-study">
        <div className="section case-study__hero" style={{ "--accent": project.accent }}>
          <Link to="/#projects" className="case-study__back">← Back to Projects</Link>
          <span className="section-eyebrow">{project.category}</span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {project.title}
          </motion.h1>
          <p className="case-study__tagline">{project.tagline}</p>

          <div className="case-study__actions">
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

        <div className="section case-study__body">
          <div className="case-study__block">
            <h3>Overview</h3>
            <p>{project.description}</p>
          </div>

          <div className="case-study__block">
            <h3>Problem</h3>
            <p>{caseStudy.problem}</p>
          </div>

          <div className="case-study__block">
            <h3>Solution</h3>
            <p>{caseStudy.solution}</p>
          </div>

          <div className="case-study__block">
            <h3>Architecture</h3>
            <p>{caseStudy.architecture}</p>
          </div>

          <div className="case-study__block">
            <h3>Challenges</h3>
            <p>{caseStudy.challenges}</p>
          </div>

          <div className="case-study__block">
            <h3>Highlights</h3>
            <ul className="case-study__highlights">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="case-study__block">
            <h3>Tech Stack</h3>
            <ul className="case-study__tech">
              {project.technologies.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
