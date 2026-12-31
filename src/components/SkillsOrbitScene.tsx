"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface OrbitSkillNode {
  label: string;
  categoryId: string;
  ring: 0 | 1;
}

export const ORBIT_SKILL_NODES: OrbitSkillNode[] = [
  { label: "Python", categoryId: "programming", ring: 0 },
  { label: "SQL", categoryId: "programming", ring: 1 },
  { label: "LLMs", categoryId: "llm-engineering", ring: 0 },
  { label: "LangChain", categoryId: "ai-frameworks", ring: 0 },
  { label: "LangGraph", categoryId: "ai-frameworks", ring: 1 },
  { label: "RAG", categoryId: "rag-engineering", ring: 0 },
  { label: "Qdrant", categoryId: "rag-engineering", ring: 1 },
  { label: "BGE-M3", categoryId: "rag-engineering", ring: 0 },
  { label: "FastAPI", categoryId: "backend-infra", ring: 1 },
  { label: "Docker", categoryId: "backend-infra", ring: 0 },
  { label: "MCP", categoryId: "mcp", ring: 1 },
  { label: "Scikit-learn", categoryId: "ml-dl", ring: 1 },
];

function OrbitRingConstruct({
  activeCategory,
  isDark,
  labelRefs,
}: {
  activeCategory: string;
  isDark: boolean;
  labelRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}) {
  const ringGroupRef = useRef<THREE.Group>(null);
  const sphereRefs = useRef<(THREE.Mesh | null)[]>([]);
  const projVec = useMemo(() => new THREE.Vector3(), []);

  const ring0Count = useMemo(
    () => ORBIT_SKILL_NODES.filter((n) => n.ring === 0).length,
    []
  );
  const ring1Count = useMemo(
    () => ORBIT_SKILL_NODES.filter((n) => n.ring === 1).length,
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    let r0Idx = 0;
    let r1Idx = 0;

    ORBIT_SKILL_NODES.forEach((node, idx) => {
      const mesh = sphereRefs.current[idx];
      if (!mesh) return;

      const isRing0 = node.ring === 0;
      const count = isRing0 ? ring0Count : ring1Count;
      const localIdx = isRing0 ? r0Idx++ : r1Idx++;

      const radius = isRing0 ? 2.45 : 1.72;
      const speed = isRing0 ? 0.18 : -0.24;
      const angle = (localIdx / count) * Math.PI * 2 + t * speed;
      const tilt = isRing0 ? 0.34 : -0.38;

      const x = Math.cos(angle) * radius;
      const zFlat = Math.sin(angle) * radius;
      const y = zFlat * Math.sin(tilt);
      const z = zFlat * Math.cos(tilt);

      mesh.position.set(x, y, z);

      const isHighlighted =
        activeCategory === "all" || activeCategory === node.categoryId;
      const targetScale = isHighlighted
        ? activeCategory === "all"
          ? 1
          : 1.35
        : 0.65;
      mesh.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.12
      );

      // Project 3D position into 2D overlay coordinates
      const labelEl = labelRefs.current[idx];
      if (labelEl) {
        projVec.copy(mesh.position);
        projVec.project(state.camera);
        const px = (projVec.x * 0.5 + 0.5) * 100;
        const py = (-projVec.y * 0.5 + 0.5) * 100;
        const depthFade = THREE.MathUtils.clamp((projVec.z + 1) * 0.5, 0, 1);
        const baseAlpha = isHighlighted ? 1 : 0.28;
        labelEl.style.left = `${px.toFixed(2)}%`;
        labelEl.style.top = `${py.toFixed(2)}%`;
        labelEl.style.opacity = `${(baseAlpha * (1 - depthFade * 0.35)).toFixed(2)}`;
        labelEl.style.zIndex = `${Math.round((1 - depthFade) * 20) + (isHighlighted ? 20 : 1)}`;
      }
    });
  });

  return (
    <group ref={ringGroupRef}>
      {/* Central Magnetic Core */}
      <mesh>
        <octahedronGeometry args={[0.52, 0]} />
        <meshPhysicalMaterial
          color={isDark ? "#0f172a" : "#e0f2fe"}
          transparent
          opacity={0.45}
          roughness={0.1}
          clearcoat={1}
          flatShading
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.53, 0]} />
        <meshBasicMaterial
          color={isDark ? "#fbbf24" : "#d97706"}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Outer Tilted Magnetic Orbit Ring */}
      <mesh rotation={[Math.PI / 2 - 0.34, 0, 0]}>
        <torusGeometry args={[2.45, 0.012, 8, 96]} />
        <meshBasicMaterial
          color={isDark ? "#f59e0b" : "#d97706"}
          transparent
          opacity={activeCategory === "all" ? 0.36 : 0.55}
        />
      </mesh>

      {/* Inner Counter-Tilted Magnetic Orbit Ring */}
      <mesh rotation={[Math.PI / 2 + 0.38, 0, 0]}>
        <torusGeometry args={[1.72, 0.01, 8, 96]} />
        <meshBasicMaterial
          color={isDark ? "#38bdf8" : "#1d4ed8"}
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Orbiting Skill Spheres */}
      {ORBIT_SKILL_NODES.map((node, idx) => {
        const isHighlighted =
          activeCategory === "all" || activeCategory === node.categoryId;
        return (
          <mesh
            key={node.label}
            ref={(el) => {
              sphereRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color={
                isHighlighted
                  ? isDark
                    ? "#fbbf24"
                    : "#d97706"
                  : isDark
                    ? "#334155"
                    : "#94a3b8"
              }
              emissive={
                isHighlighted
                  ? isDark
                    ? "#d97706"
                    : "#b45309"
                  : "#000000"
              }
              emissiveIntensity={
                isHighlighted ? (activeCategory === "all" ? 0.45 : 1.05) : 0
              }
              metalness={0.55}
              roughness={0.25}
              transparent
              opacity={isHighlighted ? 1 : 0.35}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function SkillsOrbitScene({
  activeCategory,
  isDark,
  labelRefs,
}: {
  activeCategory: string;
  isDark: boolean;
  labelRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.5, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={isDark ? 0.7 : 0.95} />
      <directionalLight
        position={[4, 5, 5]}
        intensity={isDark ? 1.4 : 1.15}
        color={isDark ? "#fde68a" : "#ffffff"}
      />
      <OrbitRingConstruct
        activeCategory={activeCategory}
        isDark={isDark}
        labelRefs={labelRefs}
      />
    </Canvas>
  );
}
