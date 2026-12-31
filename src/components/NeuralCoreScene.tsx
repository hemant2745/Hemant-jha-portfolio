"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NodePoint {
  basePosition: THREE.Vector3;
  explodeDir: THREE.Vector3;
  scale: number;
  accent: boolean;
}

interface PulseEdge {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  offset: number;
}

function NeuralCoreConstruct({
  mouseOffset,
  scrollProgress,
  isDark,
}: {
  mouseOffset: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgress: React.MutableRefObject<number>;
  isDark: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const glassShellRef = useRef<THREE.Mesh>(null);
  const goldWireRef = useRef<THREE.Mesh>(null);
  const fiberMatRef = useRef<THREE.LineBasicMaterial>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const nodeGroupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { nodes, lineGeometry, pulseEdges, particleGeometry } = useMemo(() => {
    const count = 34;
    const radius = 1.55;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const generatedNodes: NodePoint[] = [];

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const jitter = 0.85 + ((i * 29) % 10) * 0.025;
      const pos = new THREE.Vector3(
        Math.cos(theta) * rAtY * radius * jitter,
        y * radius * jitter,
        Math.sin(theta) * rAtY * radius * jitter
      );
      generatedNodes.push({
        basePosition: pos,
        explodeDir: pos.clone().normalize(),
        scale: i % 4 === 0 ? 0.062 : 0.038,
        accent: i % 3 === 0,
      });
    }

    // Inner core nodes (golden fiber-optic anchors)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const y = i % 2 === 0 ? 0.42 : -0.42;
      const pos = new THREE.Vector3(
        Math.cos(angle) * 0.68,
        y,
        Math.sin(angle) * 0.68
      );
      generatedNodes.push({
        basePosition: pos,
        explodeDir: pos.clone().normalize(),
        scale: 0.052,
        accent: true,
      });
    }

    // Internal gold & cobalt fiber-optic pathways
    const positions: number[] = [];
    const colors: number[] = [];
    const edges: PulseEdge[] = [];
    const goldColor = new THREE.Color(isDark ? "#fbbf24" : "#d97706");
    const amberColor = new THREE.Color(isDark ? "#f59e0b" : "#b45309");
    const cobaltColor = new THREE.Color(isDark ? "#38bdf8" : "#1d4ed8");

    for (let i = 0; i < generatedNodes.length; i++) {
      for (let j = i + 1; j < generatedNodes.length; j++) {
        const dist = generatedNodes[i].basePosition.distanceTo(
          generatedNodes[j].basePosition
        );
        if (dist < 1.24) {
          positions.push(
            generatedNodes[i].basePosition.x,
            generatedNodes[i].basePosition.y,
            generatedNodes[i].basePosition.z,
            generatedNodes[j].basePosition.x,
            generatedNodes[j].basePosition.y,
            generatedNodes[j].basePosition.z
          );

          const cA = generatedNodes[i].accent ? goldColor : cobaltColor;
          const cB = generatedNodes[j].accent ? amberColor : goldColor;
          colors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b);

          if ((i + j) % 7 === 0 && edges.length < 20) {
            edges.push({
              start: generatedNodes[i].basePosition,
              end: generatedNodes[j].basePosition,
              speed: 0.28 + ((i * 11) % 6) * 0.05,
              offset: ((i + j) * 0.19) % 1,
            });
          }
        }
      }
    }

    const lines = new THREE.BufferGeometry();
    lines.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    lines.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    const particleCount = 80;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.35 + ((i * 17) % 18) * 0.09;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.cos(phi);
      pPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));

    return {
      nodes: generatedNodes,
      lineGeometry: lines,
      pulseEdges: edges,
      particleGeometry: pGeo,
    };
  }, [isDark]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scroll = scrollProgress.current; // 0 at top -> 1 as user scrolls past hero

    // Cursor proximity illuminates internal gold fiber-optic pathways
    const pointerMagnitude = Math.min(
      1,
      Math.hypot(mouseOffset.current.x, mouseOffset.current.y)
    );

    if (fiberMatRef.current) {
      const baseOpacity = isDark ? 0.36 : 0.44;
      const targetOpacity = baseOpacity + pointerMagnitude * 0.44;
      fiberMatRef.current.opacity = THREE.MathUtils.lerp(
        fiberMatRef.current.opacity,
        targetOpacity,
        0.08
      );
    }

    // Smoothly transition camera into the core on scroll
    const targetCamZ = THREE.MathUtils.lerp(5.4, 2.8, scroll);
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      0.08
    );

    if (rootRef.current) {
      const targetRotY = mouseOffset.current.x * 0.42;
      const targetRotX = -mouseOffset.current.y * 0.32;
      rootRef.current.rotation.y += delta * (0.14 + scroll * 0.2);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.06
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotY * 0.22,
        0.06
      );
    }

    // Break apart outer faceted construct & expand floating nodes on scroll
    const shellScale = THREE.MathUtils.lerp(1, 1.55, scroll);
    if (glassShellRef.current) {
      glassShellRef.current.scale.setScalar(shellScale);
    }
    if (goldWireRef.current) {
      goldWireRef.current.scale.setScalar(shellScale * 1.015);
    }

    if (nodeGroupRef.current) {
      nodeGroupRef.current.children.forEach((child, idx) => {
        const node = nodes[idx];
        if (!node) return;
        const spread = scroll * 1.35;
        child.position
          .copy(node.basePosition)
          .addScaledVector(node.explodeDir, spread);
      });
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.1;
      ringARef.current.scale.setScalar(1 + scroll * 0.45);
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = -t * 0.08;
      ringBRef.current.scale.setScalar(1 + scroll * 0.35);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = -t * 0.035;
    }

    if (pulsesRef.current) {
      const pulseBoost = 1 + pointerMagnitude * 0.65;
      pulseEdges.forEach((edge, idx) => {
        const progress = (t * edge.speed * pulseBoost + edge.offset) % 1;
        tempVec.lerpVectors(edge.start, edge.end, progress);
        dummy.position.copy(tempVec);
        const pulseScale =
          (Math.sin(progress * Math.PI) * 0.038 + 0.01) *
          (1 + pointerMagnitude * 0.45);
        dummy.scale.setScalar(pulseScale);
        dummy.updateMatrix();
        pulsesRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <group ref={rootRef}>
        {/* Faceted Glass Icosahedron Construct */}
        <mesh ref={glassShellRef}>
          <icosahedronGeometry args={[1.18, 0]} />
          <meshPhysicalMaterial
            color={isDark ? "#0f172a" : "#e0f2fe"}
            transparent
            opacity={isDark ? 0.32 : 0.36}
            roughness={0.12}
            metalness={0.1}
            reflectivity={0.9}
            clearcoat={1}
            clearcoatRoughness={0.1}
            flatShading
          />
        </mesh>

        {/* Gold Faceted Wireframe Frame */}
        <mesh ref={goldWireRef}>
          <icosahedronGeometry args={[1.19, 0]} />
          <meshBasicMaterial
            color={isDark ? "#fbbf24" : "#d97706"}
            wireframe
            transparent
            opacity={isDark ? 0.52 : 0.55}
          />
        </mesh>

        {/* Internal Gold & Cobalt Fiber-Optic Pathways */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial
            ref={fiberMatRef}
            vertexColors
            transparent
            opacity={isDark ? 0.4 : 0.46}
            depthWrite={false}
          />
        </lineSegments>

        {/* Floating Neural Project Nodes (expand outward on scroll) */}
        <group ref={nodeGroupRef}>
          {nodes.map((node, index) => (
            <mesh key={index} position={node.basePosition}>
              <sphereGeometry args={[node.scale, 14, 14]} />
              <meshStandardMaterial
                color={
                  node.accent
                    ? isDark
                      ? "#fbbf24"
                      : "#d97706"
                    : isDark
                      ? "#38bdf8"
                      : "#1d4ed8"
                }
                emissive={
                  node.accent
                    ? isDark
                      ? "#d97706"
                      : "#b45309"
                    : isDark
                      ? "#0284c7"
                      : "#1e40af"
                }
                emissiveIntensity={isDark ? (node.accent ? 1.15 : 0.75) : 0.32}
                roughness={0.22}
                metalness={0.6}
              />
            </mesh>
          ))}
        </group>

        {/* Gold Fiber-Optic Light Pulses */}
        <instancedMesh
          ref={pulsesRef}
          args={[undefined, undefined, pulseEdges.length]}
        >
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color={isDark ? "#fde68a" : "#f59e0b"} />
        </instancedMesh>

        {/* Precision Orbital Gold & Cobalt Rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.35, 0.25, 0]}>
          <torusGeometry args={[2.1, 0.008, 8, 96]} />
          <meshBasicMaterial
            color={isDark ? "#f59e0b" : "#d97706"}
            transparent
            opacity={0.34}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[0.45, Math.PI / 3, 0.2]}>
          <torusGeometry args={[2.3, 0.006, 8, 96]} />
          <meshBasicMaterial
            color={isDark ? "#38bdf8" : "#1d4ed8"}
            transparent
            opacity={0.24}
          />
        </mesh>
      </group>

      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          color={isDark ? "#fcd34d" : "#64748b"}
          size={0.025}
          transparent
          opacity={0.38}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function NeuralCoreScene({
  mouseOffset,
  scrollProgress,
  isDark = false,
}: {
  mouseOffset: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgress: React.MutableRefObject<number>;
  isDark?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={isDark ? 0.6 : 0.95} />
      <directionalLight
        position={[4, 5, 5]}
        intensity={isDark ? 1.5 : 1.25}
        color={isDark ? "#fde68a" : "#ffffff"}
      />
      <pointLight
        position={[-4, -3, 2]}
        intensity={isDark ? 1.1 : 0.7}
        color={isDark ? "#38bdf8" : "#f59e0b"}
      />
      <NeuralCoreConstruct
        mouseOffset={mouseOffset}
        scrollProgress={scrollProgress}
        isDark={isDark}
      />
    </Canvas>
  );
}
