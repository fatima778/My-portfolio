import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Sparkles, RoundedBox } from "@react-three/drei";

function Panel({ position, rotation, color, size = [1.4, 0.9, 0.06] }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={1.1}>
      <RoundedBox ref={ref} args={size} radius={0.06} position={position} rotation={rotation}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.4}
          transparent
          opacity={0.85}
        />
      </RoundedBox>
    </Float>
  );
}

function CenterCore() {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.05, 1]} />
      <meshStandardMaterial
        color="#9b6bff"
        emissive="#b48cff"
        emissiveIntensity={0.6}
        roughness={0.15}
        metalness={0.6}
        wireframe
      />
    </mesh>
  );
}

function Rig({ mouse }) {
  useFrame((state) => {
    state.camera.position.x += (mouse.current.x * 0.6 - state.camera.position.x) * 0.03;
    state.camera.position.y += (-mouse.current.y * 0.4 - state.camera.position.y) * 0.03;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 });
  const panels = useMemo(
    () => [
      { position: [-2.4, 0.8, -0.5], rotation: [0.1, 0.4, 0], color: "#9b6bff" },
      { position: [2.3, -0.6, -0.3], rotation: [-0.15, -0.3, 0.05], color: "#ff5fb8" },
      { position: [1.7, 1.3, -1], rotation: [0.05, -0.5, 0], color: "#c9b6ff" },
      { position: [-1.9, -1.1, -0.8], rotation: [-0.1, 0.3, 0.1], color: "#7a5cff" },
    ],
    []
  );

  const handlePointerMove = (e) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={40} color="#b48cff" />
          <pointLight position={[-5, -3, 2]} intensity={25} color="#ff5fb8" />
          <CenterCore />
          {panels.map((p, i) => (
            <Panel key={i} {...p} />
          ))}
          <Sparkles count={60} scale={[8, 5, 4]} size={2} speed={0.3} color="#c9b6ff" opacity={0.6} />
          <Rig mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
}
