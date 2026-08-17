import { useEffect, useRef } from "react";
import "./CursorEffect.css";

// Soft, low-opacity smoky/circle trail that follows the cursor (or a
// finger drag on touch devices) across the whole site.
const COLORS = ["#c9b6ff", "#f3c6e8", "#e7d9ff", "#ffd9ec", "#9b6bff"];

export default function CursorEffect() {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let lastSpawn = 0;
    const spawn = (x, y) => {
      const now = performance.now();
      if (now - lastSpawn < 22) return; // throttle spawn rate
      lastSpawn = now;

      particles.current.push({
        x,
        y,
        r: Math.random() * 10 + 8,
        alpha: 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      if (particles.current.length > 34) particles.current.shift();
    };

    const handleMove = (e) => spawn(e.clientX, e.clientY);
    const handleTouch = (e) => {
      if (e.touches && e.touches.length) {
        spawn(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleTouch, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.current.forEach((p) => {
        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.globalAlpha = p.alpha;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.alpha *= 0.95;
        p.r *= 0.988;
      });
      particles.current = particles.current.filter((p) => p.alpha > 0.015);
      raf.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleTouch);
      window.removeEventListener("touchstart", handleTouch);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-effect" aria-hidden="true" />;
}
