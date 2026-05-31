'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import skills from '@/data/skills';

function SkillNode({
  position,
  label,
  color,
  size,
}: {
  position: [number, number, number];
  label: string;
  color: string;
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.05;
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.7} />
      </mesh>
      <Text
        position={[0, size + 0.15, 0]}
        fontSize={0.12}
        color="#e0e0e0"
        anchorX="center"
        anchorY="bottom"
        font={undefined}
      >
        {label}
      </Text>
    </group>
  );
}

function SkillSphereInner() {
  const nodes = useMemo(() => {
    const result: Array<{
      position: [number, number, number];
      label: string;
      color: string;
      size: number;
    }> = [];

    const radius = 2.5;
    let idx = 0;

    for (const category of skills) {
      for (const skill of category.skills) {
        const phi = Math.acos(-1 + (2 * idx) / (skills.reduce((a, c) => a + c.skills.length, 0)));
        const theta = Math.sqrt(skills.reduce((a, c) => a + c.skills.length, 0) * Math.PI) * phi;

        result.push({
          position: [
            radius * Math.cos(theta) * Math.sin(phi),
            radius * Math.sin(theta) * Math.sin(phi),
            radius * Math.cos(phi),
          ],
          label: skill.name,
          color: category.color,
          size: 0.06 + (skill.proficiency / 100) * 0.08,
        });
        idx++;
      }
    }

    return result;
  }, []);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      <group ref={groupRef}>
        {nodes.map((node, i) => (
          <SkillNode key={node.label} {...node} />
        ))}
        {/* Wireframe sphere outline */}
        <mesh>
          <sphereGeometry args={[2.5, 24, 24]} />
          <meshBasicMaterial color="#4e9af1" wireframe transparent opacity={0.05} />
        </mesh>
      </group>
    </>
  );
}

export default function SkillSphere() {
  return (
    <div style={{ width: '100%', height: '400px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <SkillSphereInner />
      </Canvas>
      <div
        style={{
          position: 'absolute',
          bottom: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          color: '#555',
        }}
      >
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
}
