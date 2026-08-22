# Fatima's Portfolio — Updated Build

## What changed in this update

1. **New file:** `src/hooks/useScrollProgress.js`
   Tracks page scroll as a 0–1 value in a ref (no re-renders), so 3D code can
   read it every animation frame.

2. **New file:** `src/components3D/ScrollScene/ScrollScene.jsx`
   A scroll-driven camera fly-through: the camera travels along a curved path
   through 5 waypoints (Hero → About → Skills → Projects → Contact), each with
   a glowing torus-knot "milestone" object, plus an ambient sparkle field,
   fog, and two-tone cinematic lighting (amber key light / violet rim light).

3. **Edited:** `src/components/AmbientParticles/AmbientBackground.jsx`
   Now lazy-loads `ScrollScene` instead of the original `AmbientScene`. Your
   original particle/shader background is untouched and still sitting at
   `src/components3D/AmbientScene/AmbientScene.jsx` — swap the import back any
   time you want the calmer version instead.

Nothing else in the project was modified — your Hero, About, Skills, Projects,
Experience, Certificates, Contact, Resume, Github, and Footer components are
exactly as you had them.

---

## Before you run it: tune the waypoints

`ScrollScene.jsx` has a `WAYPOINTS` array with placeholder camera positions.
These won't be perfectly synced to your real section heights yet — that's
expected, every scroll-camera build needs this pass:

```js
const WAYPOINTS = [
  { pos: [0, 0, 12], look: [0, 0, 4], color: null },
  { pos: [3.5, 1, 6], look: [1, 0, 2], color: "#f59e0b" },
  // ...
];
```

Run the dev server (steps below), scroll through the real page, and nudge the
`pos`/`look` numbers until the glowing knots roughly line up with the sections
you want them to accent. This is trial-and-error by eye, not something to
solve in the abstract.

---

## Run instructions

### Prerequisites
- **Node.js 18+** installed (check with `node -v`). If you don't have it,
  install from [nodejs.org](https://nodejs.org).

### First-time setup
```bash
# 1. Unzip the project and move into it
cd fatima-portfolio

# 2. Install dependencies (reads package.json — installs React, Vite,
#    three, @react-three/fiber, @react-three/drei, gsap, framer-motion, etc.)
npm install
```

### Development (live preview while you edit)
```bash
npm run dev
```
This starts Vite's dev server — it'll print a local URL, almost always:
```
http://localhost:5173
```
Open that in your browser. Changes to any file save and hot-reload instantly.

### Production build (what you actually deploy)
```bash
npm run build
```
Outputs a `dist/` folder — that's the folder you upload to Vercel, Netlify,
GitHub Pages, or any static host.

### Preview the production build locally (optional sanity check)
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

---

## If something breaks

- **Blank page / console error mentioning `three` or `@react-three`:**
  run `npm install` again — those are the packages that power `ScrollScene`.
- **Camera looks broken or objects are inside-out:** double check you copied
  `ScrollScene.jsx` into `src/components3D/ScrollScene/` (folder name matters,
  it's referenced by that exact path in `AmbientBackground.jsx`).
- **Want the old calm particle background back immediately:** open
  `AmbientBackground.jsx` and change the import path back to
  `../../components3D/AmbientScene/AmbientScene`.
- **Performance feels heavy on mobile:** in `ScrollScene.jsx`, lower the
  sparkle count (currently 300) and/or the `dpr` prop on `<Canvas>`.
