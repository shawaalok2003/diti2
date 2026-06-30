'use block';
'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '@/context/AudioContext';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const { togglePlay } = useAudio();

  useEffect(() => {
    // Simulate loading progress
    const duration = 3500; // 3.5 seconds for cinematic pacing
    const interval = 30;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsLoaded(true);
          return 100;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    // Start background music
    togglePlay();
    onComplete();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 1.2, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030008] px-6 text-center"
      >
        {/* Glowing cosmic dust effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(138,43,226,0.1),transparent_50%)] pointer-events-none" />
        
        <div className="max-w-2xl w-full z-10">
          {/* Dedication */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="text-xs tracking-[0.3em] uppercase text-cosmic-pink mb-4 font-medium"
          >
            For Diti Paul
          </motion.div>

          {/* Quote */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="font-serif text-2xl md:text-3xl italic text-gray-200 leading-relaxed mb-16 font-light"
          >
            "In a universe of infinite possibilities... <br className="hidden md:block" />
            this moment was always meant to be."
          </motion.p>

          <div className="h-[3px] w-full max-w-md mx-auto bg-gray-900/50 rounded-full overflow-hidden relative border border-white/5">
            {/* Progress bar fill */}
            <motion.div
              className="h-full bg-gradient-to-r from-cosmic-violet via-cosmic-pink to-cosmic-gold rounded-full"
              style={{ width: `${progress}%` }}
            />
            {/* Glow effect moving with progress */}
            <div 
              className="absolute top-0 bottom-0 w-8 bg-white/30 blur-sm -skew-x-12 animate-pulse"
              style={{ left: `calc(${progress}% - 2rem)` }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs tracking-[0.2em] uppercase text-gray-500 mt-4 h-6 font-medium"
          >
            {!isLoaded ? `Aligning the Stars... ${Math.round(progress)}%` : 'The universe is ready'}
          </motion.div>

          {/* Enter Button */}
          <div className="h-16 mt-12 flex items-center justify-center">
            <AnimatePresence>
              {isLoaded && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  onClick={handleEnter}
                  className="px-8 py-3 rounded-full border border-cosmic-pink/40 bg-gradient-to-r from-cosmic-pink/10 to-cosmic-violet/10 text-white font-medium tracking-widest text-xs uppercase cursor-pointer relative overflow-hidden group shadow-lg shadow-glow-pink hover:border-cosmic-pink transition-all duration-300"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cosmic-pink to-cosmic-violet opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  <span className="relative flex items-center gap-2">
                    Enter The Universe
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-300"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Small note at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 text-[10px] tracking-wider uppercase text-gray-400 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 10v3a1 1 0 0 0 1 1h6.5a.5.5 0 0 1 .35.85l-1.7 1.7a1 1 0 0 0 0 1.42l.08.08a1 1 0 0 0 1.42 0l3-3a1 1 0 0 0 0-1.42l-3-3a1 1 0 0 0-1.42 0l-.08.08a1 1 0 0 0 0 1.42l1.7 1.7a.5.5 0 0 1-.35.85H3a1 1 0 0 1-1-1v-3Z"/><path d="M22 14v-3a1 1 0 0 0-1-1h-6.5a.5.5 0 0 1-.35-.85l1.7-1.7a1 1 0 0 0 0-1.42l-.08-.08a1 1 0 0 0-1.42 0l-3 3a1 1 0 0 0 0 1.42l3 3a1 1 0 0 0 1.42 0l.08-.08a1 1 0 0 0 0-1.42l-1.7-1.7a.5.5 0 0 1 .35-.85H21a1 1 0 0 1 1 1v3Z"/></svg>
          Headphones Recommended • Audio Will Play
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
