import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollProgress } from "../../hooks/useScrollProgress";

// One waypoint per major section of Home.jsx. Reorder/rename to match
// whatever order your <Hero/> <About/> <Skills/> etc. actually render in.
const WAYPOINTS = [
  { pos: [0, 0, 12], look: [0, 0, 4], color: null },        // Hero — establishing shot, no object
  { pos: [3.5, 1, 6], look: [1, 0, 2], color: "#f59e0b" },   // About — amber
  { pos: [-3, 2, 0], look: [-1, 0.5, -4], color: "#7c3aed" },// Skills — violet
  { pos: [2.5, -1.2, -6], look: [0.5, 0, -10], color: "#06b6d4" }, // Projects — cyan
  { pos: [0, 0.5, -13], look: [0, 0, -17], color: "#ec4899" },     // Contact — pink
];

function CameraRig({ progressRef }) {
  const { camera } = useThree();
  const current = useRef(0);

  const posCurve = useMemo(
    () => new THREE.CatmullRomCurve3(WAYPOINTS.map((w) => new THREE.Vector3(...w.pos))),
    []
  );
  const lookCurve = useMemo(
    () => new THREE.CatmullRomCurve3(WAYPOINTS.map((w) => new THREE.Vector3(...w.look))),
    []
  );
  const tmpLook = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    // Damped lerp toward the real scroll position — gives the "gliding camera"
    // feel instead of the view being rigidly pinned to the scrollbar.
    current.current += (progressRef.current - current.current) * 0.06;
    const t = THREE.MathUtils.clamp(current.current, 0, 0.999);

    posCurve.getPointAt(t, camera.position);
    lookCurve.getPointAt(t, tmpLook);
    camera.lookAt(tmpLook);
  });

  return null;
}

function Waypoint({ position, color }) {
  const ref = useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.25;
    ref.current.rotation.x = state.clock.elapsedTime * 0.12;
  });
  return (
    <mesh ref={ref} position={position}>
      <torusKnotGeometry args={[0.9, 0.28, 128, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        roughness={0.25}
        metalness={0.6}
      />
    </mesh>
  );
}

function SparkleField() {
  const pointsRef = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 34 - 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) pointsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={300} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#f59e0b" size={0.045} transparent opacity={0.6} />
    </points>
  );
}

export default function ScrollScene() {
  const progressRef = useScrollProgress();

  return (
    <Canvas
      dpr={[1, 1.2]}
      camera={{ position: [0, 0, 12], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <color attach="background" args={["#08060a"]} />
      <fogExp2 attach="fog" args={["#08060a", 0.045]} />
      <ambientLight intensity={0.6} color="#554466" />
      <pointLight position={[4, 4, 4]} intensity={60} color="#f59e0b" />
      <pointLight position={[-4, -2, -4]} intensity={40} color="#7c3aed" />

      <CameraRig progressRef={progressRef} />
      <SparkleField />
      {WAYPOINTS.filter((w) => w.color).map((w, i) => (
        <Waypoint key={i} position={w.look} color={w.color} />
      ))}
    </Canvas>
  );
}
