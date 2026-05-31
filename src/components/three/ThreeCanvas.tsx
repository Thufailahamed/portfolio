'use client';

import { Suspense, ReactNode } from 'react';
import dynamic from 'next/dynamic';

interface ThreeCanvasProps {
  children: ReactNode;
}

function CanvasInner({ children }: ThreeCanvasProps) {
  // This will only run on client
  const { Canvas } = require('@react-three/fiber');

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        {children}
      </Suspense>
    </Canvas>
  );
}

export default function ThreeCanvas({ children }: ThreeCanvasProps) {
  return (
    <Suspense fallback={null}>
      <CanvasInner>{children}</CanvasInner>
    </Suspense>
  );
}
