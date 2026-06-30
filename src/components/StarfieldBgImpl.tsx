'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Stars = () => {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random positions for 2500 stars
  const { positions, colors } = useMemo(() => {
    const count = 2500;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const pinkColor = new THREE.Color('#ff2a85');
    const violetColor = new THREE.Color('#8a2be2');
    const goldColor = new THREE.Color('#ffd700');
    const whiteColor = new THREE.Color('#ffffff');

    for (let i = 0; i < count; i++) {
      // Position in a wide sphere
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 15 + Math.random() * 35; // Distribute between radius 15 and 50

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Color distribution: 60% white/soft blue, 15% pink, 15% violet, 10% gold
      const rand = Math.random();
      let color = whiteColor;
      if (rand < 0.15) {
        color = pinkColor;
      } else if (rand < 0.30) {
        color = violetColor;
      } else if (rand < 0.40) {
        color = goldColor;
      }

      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }

    return { positions: pos, colors: cols };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    
    // Slow, dreamy rotation
    pointsRef.current.rotation.y += delta * 0.02;
    pointsRef.current.rotation.x += delta * 0.01;

    // React to mouse movement with subtle parallax
    const { x, y } = state.pointer;
    pointsRef.current.rotation.y += (x * 0.05 - pointsRef.current.rotation.y) * 0.05;
    pointsRef.current.rotation.x += (-y * 0.05 - pointsRef.current.rotation.x) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        sizeAttenuation={true}
        vertexColors={true}
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

const StarfieldBgImpl = () => {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-gradient-to-b from-[#030008] via-[#090314] to-[#0c051a] overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 60, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#030008']} />
        <ambientLight intensity={0.5} />
        <Stars />
        {/* Subtle background fog */}
        <fog attach="fog" args={['#030008', 15, 45]} />
      </Canvas>
      {/* Nebula ambient overlay */}
      <div className="absolute inset-0 opacity-25 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(138,43,226,0.15),transparent_50%),radial-gradient(circle_at_20%_80%,rgba(255,42,133,0.1),transparent_40%)] animate-pulse-slow" />
    </div>
  );
};

export default StarfieldBgImpl;
