import { useEffect, useRef } from "react";

/**
 * Tracks page scroll as a 0–1 progress value and writes it into a ref
 * (not state) so consumers can read it inside a useFrame loop every
 * frame without triggering React re-renders on every scroll tick.
 */
export function useScrollProgress() {
  const progressRef = useRef(0);

  useEffect(() => {
    function update() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current = scrollable > 0 ? window.scrollY / scrollable : 0;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return progressRef;
}
