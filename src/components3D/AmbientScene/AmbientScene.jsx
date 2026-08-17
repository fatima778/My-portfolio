import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const PARTICLE_COUNT = 130;
const COLOR_A = [0.61, 0.42, 1]; // #9b6bff
const COLOR_B = [1, 0.37, 0.72]; // #ff5fb8

function ParticleField() {
  const pointsRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 46;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      const t = Math.random();
      colors[i * 3] = COLOR_A[0] + (COLOR_B[0] - COLOR_A[0]) * t;
      colors[i * 3 + 1] = COLOR_A[1] + (COLOR_B[1] - COLOR_A[1]) * t;
      colors[i * 3 + 2] = COLOR_A[2] + (COLOR_B[2] - COLOR_A[2]) * t;
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.015;
    pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={PARTICLE_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={PARTICLE_COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function LiquidPlane() {
  const meshRef = useRef(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: [0.61, 0.42, 1] },
      uColorB: { value: [1, 0.37, 0.72] },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;

    // Keep the plane sized to always fill the camera frustum at its depth,
    // regardless of window width/aspect ratio (fixes a "floating box" look
    // on very wide screens where a static scale fell short of the edges).
    const cam = state.camera;
    const distance = Math.abs(cam.position.z - meshRef.current.position.z);
    const vFov = (cam.fov * Math.PI) / 180;
    const visibleHeight = 2 * Math.tan(vFov / 2) * distance;
    const visibleWidth = visibleHeight * cam.aspect;
    meshRef.current.scale.set(visibleWidth * 1.15, visibleHeight * 1.15, 1);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -8]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;

          void main() {
            vec2 uv = vUv;
            float flow = sin(uv.x * 3.0 + uTime * 0.15) * 0.5
                       + cos(uv.y * 4.0 - uTime * 0.1) * 0.5;
            float mixAmt = smoothstep(-1.0, 1.0, flow);
            vec3 color = mix(uColorA, uColorB, mixAmt);
            float dist = distance(uv, vec2(0.5));
            float alpha = smoothstep(0.75, 0.0, dist) * 0.16;
            gl_FragColor = vec4(color, alpha);
          }
        `}
      />
    </mesh>
  );
}

export default function AmbientScene() {
  return (
    <Canvas
      dpr={[1, 1.2]}
      frameloop="always"
      performance={{ min: 0.4 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 8], fov: 50 }}
    >
      <LiquidPlane />
      <ParticleField />
    </Canvas>
  );
}
