import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import "./FloatingMorph.css";

gsap.registerPlugin(MorphSVGPlugin);

const SHAPES = [
  {
    name: "React",
    color: "#61dafb",
    d: "M50,20 C70,20 85,35 85,50 C85,65 70,80 50,80 C30,80 15,65 15,50 C15,35 30,20 50,20 Z",
  },
  {
    name: "Node.js",
    color: "#8cc84b",
    d: "M50,12 L83,31 L83,69 L50,88 L17,69 L17,31 Z",
  },
  {
    name: "Three.js",
    color: "#c9b6ff",
    d: "M50,15 L88,82 L12,82 Z",
  },
  {
    name: "JavaScript",
    color: "#f0db4f",
    d: "M50,12 L88,50 L50,88 L12,50 Z",
  },
  {
    name: "MongoDB",
    color: "#4db33d",
    d: "M50,10 C65,25 78,42 72,62 C68,76 58,86 50,90 C42,86 32,76 28,62 C22,42 35,25 50,10 Z",
  },
  {
    name: "Git",
    color: "#ff5fb8",
    d: "M50,10 L61,38 L90,42 L67,61 L74,90 L50,74 L26,90 L33,61 L10,42 L39,38 Z",
  },
];

export default function FloatingMorph() {
  const pathRef = useRef(null);
  const [label, setLabel] = useState(SHAPES[0].name);
  const [color, setColor] = useState(SHAPES[0].color);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1 });
    SHAPES.forEach((_, i) => {
      const next = SHAPES[(i + 1) % SHAPES.length];
      tl.to(pathRef.current, {
        duration: 1.2,
        ease: "power2.inOut",
        morphSVG: next.d,
        stroke: next.color,
        fill: next.color,
        onStart: () => {
          setLabel(next.name);
          setColor(next.color);
        },
      }).to({}, { duration: 1.3 });
    });
    return () => tl.kill();
  }, []);

  return (
    <div
      className={`floating-morph ${collapsed ? "floating-morph--collapsed" : ""}`}
      style={{ "--morph-color": color }}
    >
      <button
        className="floating-morph__toggle"
        onClick={() => setCollapsed((v) => !v)}
        aria-label={collapsed ? "Show tech stack indicator" : "Hide tech stack indicator"}
      >
        {collapsed ? "+" : "–"}
      </button>

      <span className="floating-morph__line" aria-hidden="true" />

      <div className="floating-morph__badge glass" aria-hidden="true">
        <svg viewBox="0 0 100 100" className="floating-morph__svg">
          <circle cx="50" cy="50" r="46" className="floating-morph__ring" />
          <path
            ref={pathRef}
            d={SHAPES[0].d}
            fill={SHAPES[0].color}
            fillOpacity="0.18"
            stroke={SHAPES[0].color}
            strokeWidth="4"
          />
        </svg>
        <span className="floating-morph__label">{label}</span>
      </div>
    </div>
  );
}
