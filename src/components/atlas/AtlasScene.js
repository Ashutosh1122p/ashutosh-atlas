"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";

const CAMERA_Z = 8;
const CAMERA_FOV_DEG = 45;
const PLANET_OUTER_RADIUS = 3.17;
const PLANET_RING_RADIUS = 2.66;

/**
 * Deterministic PRNG (Mulberry32) so starfield generation stays pure during render.
 */
function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createStarPositions(count) {
  const rand = createSeededRandom(1122026);
  const points = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    points[i * 3] = (rand() - 0.5) * 18;
    points[i * 3 + 1] = (rand() - 0.5) * 12;
    points[i * 3 + 2] = (rand() - 0.5) * 9;
  }

  return points;
}

/**
 * Computes world-space position and uniform scale from actual canvas pixel
 * dimensions and perspective camera frustum math so the full orbital system
 * stays unclipped on desktop, tablet, and mobile viewports.
 */
function computePlanetFraming(width, height) {
  if (!width || !height) {
    return { position: [2.2, 0, 0], scale: 1 };
  }

  const aspect = width / height;
  const frustumH = 2 * CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV_DEG / 2));
  const frustumW = frustumH * aspect;
  const halfW = frustumW / 2;
  const halfH = frustumH / 2;

  const isPortraitOrNarrow = width < 900 || aspect < 1.15;

  if (isPortraitOrNarrow) {
    // For narrow portrait screens, position the planet lower (less negative Y) so it stays within the visible Hero area.
    // Use a gentler upward offset compared to the previous -0.32/-0.34 factor.
    const horizontalMargin = width <= 420 ? 0.1 : 0.18;
    const maxScaleX = Math.max(0.28, (halfW - horizontalMargin) / PLANET_OUTER_RADIUS);
    const maxScaleY = Math.max(0.28, (halfH - 0.25) / PLANET_RING_RADIUS);
    const maxScale = width <= 480 ? 0.62 : 0.72;
    const scale = Math.min(maxScale, maxScaleX, maxScaleY);
    // Apply a reduced upward offset (bring planet down) – 0.20 of half height instead of ~0.33.
    const posY = width <= 480 ? -halfH * 0.20 : -halfH * 0.22;
    return { position: [0, posY, 0], scale };
  }


  const posX = Math.min(2.4, halfW * 0.4);
  const edgeMargin = 0.2;
  const maxScaleX = (halfW - edgeMargin - posX) / PLANET_OUTER_RADIUS;
  const maxScaleY = (halfH - 0.24) / PLANET_RING_RADIUS;
  const scale = Math.max(0.45, Math.min(1.06, maxScaleX, maxScaleY));

  return { position: [posX, 0, 0], scale };
}

function StarField({ count }) {
  const positions = useMemo(() => createStarPositions(count), [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#b9d9ff"
        size={0.025}
        transparent
        opacity={0.8}
        depthWrite={false}
      />
    </points>
  );
}

function Planet({ isLowEnd, reducedMotion }) {
  const planet = useRef(null);
  const atmosphere = useRef(null);
  const glow = useRef(null);
  const orbit = useRef(null);
  const moon = useRef(null);
  const satelliteA = useRef(null);
  const satelliteB = useRef(null);
  const rings = useRef(null);
  const planetGroup = useRef(null);
  const simTimeRef = useRef(0);

  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  const framing = useMemo(
    () => computePlanetFraming(size.width, size.height),
    [size.width, size.height],
  );

  useEffect(() => {
    if (!planetGroup.current) return;
    planetGroup.current.position.set(...framing.position);
    planetGroup.current.scale.setScalar(framing.scale);
    invalidate();
  }, [framing, invalidate]);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    simTimeRef.current += dt;
    const elapsed = simTimeRef.current;

    if (planet.current) {
      planet.current.rotation.y += dt * 0.12;
    }

    if (atmosphere.current) {
      atmosphere.current.rotation.y -= dt * 0.06;
    }

    if (glow.current) {
      const pulse = 1 + Math.sin(elapsed * 1.5) * 0.035;
      glow.current.scale.setScalar(pulse);
    }

    if (orbit.current) {
      orbit.current.rotation.y += dt * 0.13;
    }

    if (moon.current) {
      const t = elapsed * 0.45;
      moon.current.position.set(
        Math.cos(t) * 2.5,
        Math.sin(t) * 0.55,
        Math.sin(t) * 2.1,
      );
    }

    if (satelliteA.current) {
      const t = elapsed * 0.65;
      satelliteA.current.position.set(
        Math.cos(t) * 2.8,
        Math.sin(t) * 0.7,
        Math.sin(t) * 2.3,
      );
      satelliteA.current.rotation.x += dt * 1.5;
      satelliteA.current.rotation.y += dt * 2;
      const pulse = 1 + Math.sin(elapsed * 3) * 0.12;
      satelliteA.current.scale.setScalar(pulse);
    }

    if (satelliteB.current) {
      const t = elapsed * 0.4 + Math.PI;
      satelliteB.current.position.set(
        Math.cos(t) * 3.1,
        Math.sin(t) * 0.5,
        Math.sin(t) * 2.5,
      );
    }

    if (rings.current) {
      rings.current.rotation.y += dt * 0.08;
      rings.current.rotation.x += dt * 0.025;
    }
  });

  const planetSegments = isLowEnd ? 32 : 48;
  const wireSegments = isLowEnd ? 16 : 24;
  const atmosphereSegments = isLowEnd ? 28 : 40;
  const glowSegments = isLowEnd ? 24 : 32;
  const ringRadialSegments = 8;
  const ringTubularSegments = isLowEnd ? 64 : 96;
  const moonSegments = isLowEnd ? 16 : 24;
  const satSegments = isLowEnd ? 12 : 16;

  const coreGroup = (
    <>
      <group ref={planet}>
        <mesh>
          <sphereGeometry args={[1.35, planetSegments, planetSegments]} />
          {isLowEnd ? (
            <meshStandardMaterial
              color="#087c78"
              emissive="#063d46"
              emissiveIntensity={0.65}
              roughness={0.38}
              metalness={0.28}
            />
          ) : (
            <meshPhysicalMaterial
              color="#087c78"
              emissive="#063d46"
              emissiveIntensity={0.65}
              roughness={0.48}
              metalness={0.22}
              clearcoat={0.8}
              clearcoatRoughness={0.2}
            />
          )}
        </mesh>

        {/* Surface details */}
        <mesh scale={[1.004, 1.004, 1.004]}>
          <sphereGeometry args={[1.35, wireSegments, wireSegments]} />
          <meshBasicMaterial
            color="#49d6b1"
            wireframe
            transparent
            opacity={0.09}
          />
        </mesh>
      </group>

      {/* Outer Energy Atmosphere */}
      <mesh ref={atmosphere}>
        <sphereGeometry args={[1.58, atmosphereSegments, atmosphereSegments]} />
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
        <sphereGeometry args={[1.1, glowSegments, glowSegments]} />
        <meshBasicMaterial
          color="#a6ffcb"
          side={THREE.BackSide}
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );

  return (
    <group ref={planetGroup} position={framing.position} scale={framing.scale}>
      {/* Main Planet */}
      {reducedMotion ? (
        coreGroup
      ) : (
        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.12}>
          {coreGroup}
        </Float>
      )}

      {/* Orbital Rings */}
      <group ref={rings}>
        <mesh rotation={[1.1, 0.2, 0.25]}>
          <torusGeometry
            args={[2.05, 0.018, ringRadialSegments, ringTubularSegments]}
          />
          <meshBasicMaterial color="#a6ffcb" />
        </mesh>
        <mesh rotation={[0.8, 0.5, -0.5]}>
          <torusGeometry
            args={[2.35, 0.012, ringRadialSegments, ringTubularSegments]}
          />
          <meshBasicMaterial color="#8da8ff" transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[1.4, -0.3, 0.8]}>
          <torusGeometry
            args={[2.65, 0.009, ringRadialSegments, ringTubularSegments]}
          />
          <meshBasicMaterial color="#e7b879" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Orbiting Moon */}
      <group ref={orbit}>
        <mesh ref={moon} position={[2.5, 0, 0]}>
          <sphereGeometry args={[0.19, moonSegments, moonSegments]} />
          <meshStandardMaterial
            color="#c5d8ff"
            emissive="#526fff"
            emissiveIntensity={0.7}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* Moving Satellites */}
      <group ref={satelliteA} position={[2.8, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.28, satSegments, satSegments]} />
          <meshBasicMaterial
            color="#397bff"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <mesh>
          <octahedronGeometry args={[0.19, 0]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>

      <mesh ref={satelliteB} position={[-3.1, 0, 0]}>
        <sphereGeometry args={[0.07, satSegments, satSegments]} />
        <meshBasicMaterial color="#e7b879" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Scene({ isLowEnd, reducedMotion }) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 4, 5]} intensity={3} color="#a6ffcb" />
      <pointLight position={[-4, -2, 2]} intensity={2.5} color="#526fff" />

      <StarField count={isLowEnd ? 200 : 360} />
      <Planet isLowEnd={isLowEnd} reducedMotion={reducedMotion} />
    </>
  );
}

function subscribeReducedMotion(callback) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(callback) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot() {
  return document.visibilityState === "visible";
}

function subscribeResize(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getLowEndSnapshot() {
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = navigator.deviceMemory ?? 8;
  return window.innerWidth < 768 || cores <= 4 || memory <= 4;
}

export default function AtlasScene() {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(true);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const isTabVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true,
  );
  const isLowEnd = useSyncExternalStore(
    subscribeResize,
    getLowEndSnapshot,
    () => false,
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "100px 0px", threshold: 0.01 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const shouldAnimate = isInView && isTabVisible && !reducedMotion;

  return (
    <div
      ref={containerRef}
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
        camera={{ position: [0, 0, CAMERA_Z], fov: CAMERA_FOV_DEG }}
        frameloop={shouldAnimate ? "always" : "demand"}
        dpr={isLowEnd ? [1, 1.25] : [1, 1.5]}
        gl={{
          alpha: true,
          antialias: !isLowEnd,
          stencil: false,
          powerPreference: "default",
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (event) => event.preventDefault(),
            false,
          );
        }}
      >
        <Scene isLowEnd={isLowEnd} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
