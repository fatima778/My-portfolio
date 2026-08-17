# Fatima Khalid Siddiqui — 3D Developer Portfolio

Built with React + Vite + React Three Fiber, following the PRD in full: Navbar, 3D Hero, About, Journey timeline, alternating Featured Projects with case-study pages, Skills constellation, Certificates lightbox, GitHub contribution graph, Resume, and a link-only Contact section (no backend).

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Where to edit content

Everything content-related lives in `src/data/`:

- `projects.js` — all 6 projects with live/GitHub links already wired in, plus case-study copy (problem/solution/architecture/challenges).
- `experience.js` — `education` (2 entries) and `experience` (work timeline), pulled from your resume.
- `skills.js` — the technology constellation nodes.
- `certificates.js` — your 4 real certificates (HP LIFE, Deloitte/Forage, Saylani Web & Mobile App Dev, FemHack 2025), rendered from `src/assets/certificates/*.jpg` (converted from your certificate PDFs).

Other things already plugged in:

- **Resume PDF:** your actual resume is at `public/resume.pdf` — both "View Resume" and "Download CV" use it.
- **Contact email:** `uroojfatimakhalid740@gmail.com`, used in Contact + Footer.
- **Project links:** live Vercel URLs + GitHub repo links are filled in for Khizex Grocery, Stokeflame, BlackRoot, WorkForge, CosmosHub, and AI Healthcare (live only, since that one's a team repo).

Still placeholder — update these yourself:

- LinkedIn URL in `Contact.jsx`/`Footer.jsx` (currently `/in/fatima-khalid-siddiqui`, confirm it's correct).
- WhatsApp number in `Contact.jsx` (currently `+92 334 2086611`, matches your resume).

## Ambient motion

- `src/components3D/AmbientScene` — a real **Three.js / React Three Fiber** scene: a drifting particle field (~220 points, violet→pink gradient) plus a slow shader-based "liquid flow" gradient plane behind it. Mounted once, fixed, behind all content (`z-index: -5`).
- `src/components/AmbientParticles/AmbientBackground.jsx` — lazy-loads the above scene (`React.lazy` + `Suspense`) so it's code-split into its own chunk and doesn't block the initial page load, and automatically disables on mobile / `prefers-reduced-motion` via `useReducedExperience`.
- `src/components/AmbientBlobs` — pure-CSS soft, liquid-morphing gradient blobs dropped into the background of About, Experience, Projects, Skills, Certificates, and Contact (no Three.js needed for these — kept lightweight).
- `src/components/FloatingMorph` — the sitewide morphing icon badge (GSAP MorphSVGPlugin), bottom-right corner, with a real-time-rendered spin/sheen.

## 3D & performance notes

- The hero 3D scene (`src/components3D/HeroScene/HeroScene.jsx`) is lazy-loaded and swapped for a static gradient fallback on mobile widths or when the OS `prefers-reduced-motion` is set (`src/hooks/useReducedExperience.js`).
- A boot-style **loading screen** (`src/components/LoadingScreen`) plays once per page load before the site reveals itself.
- The hero uses the `smokey-fluid-cursor` package for a WebGL fluid trail that follows the cursor (`src/components/Hero/FluidCursor.jsx`) — note that this library renders its canvas as a fixed, full-page, `z-index: -9999` background, so the effect is visible sitewide behind your content, not just in the hero.
- Floating tech badges (`FloatingTechIcons.jsx`) drift around the hero on screens ≥900px wide.
- The Skills "constellation" and certificate frames use CSS/Framer Motion rather than heavy WebGL, keeping the site fast.
- `HeroScene` is already code-split from the main bundle via dynamic `import()` (`lazy()`), so it only loads when needed.

## Structure

```
src/
├── assets/          images, certificates
├── components/      2D sections (Navbar, Hero, About, Experience, Projects, Skills, Certificates, Github, Resume, Contact, Footer)
├── components3D/     HeroScene (React Three Fiber)
├── data/             projects.js, experience.js, skills.js, certificates.js
├── hooks/            useReducedExperience.js
├── pages/            Home.jsx, ProjectDetails.jsx (case study route: /projects/:id)
├── App.jsx
└── main.jsx
```

## Deploying

Any static host works (Vercel, Netlify, GitHub Pages). Build with `npm run build` and deploy the `dist/` folder. On Vercel: import the repo, framework preset "Vite", no environment variables needed since there's no backend.
