'use block';
'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { memories, MemoryEvent } from '@/data/memories';
import { useGame } from '@/context/GameContext';
import Image from 'next/image';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

export default function MemoryTunnel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { findHeart, foundHearts } = useGame();
  const heartId = 'heart-tunnel-3'; // Hidden on the 3rd card
  const isHeartFound = foundHearts.includes(heartId);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <section className="relative w-full h-screen min-h-screen bg-gradient-to-b from-[#030008] to-[#0c051a] flex flex-col justify-center items-center overflow-hidden select-none py-12">
      {/* Background glowing nebula */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[radial-gradient(circle_at_center,rgba(138,43,226,0.06)_0%,rgba(255,42,133,0.03)_50%,transparent_70%)] pointer-events-none filter blur-3xl" />

      {/* Section Header */}
      <div className="text-center z-20 mb-8 md:mb-12 pointer-events-none">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-2xl md:text-4xl text-white font-light tracking-wide text-glow-pink"
        >
          The Memory Album
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-[9px] uppercase tracking-[0.25em] text-gray-400 mt-2 font-light"
        >
          Browse through our 90 cherished moments
        </motion.p>
      </div>

      {/* 3D Cover Flow Carousel */}
      <div className="relative w-full max-w-5xl h-[380px] md:h-[480px] flex items-center justify-center perspective-[1200px] z-10 px-4">
        <div className="relative w-full h-full flex items-center justify-center transform-style-3d">
          {memories.map((memory, index) => {
            // Calculate relative offset from active card
            const offset = index - activeIndex;
            const absOffset = Math.abs(offset);

            // We only render cards that are within 3 steps of the active card to save performance
            if (absOffset > 2 && absOffset !== memories.length - 1 && absOffset !== memories.length - 2) {
              return null;
            }

            // Handle wrap-around for circular carousel behavior
            let displayOffset = offset;
            if (offset > memories.length / 2) {
              displayOffset = offset - memories.length;
            } else if (offset < -memories.length / 2) {
              displayOffset = offset + memories.length;
            }

            const absDisplayOffset = Math.abs(displayOffset);

            // Calculate 3D transforms based on display offset
            const rotateY = displayOffset * -35; // rotate side cards in 3D
            const z = absDisplayOffset * -150;   // push side cards into the distance
            const x = displayOffset * 180;       // spread cards horizontally
            const opacity = absDisplayOffset === 0 ? 1 : absDisplayOffset === 1 ? 0.4 : 0.1;
            const scale = absDisplayOffset === 0 ? 1.0 : 0.8;

            return (
              <motion.div
                key={memory.id}
                initial={false}
                animate={{
                  x,
                  z,
                  rotateY,
                  opacity,
                  scale,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 150,
                  damping: 18,
                }}
                onClick={() => setActiveIndex(index)}
                style={{
                  pointerEvents: absDisplayOffset === 0 ? 'auto' : 'none', // Only active card is clickable
                }}
                className={`absolute w-[240px] md:w-[360px] p-4 rounded-2xl glassmorphism flex flex-col border border-white/5 shadow-2xl cursor-pointer hover:border-cosmic-pink/30 hover:shadow-glow-purple group origin-center`}
              >
                {/* Date */}
                <div className="text-[9px] md:text-xs font-semibold tracking-[0.2em] text-cosmic-pink uppercase mb-2">
                  {memory.date}, {memory.year}
                </div>

                {/* Title */}
                <h3 className="font-serif text-sm md:text-lg text-white font-light mb-3">
                  {memory.title}
                </h3>

                {/* Image */}
                <div className="relative w-full h-36 md:h-52 rounded-xl overflow-hidden border border-white/5 bg-neutral-900/50">
                  <Image
                    src={memory.mediaUrl}
                    alt={memory.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={absDisplayOffset === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0518]/30 to-transparent" />

                  {/* Hidden Heart Hunt - Hidden on the 3rd card (index 2) */}
                  {index === 2 && absDisplayOffset === 0 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        findHeart(heartId);
                      }}
                      className={`absolute bottom-3 right-3 z-30 p-2 rounded-full backdrop-blur-md border cursor-pointer transition-all duration-500 ${
                        isHeartFound
                          ? 'bg-cosmic-pink border-cosmic-pink text-white scale-110 shadow-glow-pink'
                          : 'bg-black/40 border-white/10 text-cosmic-pink/30 hover:text-cosmic-pink hover:scale-110 hover:border-cosmic-pink/50'
                      }`}
                      title={isHeartFound ? "Heart found!" : "What's this?"}
                    >
                      <Heart size={12} className={isHeartFound ? "fill-white" : "fill-transparent"} />
                    </button>
                  )}
                </div>

                {/* Description */}
                <p className="text-[10px] md:text-xs text-gray-300 leading-relaxed font-light mt-3 select-text line-clamp-2">
                  {memory.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center gap-6 mt-8 md:mt-12 z-20">
        <button
          onClick={handlePrev}
          className="h-10 w-10 flex items-center justify-center rounded-full bg-[#0d0518]/80 border border-white/5 text-white cursor-pointer hover:border-cosmic-pink hover:text-cosmic-pink transition-all duration-300 shadow-lg"
          aria-label="Previous Memory"
        >
          <ChevronLeft size={20} />
        </button>

        <span className="text-xs font-mono text-gray-400 tracking-widest">
          {activeIndex + 1} / {memories.length}
        </span>

        <button
          onClick={handleNext}
          className="h-10 w-10 flex items-center justify-center rounded-full bg-[#0d0518]/80 border border-white/5 text-white cursor-pointer hover:border-cosmic-pink hover:text-cosmic-pink transition-all duration-300 shadow-lg"
          aria-label="Next Memory"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
