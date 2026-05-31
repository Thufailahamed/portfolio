'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, Octahedron, Tetrahedron } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({
  position,
  rotationSpeed,
  color,
  size,
  shape,
}: {
  position: [number, number, number];
  rotationSpeed: number;
  color: string;
  size: number;
  shape: 'icosahedron' | 'octahedron' | 'tetrahedron';
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * rotationSpeed;
    meshRef.current.rotation.y = t * rotationSpeed * 0.7;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.5 + position[0]) * 0.3;
  });

  const Component = shape === 'icosahedron' ? Icosahedron : shape === 'octahedron' ? Octahedron : Tetrahedron;

  return (
    <Component ref={meshRef} args={[size, 0]} position={position}>
      <meshBasicMaterial
        color={color}
        wireframe
        transparent
        opacity={0.15}
      />
    </Component>
  );
}

function Shapes() {
  return (
    <>
      <FloatingShape position={[-6, 3, -3]} rotationSpeed={0.15} color="#4e9af1" size={0.8} shape="icosahedron" />
      <FloatingShape position={[7, -2, -4]} rotationSpeed={0.2} color="#00d4aa" size={0.6} shape="octahedron" />
      <FloatingShape position={[-5, -3, -2]} rotationSpeed={0.1} color="#a855f7" size={0.5} shape="tetrahedron" />
      <FloatingShape position={[6, 4, -5]} rotationSpeed={0.12} color="#4e9af1" size={0.4} shape="tetrahedron" />
    </>
  );
}

export default function FloatingGeometry() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.6,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'none' }}
      >
        <Shapes />
      </Canvas>
    </div>
  );
}
