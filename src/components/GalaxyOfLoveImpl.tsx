'use block';
'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/context/GameContext';
import { Heart, X } from 'lucide-react';

interface PlanetData {
  id: string;
  name: string;
  color: string;
  radius: number;
  speed: number;
  size: number;
  text: string;
}

const planetsData: PlanetData[] = [
  { id: '1', name: "Your Kind Heart", color: "#ff2a85", radius: 4, speed: 0.6, size: 0.45, text: "The way you care for others, your endless empathy, and how you make everyone feel safe. Your heart is the warmest, most beautiful place in the entire universe." },
  { id: '2', name: "Your Radiant Smile", color: "#ffd700", radius: 6.5, speed: 0.4, size: 0.35, text: "Your smile has the power to light up the darkest days. It is my favorite sight in the world, a golden beam of pure happiness that dissolves all my worries." },
  { id: '3', name: "Your Beautiful Mind", color: "#8a2be2", radius: 9, speed: 0.3, size: 0.5, text: "Your intelligence, your curiosity, and the unique, brilliant way you see the world. I could listen to you talk about your thoughts, your dreams, and your ideas forever." },
  { id: '4', name: "Your Gentle Warmth", color: "#ffa500", radius: 11.5, speed: 0.2, size: 0.4, text: "The comfort of your embrace, the peace I feel when I am next to you. In your arms, the chaotic world finally makes perfect sense. You are my safe haven." },
  { id: '5', name: "Your Playful Spirit", color: "#00d2ff", radius: 14, speed: 0.15, size: 0.3, text: "Your child-like wonder, your silly jokes, and the joy you bring into the simplest moments. You teach me to appreciate the little things and keep my soul alive." }
];

interface PlanetProps {
  data: PlanetData;
  onSelect: (planet: PlanetData) => void;
}

const Planet = ({ data, onSelect }: PlanetProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.LineLoop>(null);
  const [hovered, setHovered] = useState(false);

  // Random starting angle
  const angleOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const angle = time * data.speed + angleOffset;
    
    // Set orbital position
    meshRef.current.position.x = Math.cos(angle) * data.radius;
    meshRef.current.position.z = Math.sin(angle) * data.radius;
    
    // Self rotation
    meshRef.current.rotation.y += 0.01;
  });

  // Create orbit line geometry
  const orbitPoints = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 64; i++) {
      const theta = (i / 64) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(theta) * data.radius, 0, Math.sin(theta) * data.radius));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [data.radius]);

  return (
    <group>
      {/* Orbit path */}
      <lineLoop ref={orbitRef} geometry={orbitPoints}>
        <lineBasicMaterial color="#ffffff" opacity={0.05} transparent={true} />
      </lineLoop>

      {/* Planet sphere */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(data);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <sphereGeometry args={[data.size * (hovered ? 1.2 : 1), 32, 32]} />
        <meshStandardMaterial
          color={data.color}
          emissive={data.color}
          emissiveIntensity={hovered ? 0.8 : 0.2}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
};

const CenterSun = () => {
  const sunRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!sunRef.current) return;
    const time = state.clock.getElapsedTime();
    // Pulse scale slightly
    const scale = 1.2 + Math.sin(time * 2) * 0.05;
    sunRef.current.scale.set(scale, scale, scale);
    sunRef.current.rotation.y += 0.005;
  });

  return (
    <mesh ref={sunRef}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial color="#ff2a85" />
      {/* Glow aura */}
      <pointLight color="#ff2a85" intensity={12} distance={30} decay={1.5} />
    </mesh>
  );
};

export default function GalaxyOfLoveImpl() {
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const { findHeart, foundHearts } = useGame();
  const heartId = 'heart-galaxy';
  const isHeartFound = foundHearts.includes(heartId);

  return (
    <section className="relative w-full h-screen min-h-screen select-none overflow-hidden bg-gradient-to-b from-[#0c051a] to-[#030008] py-16">
      {/* Title */}
      <div className="absolute top-12 left-0 right-0 text-center z-10 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide text-glow-gold"
        >
          Galaxy of Love
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mt-2 font-light"
        >
          Click on the orbiting spheres to explore my universe
        </motion.p>
      </div>

      {/* 3D Canvas */}
      <div className="w-full h-full">
        <Canvas camera={{ position: [0, 10, 18], fov: 55 }} gl={{ antialias: true }}>
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <CenterSun />
          {planetsData.map((planet) => (
            <Planet
              key={planet.id}
              data={planet}
              onSelect={setSelectedPlanet}
            />
          ))}
        </Canvas>
      </div>

      {/* Handwritten Note Overlay */}
      <AnimatePresence>
        {selectedPlanet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/75 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="w-full max-w-lg glassmorphism p-8 rounded-3xl relative border border-white/10 shadow-glow-purple"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPlanet(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer p-1 rounded-full hover:bg-white/5 transition-all"
              >
                <X size={20} />
              </button>

              {/* Title */}
              <div className="text-xs font-semibold tracking-[0.25em] uppercase text-cosmic-gold mb-2">
                Reason #{selectedPlanet.id}
              </div>
              <h3 className="font-serif text-2xl text-white mb-6 font-light">
                {selectedPlanet.name}
              </h3>

              {/* Handwritten content */}
              <div className="font-dancing text-2xl md:text-3xl text-cosmic-pink/90 leading-relaxed py-4 border-t border-b border-white/5 my-4 text-center select-text">
                "{selectedPlanet.text}"
              </div>

              {/* Secret Heart Hunt - Hidden in Planet 3 "Your Beautiful Mind" */}
              {selectedPlanet.id === '3' && (
                <div className="mt-6 flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => findHeart(heartId)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs tracking-wider uppercase cursor-pointer transition-all duration-500 ${
                      isHeartFound
                        ? 'bg-cosmic-pink/20 border-cosmic-pink text-cosmic-pink shadow-glow-pink'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:text-cosmic-pink hover:border-cosmic-pink/50'
                    }`}
                  >
                    <Heart size={14} className={isHeartFound ? "fill-cosmic-pink" : "fill-transparent"} />
                    {isHeartFound ? "Cosmic Heart Discovered!" : "Inspect Cosmic Core"}
                  </motion.button>
                </div>
              )}

              <div className="text-right text-xs text-gray-500 mt-6 font-light">
                Written in the stars.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
