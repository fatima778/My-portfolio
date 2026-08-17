import { useEffect, useRef } from "react";

// Soft, low-opacity pastel trail — light lavender / soft pink / pale gold.
const COLORS = ["#c9b6ff", "#f3c6e8", "#e7d9ff", "#ffd9ec"];

export default function MouseTrail() {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);

    let lastSpawn = 0;
    const spawn = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;

      const now = performance.now();
      if (now - lastSpawn < 24) return; // throttle spawn rate
      lastSpawn = now;

      particles.current.push({
        x,
        y,
        r: Math.random() * 9 + 7,
        alpha: 0.32,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      if (particles.current.length > 30) particles.current.shift();
    };

    const handleMove = (e) => spawn(e.clientX, e.clientY);
    const handleTouch = (e) => {
      if (e.touches && e.touches.length) {
        spawn(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    // The canvas has pointer-events:none (so it never blocks clicks on real
    // content), which also means it can never receive move/touch events on
    // itself — listen on window instead and project into canvas space.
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

  return <canvas ref={canvasRef} className="mouse-trail" aria-hidden="true" />;
}
