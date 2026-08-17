import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";
import FloatingMorph from "./components/FloatingMorph/FloatingMorph";
import AmbientBackground from "./components/AmbientParticles/AmbientBackground";
import CursorEffect from "./components/CursorEffect/CursorEffect";
import { useReducedExperience } from "./hooks/useReducedExperience";

function ScrollToHashOnLoad() {
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const { prefersReduced } = useReducedExperience();

  return (
    <BrowserRouter>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      {!loading && (
        <>
          <ScrollToHashOnLoad />
          <AmbientBackground />
          {!prefersReduced && <CursorEffect />}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <FloatingMorph />
        </>
      )}
    </BrowserRouter>
  );
}
