import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="section resume">
      <div className="resume__panel glass">
        <p className="section-eyebrow">Resume</p>
        <h2 className="section-heading">Want the Full Story?</h2>
        <p className="section-sub" style={{ marginBottom: 32 }}>
          Explore my experience, technical skills, projects and professional
          journey in detail.
        </p>
        <div className="resume__actions">
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-ghost">
            View Resume
          </a>
          <a href="/resume.pdf" download="Fatima_Khalid_Siddiqui_Resume.pdf" className="btn btn-primary">
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
