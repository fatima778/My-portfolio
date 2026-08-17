import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <h4>FATIMA KHALID</h4>
          <p>Software Engineer • Full-Stack Developer • 3D Web Enthusiast</p>
        </div>

        <div className="footer__links">
          <a href="https://github.com/fatima778" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/fatima-khalid-siddiqui" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:uroojfatimakhalid740@gmail.com">Email</a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Fatima Khalid Siddiqui</span>
        <span>Built with React + Three.js</span>
      </div>
    </footer>
  );
}
