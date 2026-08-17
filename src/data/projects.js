import khizexThumb from "../assets/projects/khizex.jpg";
import blackrootThumb from "../assets/projects/blackroot.jpg";
import cosmoshubThumb from "../assets/projects/cosmoshub.jpg";
import aiHealthcareThumb from "../assets/projects/ai-healthcare.jpg";
import stokeflameThumb from "../assets/projects/stokeflame.jpg";
import workforgeThumb from "../assets/projects/workforge.jpg";
import flashPunchThumb from "../assets/projects/flash-punch.jpg";

export const projects = [
  {
    id: "khizex-grocery",
    title: "Khizex Grocery",
    category: "Full-Stack E-Commerce",
    year: "2026",
    tagline: "Production-style grocery e-commerce with concurrency-safe checkout.",
    description:
      "A production-style grocery e-commerce platform featuring a customer storefront, an admin dashboard, authentication, real-time sync, and a concurrency-safe checkout flow built on atomic MongoDB stock decrements that prevent overselling under concurrent load.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO"],
    liveUrl: "https://khizex-grocerry.vercel.app",
    githubUrl: "https://github.com/fatima778/Khizex_grocerry",
    image: khizexThumb,
    accent: "#9b6bff",
    highlights: [
      "Atomic MongoDB stock decrements to prevent overselling",
      "Real-time inventory & order sync via Socket.IO",
      "Two-way admin/customer support chat",
    ],
  },
  {
    id: "stokeflame",
    title: "Stokeflame",
    category: "3D + Real-Time MERN",
    year: "2026",
    tagline: "A 3D flame you can rotate — the portfolio's own tech, showcased.",
    description:
      "A real-time habit-streak tracking app with JWT auth (httpOnly refresh tokens), role-based user/admin apps, an idempotent cron reminder scheduler, a live-activity admin dashboard with failure-rate alerting, and an interactive 3D flame streak visualization built with React Three Fiber.",
    technologies: ["React", "TypeScript", "React Three Fiber", "Node.js", "Express", "MongoDB", "Socket.IO"],
    liveUrl: "https://stokeflame.vercel.app",
    githubUrl: "https://github.com/fatima778/habit_tracker",
    image: stokeflameThumb,
    highlights: [
      "Interactive 3D streak flame visualization (R3F)",
      "Idempotent cron-based reminder scheduler",
      "Admin dashboard with live activity feed & failure-rate alerting",
    ],
  },
  {
    id: "blackroot",
    title: "BlackRoot",
    category: "Role-Based Access Control System",
    year: "2026",
    tagline: "Server-enforced RBAC across four access tiers.",
    description:
      "A MERN-based forum demonstrating server-enforced role-based access control across four tiers — Guest, Verified, Operative, Sysadmin — with protected routes and backend-enforced authorization on every action.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    liveUrl: "https://blackroots.vercel.app",
    githubUrl: "https://github.com/fatima778/BlackRoot",
    image: blackrootThumb,
    accent: "#c9b6ff",
    highlights: [
      "4-tier RBAC: Guest → Verified → Operative → Sysadmin",
      "Every permission re-checked server-side, not just hidden UI",
      "Protected routes & security-first API design",
    ],
  },
  {
    id: "workforge",
    title: "WorkForge",
    category: "RBAC Workforce Platform",
    year: "2026",
    tagline: "Real, server-enforced RBAC — the final project of the Khizex internship.",
    description:
      "A full-stack workforce management platform built around real, server-enforced role-based access control. Every protected action is re-verified server-side via JWT auth, authorization middleware, ownership checks, and the user's live database record.",
    technologies: ["React (Vite)", "Node.js", "Express", "MongoDB Atlas", "JWT"],
    liveUrl: "https://worksforge.vercel.app",
    githubUrl: "https://github.com/fatima778/WorkForge",
    image: workforgeThumb,
    accent: "#e8c07d",
    highlights: [
      "Viewer / Editor / Admin roles with promotion & demotion",
      "Secure JWT access + refresh tokens with session revocation",
      "Rate limiting, input validation, security headers",
    ],
  },
  {
    id: "ai-healthcare",
    title: "AI Healthcare Platform",
    category: "Team Project · CodeCelix Internship",
    year: "2026",
    tagline: "5-person team build — owned the Doctors & Appointments module.",
    description:
      "A healthcare platform built by a 5-person team during the CodeCelix internship, covering appointments, a medicine store, lab tests, emergency contacts and health blogs. Owned the Doctors module, Appointments, Doctor Search, Booking Flow, Reviews APIs, and the underlying MongoDB models.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://ai-healthcare-website-8w4a-pink.vercel.app",
    githubUrl: "",
    image: aiHealthcareThumb,
    accent: "#7fd8c4",
    highlights: [
      "Owned Doctors & Appointments module end-to-end",
      "Built Doctor Search, Booking Flow, and Reviews APIs",
      "Collaborated across a 5-person cross-functional team",
    ],
  },
  {
    id: "cosmoshub",
    title: "CosmosHub",
    category: "Web3D Experience",
    year: "2026",
    tagline: "A space-themed Web3D showcase — explore in 3D.",
    description:
      "A space-themed Web3D model and photo showcase built for the Khizex internship: a browsable item gallery with category filtering, an item page combining a full photo gallery with an interactive 3D model viewer (orbit, zoom, pan), and an admin panel for managing items.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Three.js", "React Three Fiber"],
    liveUrl: "https://cosmos-hub-by-fatima.vercel.app",
    githubUrl: "https://github.com/fatima778/CosmosHub",
    image: cosmoshubThumb,
    accent: "#8ab6ff",
    highlights: [
      "Interactive 3D gallery with filtering",
      "Admin panel for content management",
      "Built with Three.js + React Three Fiber",
    ],
  },
  {
    id: "flash-punch",
    title: "Flash Punch",
    category: "Business Website · Freelance",
    year: "2026",
    tagline: "A custom-built storefront for an embroidery, print & code shop.",
    description:
      "A business website built from scratch for a friend's embroidery digitizing, custom patch, and screen/DTF printing shop, also covering their graphic design and web/app development services. Includes a services breakdown, a live-styled work-order/pricing panel, a portfolio section, and a quote/contact flow — built with plain HTML, CSS, and JavaScript, no framework.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://flash-punch.vercel.app",
    githubUrl: "https://github.com/fatima778/flash-punch",
    image: flashPunchThumb,
    accent: "#5b8fae",
    highlights: [
      "Built with vanilla HTML/CSS/JS — no framework",
      "Custom pricing/work-order style panel component",
      "Real freelance client project, shipped and live",
    ],
  },
];
