import { lazy, Suspense } from "react";
import { useReducedExperience } from "../../hooks/useReducedExperience";
import "./AmbientBackground.css";

const AmbientScene = lazy(() => import("../../components3D/ScrollScene/ScrollScene"));
// Original ambient particle/shader background is still available at:
// ../../components3D/AmbientScene/AmbientScene  (swap the import above to go back)

export default function AmbientBackground() {
  const { prefersReduced } = useReducedExperience();

  if (prefersReduced) return null;

  return (
    <div className="ambient-background" aria-hidden="true">
      <Suspense fallback={null}>
        <AmbientScene />
      </Suspense>
    </div>
  );
}
