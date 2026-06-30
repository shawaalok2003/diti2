'use block';
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/context/GameContext';
import { Heart, X, Sparkles } from 'lucide-react';

interface Hint {
  id: string;
  name: string;
  hint: string;
}

const hints: Hint[] = [
  { id: 'heart-hero', name: 'Heart of Beginnings', hint: 'Near where the typewriter tells our story, floating in the cosmic dust.' },
  { id: 'heart-tunnel-3', name: 'Heart of Yesterday', hint: 'Deep inside the tunnel of our years, resting on our summer sunset beach memory.' },
  { id: 'heart-galaxy', name: 'Heart of the Cosmos', hint: 'Orbiting the planet of a beautiful mind in the Galaxy of Love.' },
  { id: 'heart-museum', name: 'Heart of Art', hint: 'Behind the glass of our city night memory in the Museum of Us.' },
  { id: 'heart-letters', name: 'Heart of Words', hint: 'Sealing a handwritten message meant for years from now.' },
  { id: 'heart-moon', name: 'Heart of Moonlight', hint: 'Drifting near the surface of the glowing moon in the Moon Garden.' },
  { id: 'heart-finale', name: 'Heart of the Present', hint: 'Tucked inside the final golden seal of my promise to you.' }
];

export default function HeartHunt() {
  const { foundHearts, foundCount, totalHearts, isGameCompleted, showUnlockModal, closeUnlockModal } = useGame();
  const [isOpen, setIsOpen] = useState(false);
  const [showSecret, setShowSecret] = useState(false);

  return (
    <>
      {/* Floating Counter Widget */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-[#0d0518]/80 border border-white/5 backdrop-blur-md text-white hover:border-cosmic-pink/50 hover:shadow-glow-pink transition-all duration-300 cursor-pointer shadow-lg group"
      >
        <Heart 
          size={16} 
          className={`text-cosmic-pink transition-transform duration-300 group-hover:scale-120 ${
            foundCount > 0 ? 'fill-cosmic-pink animate-pulse' : 'fill-transparent'
          }`} 
        />
        <span className="text-xs font-semibold tracking-wider font-mono">
          {foundCount}/{totalHearts}
        </span>
      </motion.button>

      {/* Main Hunt Info Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="w-full max-w-lg glassmorphism p-6 md:p-8 rounded-3xl relative border border-white/10 shadow-glow-purple"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer p-1.5 rounded-full hover:bg-white/5 transition-all"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="text-center mb-6">
                <Heart size={32} className="text-cosmic-pink fill-cosmic-pink mx-auto animate-pulse mb-2" />
                <h3 className="font-serif text-2xl text-white font-light">Hidden Hearts Hunt</h3>
                <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
                  Seven glowing hearts are hidden across this universe. Can you find them all to unlock the cosmic secret?
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                  <span>Hearts Collected</span>
                  <span className="font-mono">{foundCount} / {totalHearts}</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(foundCount / totalHearts) * 100}%` }}
                    className="h-full bg-gradient-to-r from-cosmic-pink to-cosmic-violet rounded-full"
                  />
                </div>
              </div>

              {/* Hints List */}
              <div className="space-y-3 max-h-[240px] overflow-y-auto pr-2 no-scrollbar">
                {hints.map((h) => {
                  const isFound = foundHearts.includes(h.id);
                  return (
                    <div
                      key={h.id}
                      className={`p-3 rounded-xl border transition-all duration-300 flex items-center justify-between gap-3 ${
                        isFound
                          ? 'bg-cosmic-pink/10 border-cosmic-pink/30 text-white'
                          : 'bg-white/5 border-white/5 text-gray-500'
                      }`}
                    >
                      <div>
                        <h4 className={`text-xs font-semibold uppercase tracking-wider ${isFound ? 'text-cosmic-pink' : 'text-gray-400'}`}>
                          {h.name}
                        </h4>
                        <p className={`text-[10px] mt-0.5 leading-relaxed italic ${isFound ? 'text-gray-300' : 'text-gray-600'}`}>
                          {isFound ? 'Collected!' : h.hint}
                        </p>
                      </div>
                      <Heart
                        size={14}
                        className={isFound ? 'text-cosmic-pink fill-cosmic-pink' : 'text-gray-700 fill-transparent'}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Unlock Action */}
              {isGameCompleted && (
                <div className="mt-6 pt-4 border-t border-white/5 flex justify-center">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setShowSecret(true);
                    }}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-cosmic-pink to-cosmic-gold text-white font-semibold text-xs tracking-widest uppercase cursor-pointer hover:shadow-glow-gold hover:scale-105 transition-all duration-300"
                  >
                    <Sparkles size={14} className="animate-spin" />
                    Unlock Cosmic Secret
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret Content Modal */}
      <AnimatePresence>
        {(showSecret || showUnlockModal) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="w-full max-w-xl bg-gradient-to-b from-[#1c0a35] to-[#030008] p-8 md:p-12 rounded-3xl border-2 border-cosmic-gold/30 relative shadow-2xl text-center"
            >
              <button
                onClick={() => {
                  setShowSecret(false);
                  closeUnlockModal();
                }}
                className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer p-1.5 rounded-full hover:bg-white/5 transition-all"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col items-center">
                <Sparkles size={36} className="text-cosmic-gold animate-bounce mb-4" />
                <h3 className="font-serif text-3xl text-white font-light mb-2 text-glow-gold">The Cosmic Secret</h3>
                <p className="text-[10px] uppercase tracking-widest text-cosmic-pink mb-8 font-semibold">
                  You found all 7 hearts!
                </p>

                <div className="font-dancing text-2xl md:text-3xl text-cosmic-gold/90 leading-relaxed py-6 border-t border-b border-white/5 w-full italic select-text">
                  "In every life, in every universe, and in every timeline... <br />
                  my soul will always seek and find yours. <br />
                  You are my destiny."
                </div>

                <div className="text-xs text-gray-500 mt-8 font-light">
                  Our love is written in the stars.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
