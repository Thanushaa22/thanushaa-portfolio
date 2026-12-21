"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DOORS, type DoorSpec } from "@/data/doors";

interface CorridorCanvasProps {
  activeIndex: number;
  hoveredSlug: string | null;
  openingSlug: string | null;
  onHoverDoor: (slug: string | null) => void;
  onSelectDoor: (door: DoorSpec, index: number) => void;
  onChangeActiveIndex: (index: number) => void;
}

const DOOR_SPACING = 3.1;

function DoorMotifGeometry({
  motif,
  accent,
  active,
}: {
  motif: DoorSpec["motif"];
  accent: string;
  active: boolean;
}) {
  const color = useMemo(() => new THREE.Color(accent), [accent]);
  const emissiveIntensity = active ? 1.25 : 0.45;

  if (motif === "terminal") {
    return (
      <group position={[0, 0.12, 0.055]}>
        {[-0.28, -0.1, 0.08, 0.26].map((y, idx) => (
          <mesh key={y} position={[idx % 2 === 0 ? -0.08 : 0.04, y, 0]}>
            <boxGeometry args={[idx === 1 ? 0.56 : 0.72, 0.04, 0.015]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (motif === "layers") {
    return (
      <group position={[0, 0.1, 0.055]}>
        {[0.28, 0.04, -0.2].map((y, i) => (
          <mesh key={y} position={[0, y, i * 0.014]}>
            <boxGeometry args={[0.78 - i * 0.14, 0.16, 0.02]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={emissiveIntensity * 0.55}
              transparent
              opacity={0.78 - i * 0.15}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (motif === "neural") {
    const pts = [
      [-0.28, 0.28],
      [-0.28, -0.02],
      [0, 0.16],
      [0, -0.18],
      [0.28, 0.24],
      [0.28, -0.06],
    ];
    return (
      <group position={[0, 0.08, 0.055]}>
        {pts.map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.01]}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (motif === "portal") {
    return (
      <group position={[0, 0.1, 0.055]}>
        <mesh>
          <torusGeometry args={[0.32, 0.02, 12, 40]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[0.19, 0.015, 12, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity * 0.8}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity * 1.3}
          />
        </mesh>
      </group>
    );
  }

  if (motif === "analytics") {
    return (
      <group position={[0, -0.02, 0.055]}>
        {[
          [-0.27, 0.22],
          [-0.09, 0.42],
          [0.09, 0.3],
          [0.27, 0.58],
        ].map(([x, h], idx) => (
          <mesh key={idx} position={[x, h / 2 - 0.16, 0]}>
            <boxGeometry args={[0.11, h, 0.02]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={emissiveIntensity * 0.8}
            />
          </mesh>
        ))}
      </group>
    );
  }

  // Cloud & Emerging Tech
  return (
    <group position={[0, 0.1, 0.055]}>
      <mesh position={[0, 0.18, 0]}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          wireframe
        />
      </mesh>
      <mesh position={[-0.24, -0.14, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      <mesh position={[0.24, -0.14, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
    </group>
  );
}

function ArchitecturalDoor({
  door,
  index,
  isHovered,
  isActive,
  isOpening,
  onHover,
  onClick,
}: {
  door: DoorSpec;
  index: number;
  isHovered: boolean;
  isActive: boolean;
  isOpening: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}) {
  const pivotRef = useRef<THREE.Group>(null);
  const handleRef = useRef<THREE.Mesh>(null);
  const x = index * DOOR_SPACING;

  useFrame((_, delta) => {
    if (!pivotRef.current) return;
    // Swing door inward smoothly
    const targetAngle = isOpening ? -1.35 : isHovered ? -0.22 : isActive ? -0.05 : 0;
    pivotRef.current.rotation.y = THREE.MathUtils.lerp(
      pivotRef.current.rotation.y,
      targetAngle,
      Math.min(1, delta * (isOpening ? 5.2 : 6.5))
    );

    if (handleRef.current) {
      const targetHandleRot = isHovered || isOpening ? -0.28 : 0;
      handleRef.current.rotation.z = THREE.MathUtils.lerp(
        handleRef.current.rotation.z,
        targetHandleRot,
        Math.min(1, delta * 9)
      );
    }
  });

  return (
    <group position={[x, 0, 0]}>
      {/* Recessed glowing interior chamber behind the door */}
      <mesh position={[0, 1.35, -0.35]}>
        <planeGeometry args={[1.42, 2.74]} />
        <meshBasicMaterial
          color={isOpening ? door.accentColor : "#060606"}
          transparent
          opacity={isOpening ? 0.92 : 1}
        />
      </mesh>

      {/* Architectural Frame (Left, Right, Top Lintel) */}
      <mesh position={[-0.78, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 2.86, 0.26]} />
        <meshStandardMaterial color={door.frameColor} roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0.78, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 2.86, 0.26]} />
        <meshStandardMaterial color={door.frameColor} roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 2.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.16, 0.28]} />
        <meshStandardMaterial color={door.frameColor} roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Overhead Light Strip */}
      <mesh position={[0, 2.95, 0.18]}>
        <boxGeometry args={[1.2, 0.035, 0.04]} />
        <meshStandardMaterial
          color={door.accentColor}
          emissive={door.accentColor}
          emissiveIntensity={isHovered || isActive || isOpening ? 2.1 : 0.45}
        />
      </mesh>

      {/* Hinged Door Leaf */}
      <group ref={pivotRef} position={[-0.7, 0, 0.02]}>
        <mesh
          position={[0.7, 1.34, 0]}
          castShadow
          receiveShadow
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHover(false);
            document.body.style.cursor = "";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        >
          <boxGeometry args={[1.4, 2.68, 0.09]} />
          <meshStandardMaterial
            color={door.doorSurfaceColor}
            roughness={0.42}
            metalness={0.28}
          />
        </mesh>

        {/* Subtle recessed molding border */}
        <mesh position={[0.7, 1.34, 0.048]}>
          <boxGeometry args={[1.14, 2.34, 0.012]} />
          <meshStandardMaterial
            color="#111111"
            roughness={0.7}
            metalness={0.2}
          />
        </mesh>

        {/* Door-specific 3D architectural motif */}
        <group position={[0.7, 1.34, 0]}>
          <DoorMotifGeometry
            motif={door.motif}
            accent={door.accentColor}
            active={isHovered || isActive || isOpening}
          />
        </group>

        {/* Metallic Lever Handle */}
        <group position={[1.24, 1.22, 0.075]}>
          <mesh>
            <cylinderGeometry args={[0.035, 0.035, 0.03, 16]} />
            <meshStandardMaterial color="#C8A45D" metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh ref={handleRef} position={[-0.08, 0, 0.028]}>
            <boxGeometry args={[0.18, 0.032, 0.025]} />
            <meshStandardMaterial
              color={isHovered ? "#E4CA92" : "#C8A45D"}
              metalness={0.88}
              roughness={0.2}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function CorridorScene({
  activeIndex,
  hoveredSlug,
  openingSlug,
  onHoverDoor,
  onSelectDoor,
  onChangeActiveIndex,
}: CorridorCanvasProps) {
  const dragRef = useRef<{ down: boolean; startX: number; moved: boolean }>({
    down: false,
    startX: 0,
    moved: false,
  });

  useFrame((state, delta) => {
    const cam = state.camera;
    const openingIndex = openingSlug
      ? DOORS.findIndex((d) => d.slug === openingSlug)
      : -1;
    const focusIndex = openingIndex >= 0 ? openingIndex : activeIndex;
    const targetX = focusIndex * DOOR_SPACING;
    const targetZ = openingIndex >= 0 ? 0.35 : 5.2;
    const targetY = openingIndex >= 0 ? 1.36 : 1.48;

    // Gentle pointer parallax
    const parallaxX = openingIndex >= 0 ? 0 : state.pointer.x * 0.22;
    const parallaxY = openingIndex >= 0 ? 0 : state.pointer.y * 0.08;

    const nextX = THREE.MathUtils.lerp(
      cam.position.x,
      targetX + parallaxX,
      Math.min(1, delta * (openingIndex >= 0 ? 4.2 : 5.5))
    );
    const nextY = THREE.MathUtils.lerp(
      cam.position.y,
      targetY + parallaxY,
      Math.min(1, delta * 5.5)
    );
    const nextZ = THREE.MathUtils.lerp(
      cam.position.z,
      targetZ,
      Math.min(1, delta * (openingIndex >= 0 ? 3.8 : 5))
    );
    cam.position.set(nextX, nextY, nextZ);
    cam.lookAt(targetX, 1.36, -1.2);
  });

  return (
    <group
      onPointerDown={(e) => {
        dragRef.current = { down: true, startX: e.clientX, moved: false };
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.down) return;
        const dx = e.clientX - dragRef.current.startX;
        if (Math.abs(dx) > 48) {
          dragRef.current.moved = true;
          dragRef.current.startX = e.clientX;
          if (dx < 0) {
            onChangeActiveIndex(Math.min(DOORS.length - 1, activeIndex + 1));
          } else {
            onChangeActiveIndex(Math.max(0, activeIndex - 1));
          }
        }
      }}
      onPointerUp={() => {
        dragRef.current.down = false;
      }}
    >
      <color attach="background" args={["#0E0E0E"]} />
      <fog attach="fog" args={["#0E0E0E", 7.5, 22]} />

      <ambientLight intensity={0.48} />
      <directionalLight position={[4, 7, 6]} intensity={1.15} castShadow />
      <pointLight
        position={[activeIndex * DOOR_SPACING, 2.7, 2.2]}
        intensity={4.5}
        distance={8}
        color={DOORS[activeIndex]?.accentColor || "#C8A45D"}
      />

      {/* Architectural Hallway Back Wall */}
      <mesh position={[(DOORS.length - 1) * DOOR_SPACING * 0.5, 2.1, -0.16]} receiveShadow>
        <planeGeometry args={[28, 6.2]} />
        <meshStandardMaterial color="#181513" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Architectural Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[(DOORS.length - 1) * DOOR_SPACING * 0.5, 0, 2.5]}
        receiveShadow
      >
        <planeGeometry args={[28, 12]} />
        <meshStandardMaterial color="#100E0C" roughness={0.35} metalness={0.45} />
      </mesh>

      {/* Subtle Champagne Gold floor guide track */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[(DOORS.length - 1) * DOOR_SPACING * 0.5, 0.005, 1.3]}
      >
        <planeGeometry args={[18, 0.025]} />
        <meshBasicMaterial color="#C8A45D" transparent opacity={0.5} />
      </mesh>

      {DOORS.map((door, index) => (
        <ArchitecturalDoor
          key={door.id}
          door={door}
          index={index}
          isHovered={hoveredSlug === door.slug}
          isActive={activeIndex === index}
          isOpening={openingSlug === door.slug}
          onHover={(hovered) => onHoverDoor(hovered ? door.slug : null)}
          onClick={() => {
            if (!dragRef.current.moved) {
              onSelectDoor(door, index);
            }
          }}
        />
      ))}
    </group>
  );
}

export default function CorridorCanvas(props: CorridorCanvasProps) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div className="flex h-full items-center justify-center bg-[#0E0E0E] p-8 text-center font-mono-tech text-xs text-[#F5F3EE]">
        WebGL context paused — switch to Lightweight CSS 3D mode above.
      </div>
    );
  }

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.48, 5.2], fov: 44 }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          setContextLost(true);
        });
      }}
      className="h-full w-full select-none"
    >
      <CorridorScene {...props} />
    </Canvas>
  );
}
