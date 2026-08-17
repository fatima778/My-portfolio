// Shared scroll-reveal used across sections for a more immersive,
// depth-driven entrance (tilts in from a slight 3D perspective rather
// than a flat fade/slide).
export function perspectiveReveal(delay = 0) {
  return {
    initial: { opacity: 0, rotateX: 18, y: 46 },
    whileInView: { opacity: 1, rotateX: 0, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.7, ease: "easeOut", delay },
  };
}

export const perspectiveStyle = { transformPerspective: 800 };
