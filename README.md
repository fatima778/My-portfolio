# Fatima Khalid Siddiqui — Portfolio

A dark, animated developer portfolio built with React + Vite. Full-bleed hero with a custom illustration, a live Three.js ambient background, a sitewide morphing tech-stack badge, and a project section backed by real screenshots and live links.

**Live:** [my-portfolio.vercel.app](https://my-portfolio.vercel.app) <!-- update once deployed -->

## Tech stack

- **React 19 + Vite** — component structure, fast dev/build
- **Three.js + React Three Fiber** — the ambient background scene (drifting particles + a shader-based liquid gradient plane), sized dynamically to fill any screen width
- **Framer Motion** — scroll-triggered reveals, page transitions, the loading screen
- **GSAP (MorphSVGPlugin)** — the floating tech-stack badge that continuously morphs between shapes
- **React Router** — client-side routing

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

## Project structure

```
src/
├── App.jsx                      Routes + top-level mounted effects (loading screen,
│                                 ambient background, sitewide cursor effect, floating badge)
├── main.jsx
├── index.css                    Design tokens (colors, spacing) + global styles
│
├── components/
│   ├── Navbar/                  Fixed glass navbar, animated hamburger on mobile
│   ├── Hero/                    Full-bleed image hero, split left/right text layout
│   ├── About/                   Bio + "Digital ID" card
│   ├── Experience/               Education cards + work-experience timeline
│   ├── Projects/                Project rows: thumbnail, description, tech tags, live/GitHub links
│   ├── Skills/                  "Technology Constellation" — orbit layout on desktop,
│   │                             wrapped grid on mobile (tap/hover for details)
│   ├── Certificates/            Certificate grid + lightbox viewer
│   ├── Github/                  GitHub contribution graph embed
│   ├── Resume/                  View/Download resume buttons
│   ├── Contact/                 Contact channel cards (email, LinkedIn, GitHub, WhatsApp)
│   ├── Footer/
│   ├── LoadingScreen/           Boot-style animated intro (hexagon + progress), once per load
│   ├── FloatingMorph/           Sitewide fixed badge that morphs between tech-stack shapes
│   └── CursorEffect/            Sitewide soft cursor/touch trail (canvas, low opacity)
│
├── components3D/
│   └── AmbientScene/            The Three.js scene: particle field + liquid gradient plane,
│                                 dynamically sized to the camera frustum (no fixed-size "box" edges)
│
├── data/                        All editable content lives here
│   ├── projects.js               Projects: title, description, tech, live/GitHub URLs, thumbnail
│   ├── experience.js             education[] and experience[] arrays
│   ├── skills.js                 Skill nodes for the constellation
│   └── certificates.js           Certificates (title, issuer, year, image)
│
├── hooks/
│   └── useReducedExperience.js   Detects mobile width + prefers-reduced-motion
│
├── pages/
│   └── Home.jsx                  Composes all sections in order
│
└── assets/                       Images: hero portrait, project thumbnails, certificates
```

## Editing content

Everything text/data-driven lives in `src/data/`, so most updates don't touch component code:

- **Add/edit a project** → `data/projects.js`. Each entry needs `title`, `description`, `technologies`, `liveUrl`, `githubUrl`, and `image` (import the thumbnail from `src/assets/projects/` at the top of the file). Leave `githubUrl: ""` to hide that button.
- **Add/edit experience or education** → `data/experience.js`.
- **Add/edit a skill** → `data/skills.js`.
- **Add/edit a certificate** → `data/certificates.js`, with the image imported from `src/assets/certificates/`.
- **Resume PDF** → replace `public/resume.pdf` with an updated file; the filename must stay the same (or update the reference in `components/Resume/Resume.jsx`).
- **Contact details** → email/LinkedIn/GitHub/WhatsApp are set directly in `components/Contact/Contact.jsx` and `components/Footer/Footer.jsx`.

## Notable implementation details

- **Ambient background** (`components3D/AmbientScene`) recalculates its plane size every frame from the camera's FOV and aspect ratio, so it always fills the viewport exactly — no gaps on ultra-wide monitors.
- **Cursor/touch effect** listens on `window` rather than the canvas itself, since the canvas has `pointer-events: none` (so it never blocks real clicks) — this is what lets the trail render while leaving every button/link fully clickable underneath.
- **Reduced motion & mobile**: `useReducedExperience()` disables the heavier effects (ambient 3D scene, cursor trail) when the OS `prefers-reduced-motion` is set, respecting accessibility preferences.
- **Skills constellation** renders two different layouts depending on screen width — an orbiting radial layout on desktop, and a simple wrapped grid on mobile — since fixed-width pill nodes don't scale down cleanly at small viewport widths.

## Deploying

Any static host works. On **Vercel**: import the GitHub repo, framework preset auto-detects as **Vite**, build command `npm run build`, output directory `dist` — no environment variables needed, there's no backend.

## Credits

Design, development, and content by Fatima Khalid Siddiqui.
