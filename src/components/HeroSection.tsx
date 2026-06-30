'use block';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/context/GameContext';
import { Heart } from 'lucide-react';

interface HeroSectionProps {
  onStartJourney: () => void;
}

export default function HeroSection({ onStartJourney }: HeroSectionProps) {
  const sentence = "Among billions of people, the universe chose to bring me to you, Diti.";
  const { findHeart, foundHearts } = useGame();
  const heartId = 'heart-hero';
  const isHeartFound = foundHearts.includes(heartId);

  // Variants for character animation
  const sentenceVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.5,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const,
      },
    },
  };


  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6 text-center select-none">
      {/* Hidden Heart Hunt - Floating in the top-left area */}
      <div className="absolute top-24 left-8 md:left-16 z-30">
        <button
          onClick={() => findHeart(heartId)}
          className={`p-2.5 rounded-full cursor-pointer transition-all duration-700 ${
            isHeartFound
              ? 'text-cosmic-pink scale-110 shadow-glow-pink'
              : 'text-white/5 hover:text-cosmic-pink/40 hover:scale-110'
          }`}
          title={isHeartFound ? "Heart found!" : "Aligning star"}
        >
          <Heart size={14} className={isHeartFound ? "fill-cosmic-pink" : "fill-transparent"} />
        </button>
      </div>

      {/* Cinematic Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[radial-gradient(circle_at_center,rgba(255,42,133,0.08)_0%,rgba(138,43,226,0.04)_50%,transparent_70%)] pointer-events-none filter blur-2xl animate-pulse-slow" />

      <div className="max-w-4xl w-full z-10 flex flex-col items-center justify-center">
        {/* Soft floating birthday greeting */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="text-cosmic-gold font-serif text-lg md:text-xl tracking-[0.3em] uppercase mb-6 font-medium text-glow-gold"
        >
          Happy 23rd Birthday, Diti
        </motion.div>

        {/* Cinematic Main Title */}
        <motion.h1
          variants={sentenceVariants}
          initial="hidden"
          animate="visible"
          className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-extralight leading-relaxed md:leading-normal mb-12 tracking-wide text-glow-violet px-4"
        >
          {sentence.split("").map((char, index) => (
            <motion.span key={index} variants={letterVariants}>
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Begin Journey Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 4.2, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4"
        >
          <button
            onClick={onStartJourney}
            className="px-10 py-4 rounded-full border border-white/10 bg-[#0d0518]/55 backdrop-blur-md text-white font-medium tracking-[0.2em] text-xs uppercase cursor-pointer relative overflow-hidden group shadow-lg transition-all duration-500 hover:border-cosmic-pink/60 hover:shadow-glow-pink"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-cosmic-pink to-cosmic-violet opacity-0 group-hover:opacity-15 transition-opacity duration-500" />
            <span className="relative flex items-center gap-2">
              Begin The Journey
            </span>
          </button>

          {/* Mouse scroll indicator */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-12 flex flex-col items-center gap-2 opacity-30 cursor-pointer"
            onClick={onStartJourney}
          >
            <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-light">Scroll Down</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
