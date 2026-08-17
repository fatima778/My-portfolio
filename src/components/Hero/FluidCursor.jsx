import { useEffect, useRef } from "react";
import { initFluid } from "smokey-fluid-cursor";

let idCounter = 0;

export default function FluidCursor() {
  const canvasId = useRef(`smokey-fluid-${idCounter++}`);

  useEffect(() => {
    initFluid({
      id: canvasId.current,
      transparent: true,
      shading: false,
      curl: 22,
      splatRadius: 0.18,
      splatForce: 4500,
      densityDissipation: 0.96,
      velocityDissipation: 0.97,
      colorUpdateSpeed: 0.6,
    });
  }, []);

  return <canvas id={canvasId.current} className="fluid-cursor" aria-hidden="true" />;
}
