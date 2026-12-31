"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type ServiceSceneKind = "whatsapp" | "workflow" | "fastapi" | "llm-api";

class ServiceWebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StudioEnvSetup() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    return () => {
      scene.environment = null;
      envRT.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function ServiceSceneMesh({
  kind,
  hovered,
}: {
  kind: ServiceSceneKind;
  hovered: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const materials = useMemo(() => {
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0xeff6ff,
      transmission: 0.72,
      transparent: true,
      opacity: 0.85,
      roughness: 0.14,
      ior: 1.45,
      thickness: 0.5,
      metalness: 0.08,
      clearcoat: 1,
    });
    const gold = new THREE.MeshStandardMaterial({
      color: 0xd4a448,
      metalness: 0.88,
      roughness: 0.24,
    });
    const cobalt = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.15,
      roughness: 0.22,
    });
    const emerald = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 1.1,
      roughness: 0.22,
    });
    return { glass, gold, cobalt, emerald };
  }, []);

  const tubes = useMemo(() => {
    const makeTube = (pts: [number, number, number][], r: number) =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
        32,
        r,
        12,
        false
      );

    if (kind === "whatsapp") {
      return [
        makeTube(
          [
            [-1.1, 0.1, 0.15],
            [-0.4, 0.3, 0.08],
            [0, 0.1, 0],
          ],
          0.032
        ),
        makeTube(
          [
            [0, 0.1, 0],
            [0.6, 0.32, 0.08],
            [1.15, 0.45, 0.12],
          ],
          0.026
        ),
        makeTube(
          [
            [0, 0.1, 0],
            [0.6, -0.15, 0.06],
            [1.15, -0.28, -0.04],
          ],
          0.026
        ),
      ];
    }

    if (kind === "workflow") {
      return [
        makeTube(
          [
            [-1.65, 0.18, 0.12],
            [-1.0, 0.48, 0.18],
            [-0.52, -0.1, -0.08],
            [0, -0.32, 0.14],
            [0.52, 0.22, 0.1],
            [1.05, 0.46, 0.05],
            [1.65, -0.06, -0.1],
          ],
          0.032
        ),
      ];
    }

    if (kind === "fastapi") {
      return [
        makeTube(
          [
            [-0.35, -0.4, 0],
            [0.45, -0.2, 0.15],
            [1.2, 0.05, 0],
          ],
          0.03
        ),
        makeTube(
          [
            [-0.35, 0.05, 0],
            [0.45, 0.08, 0.12],
            [1.2, 0.05, 0],
          ],
          0.03
        ),
        makeTube(
          [
            [-0.35, 0.5, 0],
            [0.45, 0.3, 0.12],
            [1.2, 0.05, 0],
          ],
          0.03
        ),
      ];
    }

    return [
      makeTube(
        [
          [0, 0.12, 0],
          [-0.95, 0.4, -0.4],
          [-1.65, 0.35, -0.65],
        ],
        0.028
      ),
      makeTube(
        [
          [0, 0.12, 0],
          [0.95, 0.4, -0.4],
          [1.65, 0.35, -0.65],
        ],
        0.028
      ),
      makeTube(
        [
          [0, 0.12, 0],
          [-0.95, 0.25, 0.42],
          [-1.7, 0.12, 0.72],
        ],
        0.028
      ),
      makeTube(
        [
          [0, 0.12, 0],
          [0.95, 0.25, 0.42],
          [1.7, 0.12, 0.72],
        ],
        0.028
      ),
    ];
  }, [kind]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.06;
    groupRef.current.rotation.y += delta * (hovered ? 0.42 : 0.16);
  });

  return (
    <group ref={groupRef}>
      {kind === "whatsapp" && (
        <>
          <mesh position={[0, -0.75, 0]} material={materials.glass}>
            <boxGeometry args={[4.1, 0.14, 2.0]} />
          </mesh>
          <mesh
            position={[-1.45, 0.1, 0.14]}
            rotation={[0, 0.25, 0]}
            material={materials.glass}
          >
            <boxGeometry args={[1.05, 1.45, 0.15]} />
          </mesh>
          <mesh
            position={[-1.42, 0.14, 0.25]}
            rotation={[0, 0.25, 0]}
            material={materials.emerald}
          >
            <torusGeometry args={[0.3, 0.05, 16, 40]} />
          </mesh>
          <mesh
            position={[0, 0.1, 0]}
            rotation={[0.35, 0, 0]}
            material={materials.gold}
          >
            <torusGeometry args={[0.58, 0.065, 18, 48]} />
          </mesh>
          <mesh position={[0, 0.1, 0]} material={materials.emerald}>
            <icosahedronGeometry args={[0.3, 1]} />
          </mesh>
          {[-0.28, 0.12, 0.5].map((y, idx) => (
            <mesh
              key={idx}
              position={[1.45, y, idx * 0.1]}
              rotation={[0, -0.25, 0]}
              material={materials.glass}
            >
              <boxGeometry args={[1.08, 0.28, 0.12]} />
            </mesh>
          ))}
          {tubes.map((geo, idx) => (
            <mesh
              key={idx}
              geometry={geo}
              material={idx === 0 ? materials.emerald : materials.cobalt}
            />
          ))}
        </>
      )}

      {kind === "workflow" && (
        <>
          {[
            [-1.65, 0.18, 0.12],
            [-0.52, -0.1, -0.08],
            [0.52, 0.22, 0.1],
            [1.65, -0.06, -0.1],
          ].map(([x, y, z], idx) => (
            <group key={idx} position={[x, y, z]}>
              <mesh rotation={[0.25, 0.35, 0.1]} material={materials.glass}>
                <boxGeometry args={[0.72, 0.72, 0.72]} />
              </mesh>
              <mesh
                rotation={[idx % 2 === 0 ? 0.6 : -0.5, 0.4, 0]}
                material={materials.gold}
              >
                <torusGeometry args={[0.5, 0.045, 16, 40]} />
              </mesh>
              <mesh material={materials.cobalt}>
                <octahedronGeometry args={[0.17, 0]} />
              </mesh>
            </group>
          ))}
          {tubes.map((geo, idx) => (
            <mesh key={idx} geometry={geo} material={materials.cobalt} />
          ))}
        </>
      )}

      {kind === "fastapi" && (
        <>
          {[0, 1, 2].map((i) => (
            <group key={i} position={[-1.08, -0.4 + i * 0.45, 0]} rotation={[0, 0.25, 0]}>
              <mesh material={materials.glass}>
                <boxGeometry args={[1.6, 0.22, 1.2]} />
              </mesh>
              <mesh position={[0, 0.11, 0]} material={materials.gold}>
                <boxGeometry args={[1.64, 0.045, 1.24]} />
              </mesh>
            </group>
          ))}
          <mesh position={[1.28, 0.05, 0]} material={materials.glass}>
            <cylinderGeometry args={[0.68, 0.68, 1.38, 6]} />
          </mesh>
          <mesh
            position={[1.28, 0.05, 0]}
            rotation={[Math.PI / 2 - 0.25, 0, 0]}
            material={materials.gold}
          >
            <torusGeometry args={[0.8, 0.048, 16, 48]} />
          </mesh>
          <mesh position={[1.28, 0.05, 0]} material={materials.cobalt}>
            <octahedronGeometry args={[0.3, 1]} />
          </mesh>
          {tubes.map((geo, idx) => (
            <mesh
              key={idx}
              geometry={geo}
              material={idx === 1 ? materials.gold : materials.cobalt}
            />
          ))}
        </>
      )}

      {kind === "llm-api" && (
        <>
          <mesh
            position={[0, -0.3, 0]}
            rotation={[0.18, 0, 0]}
            material={materials.glass}
          >
            <boxGeometry args={[3.4, 0.15, 2.0]} />
          </mesh>
          <mesh
            position={[0, -0.06, 0]}
            rotation={[0.18, 0, 0]}
            material={materials.gold}
          >
            <boxGeometry args={[1.1, 0.24, 1.1]} />
          </mesh>
          <mesh position={[0, 0.26, 0.04]} material={materials.cobalt}>
            <icosahedronGeometry args={[0.35, 0]} />
          </mesh>
          <mesh
            position={[0, 0.22, 0.04]}
            rotation={[Math.PI / 2 - 0.18, 0, 0]}
            material={materials.gold}
          >
            <torusGeometry args={[0.9, 0.025, 14, 56]} />
          </mesh>
          {[
            [-1.65, 0.35, -0.65],
            [1.65, 0.35, -0.65],
            [-1.7, 0.12, 0.72],
            [1.7, 0.12, 0.72],
          ].map(([x, y, z], idx) => (
            <group key={idx} position={[x, y, z]}>
              <mesh rotation={[0, x > 0 ? -0.35 : 0.35, 0]} material={materials.glass}>
                <boxGeometry args={[0.64, 0.44, 0.44]} />
              </mesh>
              <mesh position={[0, 0.28, 0]} material={materials.gold}>
                <sphereGeometry args={[0.075, 12, 12]} />
              </mesh>
            </group>
          ))}
          {tubes.map((geo, idx) => (
            <mesh key={idx} geometry={geo} material={materials.cobalt} />
          ))}
        </>
      )}
    </group>
  );
}

export default function Service3DVisual({
  kind,
  hovered,
}: {
  kind: ServiceSceneKind;
  hovered: boolean;
}) {
  const [webglReady, setWebglReady] = useState(true);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!c.getContext("webgl") && !c.getContext("experimental-webgl")) {
        setWebglReady(false);
      }
    } catch {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { rootMargin: "180px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallback = (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 via-white to-amber-50/40 dark:from-slate-900 dark:via-[#0B111C] dark:to-amber-950/20">
      <div className="h-14 w-14 rounded-2xl border border-amber-400/40 bg-amber-400/10" />
    </div>
  );

  if (!webglReady) return fallback;

  return (
    <div ref={containerRef} className="h-full w-full">
      {inView ? (
        <ServiceWebGLErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 1.35, 5.8], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: "default" }}
            style={{ background: "transparent" }}
          >
            <StudioEnvSetup />
            <ambientLight intensity={0.85} />
            <directionalLight position={[4, 6, 5]} intensity={1.7} color="#ffffff" />
            <directionalLight position={[-4, 3, 4]} intensity={0.9} color="#dbeafe" />
            <ServiceSceneMesh kind={kind} hovered={hovered} />
          </Canvas>
        </ServiceWebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
