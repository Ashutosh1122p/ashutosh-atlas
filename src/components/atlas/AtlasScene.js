"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function StarField() {
  const positions = useMemo(() => {
    const points = new Float32Array(1500);

    for (let i = 0; i < 500; i++) {
      points[i * 3] = (Math.random() - 0.5) * 18;
      points[i * 3 + 1] = (Math.random() - 0.5) * 12;
      points[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }

    return points;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={500}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#b9d9ff" size={0.025} transparent opacity={0.8} />
    </points>
  );
}

function Planet() {
  const planet = useRef(null);
  const atmosphere = useRef(null);
  const glow = useRef(null);
  const orbit = useRef(null);
  const moon = useRef(null);
  const satelliteA = useRef(null);
  const satelliteB = useRef(null);
  const rings = useRef(null);
  const planetGroup = useRef(null);

  useFrame((state, delta) => {
    if (planetGroup.current) {
      const isMobile = state.viewport.width < 5;

      planetGroup.current.position.set(
        isMobile ? 0 : 2.3,
        isMobile ? -2.0 : 0,
        0,
      );

      planetGroup.current.scale.setScalar(isMobile ? 0.34 : 1.15);
    }
    if (planet.current) {
      planet.current.rotation.y += delta * 0.12;
    }

    if (atmosphere.current) {
      atmosphere.current.rotation.y -= delta * 0.06;
    }
    if (glow.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.035;

      glow.current.scale.setScalar(pulse);
    }

    if (orbit.current) {
      orbit.current.rotation.y += delta * 0.13;
    }

    if (moon.current) {
      const t = state.clock.elapsedTime * 0.45;
      moon.current.position.set(
        Math.cos(t) * 2.5,
        Math.sin(t) * 0.55,
        Math.sin(t) * 2.1,
      );
    }
    if (satelliteA.current) {
      const t = state.clock.elapsedTime * 0.65;
      satelliteA.current.position.set(
        Math.cos(t) * 2.8,
        Math.sin(t) * 0.7,
        Math.sin(t) * 2.3,
      );
    }

    if (satelliteA.current) {
      satelliteA.current.rotation.x += delta * 1.5;
      satelliteA.current.rotation.y += delta * 2;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.12;
      satelliteA.current.scale.setScalar(pulse);
    }

    if (satelliteB.current) {
      const t = state.clock.elapsedTime * 0.4 + Math.PI;
      satelliteB.current.position.set(
        Math.cos(t) * 3.1,
        Math.sin(t) * 0.5,
        Math.sin(t) * 2.5,
      );
    }
    if (rings.current) {
      rings.current.rotation.y += delta * 0.08;
      rings.current.rotation.x += delta * 0.025;
    }
  });

  return (
    <group ref={planetGroup}>
      {/* Main Planet */}
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.12}>
        <group ref={planet}>
          <mesh>
            <sphereGeometry args={[1.35, 64, 64]} />
            <meshPhysicalMaterial
              color="#087c78"
              emissive="#063d46"
              emissiveIntensity={0.65}
              roughness={0.48}
              metalness={0.22}
              clearcoat={0.8}
              clearcoatRoughness={0.2}
            />{" "}
          </mesh>

          {/* Surface details */}
          <mesh scale={[1.004, 1.004, 1.004]}>
            <sphereGeometry args={[1.35, 32, 32]} />
            <meshBasicMaterial
              color="#49d6b1"
              wireframe
              transparent
              opacity={0.09}
            />
          </mesh>
        </group>
        {/* Atmosphere */}
        {/* Outer Energy Atmosphere */}
        <mesh ref={atmosphere}>
          <sphereGeometry args={[1.58, 64, 64]} />
          <meshBasicMaterial
            color="#38bfff"
            side={THREE.BackSide}
            transparent
            opacity={0.32}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* Inner Emerald Glow */}
        <mesh ref={glow} scale={[1.4, 1.4, 1.4]}>
          {" "}
          <sphereGeometry args={[1.1, 48, 48]} />
          <meshBasicMaterial
            color="#a6ffcb"
            side={THREE.BackSide}
            transparent
            opacity={0.12}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>{" "}
      </Float>
      {/* Orbital Rings */}
      <group>
        <mesh rotation={[1.1, 0.2, 0.25]}>
          <torusGeometry args={[2.05, 0.018, 12, 160]} />
          <meshBasicMaterial color="#a6ffcb" />
        </mesh>
        <mesh rotation={[0.8, 0.5, -0.5]}>
          <torusGeometry args={[2.35, 0.012, 12, 160]} />
          <meshBasicMaterial color="#8da8ff" transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[1.4, -0.3, 0.8]}>
          <torusGeometry args={[2.65, 0.009, 12, 160]} />
          <meshBasicMaterial color="#e7b879" transparent opacity={0.65} />
        </mesh>
      </group>
      {/* Orbiting Moon */}
      <group ref={orbit}>
        <mesh ref={moon}>
          <sphereGeometry args={[0.19, 32, 32]} />
          <meshStandardMaterial
            color="#c5d8ff"
            emissive="#526fff"
            emissiveIntensity={0.7}
            roughness={0.35}
          />
        </mesh>
      </group>
      {/* Moving Satellites */}
      <group ref={satelliteA}>
        {/* Blue energy glow */}
        <mesh>
          <sphereGeometry args={[0.28, 24, 24]} />
          <meshBasicMaterial
            color="#397bff"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Bright star core */}
        <mesh>
          <octahedronGeometry args={[0.19, 0]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>
      <mesh ref={satelliteB}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#e7b879" toneMapped={false} />
      </mesh>{" "}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 4, 5]} intensity={3} color="#a6ffcb" />
      <pointLight position={[-4, -2, 2]} intensity={2.5} color="#526fff" />

      <StarField />
      <Planet />
    </>
  );
}

export default function AtlasScene() {
  return (
    <div
      className="atlas-scene"
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
