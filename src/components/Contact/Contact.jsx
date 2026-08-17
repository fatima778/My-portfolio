import { motion } from "framer-motion";
import { perspectiveReveal, perspectiveStyle } from "../../utils/motionVariants";
import "./Contact.css";

const CHANNELS = [
  {
    label: "Email",
    icon: "✉️",
    value: "uroojfatimakhalid740@gmail.com",
    href: "mailto:uroojfatimakhalid740@gmail.com",
  },
  {
    label: "LinkedIn",
    icon: "💼",
    value: "/in/fatima-khalid-siddiqui",
    href: "https://linkedin.com/in/fatima-khalid-siddiqui",
  },
  {
    label: "GitHub",
    icon: "💻",
    value: "@fatima778",
    href: "https://github.com/fatima778",
  },
  {
    label: "WhatsApp",
    icon: "📱",
    value: "+92 334 2086611",
    href: "https://wa.me/923342086611",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <p className="section-eyebrow">Contact</p>
      <h2 className="section-heading">
        Let's Build Something Worth Remembering.
      </h2>
      <p className="section-sub">
        Have a project idea? Looking for a developer? Let's talk.
      </p>

      <div className="contact__grid">
        {CHANNELS.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            className="contact__card glass"
            style={perspectiveStyle}
            {...perspectiveReveal(i * 0.06)}
            whileHover={{ y: -4 }}
          >
            <span className="contact__icon" aria-hidden="true">{c.icon}</span>
            <span className="contact__label">{c.label}</span>
            <span className="contact__value">{c.value}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
