import { motion } from "framer-motion";
import portrait from "../../assets/hero/portrait-circle.jpg";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div
        className="hero__bg-wrap"
        initial={{ scale: 1.18, rotate: -2, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      >
        <img src={portrait} alt="Fatima Khalid Siddiqui" className="hero__bg-image" />
      </motion.div>
      <div className="hero__bg-scrim" aria-hidden="true" />


      <div className="hero__layout">
        <motion.div
          className="hero__block hero__block--left"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-eyebrow hero__eyebrow">
            Software Engineering Student · Full-Stack Developer
          </p>
          <h1 className="hero__title">
            Hi, I'm Fatima.
            <br />
            I Build Digital
            <br />
            Experiences.
          </h1>
        </motion.div>

        <motion.div
          className="hero__block hero__block--right"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="hero__sub">
            Final-semester Software Engineering student building full-stack
            web applications, interactive experiences and production-style
            products with modern web technologies.
          </p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#resume" className="btn btn-ghost">
              Download Resume
            </a>
            <a href="#contact" className="hero__link">
              Let's Connect →
            </a>
          </div>
        </motion.div>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
