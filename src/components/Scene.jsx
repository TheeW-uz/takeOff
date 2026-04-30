import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  MeshTransmissionMaterial,
  PerspectiveCamera,
  Environment,
} from "@react-three/drei";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

// Shared scroll progress state — updated via DOM event, read by 3D scene
let globalScrollProgress = 0;
if (typeof window !== "undefined") {
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    globalScrollProgress = max > 0 ? window.scrollY / max : 0;
  }, { passive: true });
}

/* ─── Cinematic camera that drifts based on scroll ─────────────────────── */
const CinematicCamera = () => {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const scroll = globalScrollProgress;

    // Slow orbital drift + scroll-driven push
    camera.position.x = Math.sin(t * 0.1) * 1.5;
    camera.position.y = Math.cos(t * 0.08) * 1.2 - scroll * 2;
    camera.position.z = 8 - scroll * 6;
    camera.lookAt(0, 0, 0);
  });

  return null;
};

/* ─── Glass Icosahedron ─────────────────────────────────────────────────── */
const GlassShape = ({ position, color, speed, distort, scale = 1 }) => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = t * speed * 0.5;
    meshRef.current.rotation.y = t * speed;
    meshRef.current.rotation.z = t * speed * 0.3;
  });

  return (
    <Float speed={speed * 2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 8]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={1.2}
          chromaticAberration={0.025}
          anisotropy={0.15}
          distortion={distort}
          distortionScale={0.4}
          temporalDistortion={0.4}
          color={color}
          toneMapped={false}
        />
      </mesh>
    </Float>
  );
};

/* ─── Procedural particle field ─────────────────────────────────────────── */
const ParticleField = ({ count = 1200 }) => {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 28;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 28;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 28;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.getElapsedTime() * 0.03;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.01) * 0.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#c4b5fd"
        sizeAttenuation
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

/* ─── Main exported Scene ───────────────────────────────────────────────── */
const Scene = () => {
  return (
    <div className="fixed inset-0 z-0 bg-[#020205]">
      <Canvas
        dpr={[1, 1]}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={70} />
        <CinematicCamera />

        {/* Lighting */}
        <ambientLight intensity={0.1} />
        <spotLight
          position={[8, 10, 8]}
          angle={0.2}
          penumbra={0.8}
          intensity={2}
          color="#aa3bff"
          castShadow
        />
        <pointLight position={[-10, -5, -10]} color="#00f2ff" intensity={2.5} />
        <pointLight position={[10, 5, 5]} color="#ffffff" intensity={0.3} />

        {/* Glass shapes */}
        <GlassShape position={[0, 0, 0]}    color="#e0d7ff" speed={0.18} distort={0.55} scale={1.6} />
        <GlassShape position={[-4.5, 2, -6]} color="#aa3bff" speed={0.09} distort={0.25} scale={0.8} />
        <GlassShape position={[5, -2.5, -9]} color="#00f2ff" speed={0.12} distort={0.35} scale={1.0} />
        <GlassShape position={[2.5, 3.5, -4]} color="#ffffff" speed={0.07} distort={0.15} scale={0.5} />

        <ParticleField />
        <Environment preset="night" />
      </Canvas>

      {/* Film-grain noise overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px",
        }}
      />

      {/* Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, transparent 1px, transparent 4px)",
          backgroundSize: "100% 8px",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,2,5,0.85)_100%)]" />

      {/* Top + bottom cinematic crop bars */}
      <div className="absolute top-0 left-0 right-0 h-[6vh] bg-[#020205] pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-[6vh] bg-[#020205] pointer-events-none z-10" />
    </div>
  );
};

export default Scene;
