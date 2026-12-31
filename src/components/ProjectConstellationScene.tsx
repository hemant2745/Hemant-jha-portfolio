"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type ProjectNodeKey = "overview" | "rag" | "voice" | "upcoming";

const NODE_POSITIONS: Record<ProjectNodeKey, [number, number, number]> = {
  overview: [0, 0, 7.6],
  rag: [-2.8, 0.05, 3.6],
  voice: [0, 0.05, 3.6],
  upcoming: [2.8, 0.05, 3.6],
};

const LOOK_TARGETS: Record<ProjectNodeKey, [number, number, number]> = {
  overview: [0, 0, 0],
  rag: [-2.8, 0, 0],
  voice: [0, 0, 0],
  upcoming: [2.8, 0, 0],
};

function RagStreamNode({
  position,
  selected,
  isDark,
  onSelect,
}: {
  position: [number, number, number];
  selected: boolean;
  isDark: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const streamRef = useRef<THREE.InstancedMesh>(null);
  const [hovered, setHovered] = useState(false);

  const streamCount = 24;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (selected ? 0.45 : 0.22);
      const targetScale = selected ? 1.15 : hovered ? 1.07 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
    if (streamRef.current) {
      for (let i = 0; i < streamCount; i++) {
        const phase = (t * 0.65 + i / streamCount) % 1;
        const angle = phase * Math.PI * 4 + (i % 3) * ((Math.PI * 2) / 3);
        const radius = THREE.MathUtils.lerp(1.25, 0.34, phase);
        const y = Math.sin(phase * Math.PI * 2 + i) * 0.45 * (1 - phase);
        dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        dummy.scale.setScalar(0.032 * (0.5 + phase * 0.6));
        dummy.updateMatrix();
        streamRef.current.setMatrixAt(i, dummy.matrix);
      }
      streamRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Translucent Glass Monolith Ring */}
      <mesh>
        <icosahedronGeometry args={[0.88, 0]} />
        <meshPhysicalMaterial
          color={isDark ? "#0f172a" : "#e0f2fe"}
          transparent
          opacity={0.35}
          roughness={0.12}
          clearcoat={1}
          flatShading
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.89, 0]} />
        <meshBasicMaterial
          color={isDark ? "#fbbf24" : "#d97706"}
          wireframe
          transparent
          opacity={selected ? 0.78 : 0.45}
        />
      </mesh>

      {/* Central Gold Neural Sphere */}
      <mesh>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial
          color={isDark ? "#fbbf24" : "#d97706"}
          emissive={isDark ? "#d97706" : "#b45309"}
          emissiveIntensity={selected ? 1.1 : 0.45}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      {/* Glowing Blue Data Streams Feeding Into Core */}
      <instancedMesh ref={streamRef} args={[undefined, undefined, streamCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={isDark ? "#38bdf8" : "#0284c7"} />
      </instancedMesh>
    </group>
  );
}

function VoiceWaveformNode({
  position,
  selected,
  isDark,
  onSelect,
}: {
  position: [number, number, number];
  selected: boolean;
  isDark: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const barsRef = useRef<THREE.InstancedMesh>(null);
  const [hovered, setHovered] = useState(false);

  const barCount = 11;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.28;
      const targetScale = selected ? 1.15 : hovered ? 1.07 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
    if (barsRef.current) {
      for (let i = 0; i < barCount; i++) {
        const offset = i - (barCount - 1) / 2;
        const height =
          0.22 + Math.abs(Math.sin(t * 2.8 + i * 0.55)) * (selected ? 0.85 : 0.6);
        dummy.position.set(offset * 0.13, height * 0.5 - 0.12, 0);
        dummy.scale.set(0.065, height, 0.065);
        dummy.updateMatrix();
        barsRef.current.setMatrixAt(i, dummy.matrix);
      }
      barsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Floating Translucent Glass Layers */}
      <mesh position={[0, -0.22, 0]} rotation={[-0.18, 0, 0]}>
        <boxGeometry args={[1.65, 0.08, 1.05]} />
        <meshPhysicalMaterial
          color={isDark ? "#1e293b" : "#e0f2fe"}
          transparent
          opacity={0.48}
          roughness={0.12}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, -0.36, 0]} rotation={[-0.18, 0.08, 0]}>
        <boxGeometry args={[1.4, 0.06, 0.85]} />
        <meshPhysicalMaterial
          color={isDark ? "#0f172a" : "#f1f5f9"}
          transparent
          opacity={0.4}
          roughness={0.15}
        />
      </mesh>

      {/* Gold Acoustic Waveform Bars */}
      <instancedMesh ref={barsRef} args={[undefined, undefined, barCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={isDark ? "#fbbf24" : "#d97706"}
          emissive={isDark ? "#d97706" : "#b45309"}
          emissiveIntensity={selected ? 0.95 : 0.4}
          metalness={0.65}
          roughness={0.25}
        />
      </instancedMesh>
    </group>
  );
}

function PrismPipelineNode({
  position,
  selected,
  isDark,
  onSelect,
}: {
  position: [number, number, number];
  selected: boolean;
  isDark: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const framesRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      const targetScale = selected ? 1.15 : hovered ? 1.07 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
    if (framesRef.current) {
      framesRef.current.children.forEach((frame, idx) => {
        frame.position.y = Math.sin(t * 1.4 + idx * 0.9) * 0.09 + (idx - 1) * 0.34;
      });
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Refractive Triangular Glass Prism */}
      <mesh rotation={[0.2, 0.4, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 1.15, 3]} />
        <meshPhysicalMaterial
          color={isDark ? "#0f172a" : "#e0f2fe"}
          transparent
          opacity={0.42}
          roughness={0.08}
          reflectivity={0.95}
          clearcoat={1}
          flatShading
        />
      </mesh>
      <mesh rotation={[0.2, 0.4, 0]}>
        <cylinderGeometry args={[0.73, 0.73, 1.16, 3]} />
        <meshBasicMaterial
          color={isDark ? "#fbbf24" : "#d97706"}
          wireframe
          transparent
          opacity={selected ? 0.8 : 0.48}
        />
      </mesh>

      {/* Split Golden Architectural Frames */}
      <group ref={framesRef} position={[0.75, 0, 0.25]}>
        {[0, 1, 2].map((idx) => (
          <mesh key={idx} rotation={[0, -0.45, 0]}>
            <boxGeometry args={[0.42, 0.24, 0.03]} />
            <meshStandardMaterial
              color={isDark ? "#fbbf24" : "#d97706"}
              emissive={isDark ? "#d97706" : "#b45309"}
              emissiveIntensity={selected ? 0.8 : 0.3}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CameraController({ activeKey }: { activeKey: ProjectNodeKey }) {
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const [tx, ty, tz] = NODE_POSITIONS[activeKey];
    const [lx, ly, lz] = LOOK_TARGETS[activeKey];
    state.camera.position.lerp(new THREE.Vector3(tx, ty, tz), 0.08);
    currentLook.current.lerp(new THREE.Vector3(lx, ly, lz), 0.08);
    state.camera.lookAt(currentLook.current);
  });

  return null;
}

export default function ProjectConstellationScene({
  activeKey,
  onSelectNode,
  isDark,
}: {
  activeKey: ProjectNodeKey;
  onSelectNode: (key: ProjectNodeKey) => void;
  isDark: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      onPointerMissed={() => onSelectNode("overview")}
    >
      <ambientLight intensity={isDark ? 0.65 : 0.95} />
      <directionalLight
        position={[4, 5, 6]}
        intensity={isDark ? 1.5 : 1.2}
        color={isDark ? "#fde68a" : "#ffffff"}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={isDark ? 1.0 : 0.6}
        color={isDark ? "#38bdf8" : "#f59e0b"}
      />
      <CameraController activeKey={activeKey} />
      <RagStreamNode
        position={[-2.8, 0, 0]}
        selected={activeKey === "rag"}
        isDark={isDark}
        onSelect={() => onSelectNode("rag")}
      />
      <VoiceWaveformNode
        position={[0, 0, 0]}
        selected={activeKey === "voice"}
        isDark={isDark}
        onSelect={() => onSelectNode("voice")}
      />
      <PrismPipelineNode
        position={[2.8, 0, 0]}
        selected={activeKey === "upcoming"}
        isDark={isDark}
        onSelect={() => onSelectNode("upcoming")}
      />
    </Canvas>
  );
}
