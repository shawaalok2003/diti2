'use block';
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { letters, Letter } from '@/data/letters';
import { useGame } from '@/context/GameContext';
import { Heart, Mail, X } from 'lucide-react';

interface EnvelopeProps {
  letter: Letter;
  onClick: () => void;
}

const Envelope = ({ letter, onClick }: EnvelopeProps) => {
  // Select color based on category
  const getThemeColor = () => {
    switch (letter.category) {
      case 'past': return 'from-[#ecdcb9] to-[#dfcca0] border-[#cfbc90] text-[#5c4a24]'; // Vintage cream
      case 'present': return 'from-[#ff2a85]/30 to-[#8a2be2]/30 border-cosmic-pink/30 text-white'; // Cosmic purple/pink
      case 'future': return 'from-[#ffd700]/20 to-[#f39c12]/20 border-cosmic-gold/30 text-cosmic-gold'; // Stardust gold
    }
  };

  return (
    <motion.div
      whileHover={{ y: -12, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      onClick={onClick}
      className={`w-full max-w-[280px] h-[180px] rounded-xl border p-6 flex flex-col justify-between cursor-pointer relative overflow-hidden bg-gradient-to-br ${getThemeColor()} shadow-lg group`}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Stamp/Seal effect */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/10 border border-white/5 flex items-center justify-center">
        <Mail size={16} className="opacity-60 group-hover:scale-110 transition-transform duration-300" />
      </div>

      <div>
        <div className="text-[10px] tracking-widest uppercase font-semibold opacity-60">
          {letter.date}
        </div>
        <h4 className="font-serif text-lg font-light mt-1 group-hover:text-glow transition-all">
          {letter.title}
        </h4>
      </div>

      <p className="text-xs opacity-50 line-clamp-2 italic font-light">
        "{letter.previewText}"
      </p>

      {/* Flap lines to resemble an envelope */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10" />
    </motion.div>
  );
};

export default function LettersSection() {
  const [activeLetter, setActiveLetter] = useState<Letter | null>(null);
  const { findHeart, foundHearts } = useGame();
  const heartId = 'heart-letters';
  const isHeartFound = foundHearts.includes(heartId);

  return (
    <section className="relative w-full min-h-screen select-none bg-gradient-to-b from-[#0c051a] to-[#030008] py-20 px-6 flex flex-col justify-center items-center overflow-hidden">
      {/* Title */}
      <div className="text-center z-10 mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide text-glow-pink"
        >
          Letters Through Time
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mt-2 font-light"
        >
          Envelopes holding words meant for different eras
        </motion.p>
      </div>

      {/* Envelopes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl justify-items-center z-10">
        {letters.map((letter) => (
          <Envelope
            key={letter.id}
            letter={letter}
            onClick={() => setActiveLetter(letter)}
          />
        ))}
      </div>

      {/* Letter Modal (Parchment Overlay) */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50, rotate: -2 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, y: 50, rotate: 2 }}
              transition={{ type: 'spring', damping: 22, stiffness: 100 }}
              className="w-full max-w-2xl parchment-bg rounded-2xl relative shadow-2xl flex flex-col max-h-[90vh] md:max-h-[85vh] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLetter(null)}
                className="absolute top-4 right-4 text-amber-900/60 hover:text-amber-950 cursor-pointer p-1.5 rounded-full hover:bg-amber-950/5 transition-all z-20"
              >
                <X size={22} />
              </button>

              {/* Header */}
              <div className="text-center pt-8 px-8 md:px-12 pb-4 border-b border-amber-950/10 flex-shrink-0">
                <span className="text-[10px] uppercase tracking-widest text-amber-900/60 font-semibold">{activeLetter.date}</span>
                <h3 className="font-serif text-2xl text-amber-950 font-light mt-1">{activeLetter.title}</h3>
              </div>

              {/* Scrollable Letter Body */}
              <div className="font-dancing text-xl md:text-2xl text-amber-900 leading-relaxed whitespace-pre-line px-8 md:px-12 py-6 overflow-y-auto flex-grow select-text no-scrollbar">
                {activeLetter.fullText}

                {/* Secret Heart Hunt - Hidden at the bottom of the Future Letter */}
                {activeLetter.id === 'future' && (
                  <div className="mt-8 flex flex-col items-center gap-2 pt-6 border-t border-amber-950/10">
                    <button
                      onClick={() => findHeart(heartId)}
                      className={`p-2.5 rounded-full cursor-pointer transition-all duration-500 ${
                        isHeartFound
                          ? 'text-cosmic-pink scale-110'
                          : 'text-amber-950/20 hover:text-cosmic-pink hover:scale-110'
                      }`}
                      title={isHeartFound ? "Heart found!" : "Reveal seal"}
                    >
                      <Heart size={20} className={isHeartFound ? "fill-cosmic-pink" : "fill-transparent"} />
                    </button>
                    <span className="text-[9px] uppercase tracking-wider text-amber-950/40 font-sans">
                      {isHeartFound ? "Cosmic Heart Unlocked" : "Tap the secret seal"}
                    </span>
                  </div>
                )}
              </div>

              {/* Footer */}
              {activeLetter.id !== 'future' && (
                <div className="py-4 border-t border-amber-950/10 text-center text-xs text-amber-900/50 font-light flex-shrink-0">
                  With all my love, forever.
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
