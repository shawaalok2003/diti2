'use block';
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '@/context/GameContext';
import { finalLetter } from '@/data/letters';
import { Heart, Gift, X } from 'lucide-react';
import Image from 'next/image';

// Canvas Firework Class
class FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;

  constructor(x: number, y: number, color: string) {
    this.x = x;
    this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.color = color;
    this.alpha = 1;
    this.decay = Math.random() * 0.015 + 0.01;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.04; // gravity
    this.alpha -= this.decay;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 6;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.restore();
  }
}

class FireworkRocket {
  x: number;
  y: number;
  targetY: number;
  speed: number;
  color: string;
  particles: FireworkParticle[];
  exploded: boolean;

  constructor(width: number, height: number) {
    this.x = Math.random() * (width - 100) + 50;
    this.y = height;
    this.targetY = Math.random() * (height * 0.5);
    this.speed = Math.random() * 3 + 4;
    const colors = ['#ff2a85', '#8a2be2', '#ffd700', '#00d2ff', '#ff0055'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.particles = [];
    this.exploded = false;
  }

  update() {
    if (!this.exploded) {
      this.y -= this.speed;
      if (this.y <= this.targetY) {
        this.explode();
      }
    } else {
      this.particles.forEach((p) => p.update());
      this.particles = this.particles.filter((p) => p.alpha > 0);
    }
  }

  explode() {
    this.exploded = true;
    for (let i = 0; i < 60; i++) {
      this.particles.push(new FireworkParticle(this.x, this.y, this.color));
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (!this.exploded) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.restore();
    } else {
      this.particles.forEach((p) => p.draw(ctx));
    }
  }
}

const montageImages = [
  '/diti/IMG_20250203_165959.jpg',
  '/diti/IMG_20241011_205346.jpg',
  '/diti/IMG_20230814_200105.jpg',
  '/diti/IMG_20250203_151511.jpg'
];

export default function GrandFinale() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [montageIndex, setMontageIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { findHeart, foundHearts } = useGame();
  const heartId = 'heart-finale';
  const isHeartFound = foundHearts.includes(heartId);

  useEffect(() => {
    if (!isOpen) return;

    // Trigger initial confetti
    confetti({
      particleCount: 180,
      spread: 90,
      origin: { y: 0.6 }
    });

    // Auto confetti interval
    const confettiTimer = setInterval(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff2a85', '#8a2be2', '#ffd700']
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff2a85', '#8a2be2', '#ffd700']
      });
    }, 2500);

    // Setup fireworks canvas
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rockets: FireworkRocket[] = [];
    let animationId: number;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    const render = () => {
      ctx.fillStyle = 'rgba(3, 0, 8, 0.2)'; // trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Randomly spawn rockets
      if (Math.random() < 0.04 && rockets.length < 5) {
        rockets.push(new FireworkRocket(canvas.width, canvas.height));
      }

      rockets.forEach((r) => {
        r.update();
        r.draw(ctx);
      });

      rockets = rockets.filter((r) => !r.exploded || r.particles.length > 0);

      animationId = requestAnimationFrame(render);
    };

    render();

    // Montage slideshow interval
    const montageTimer = setInterval(() => {
      setMontageIndex((prev) => (prev + 1) % montageImages.length);
    }, 3500);

    return () => {
      clearInterval(confettiTimer);
      clearInterval(montageTimer);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [isOpen]);

  const handleOpenGift = () => {
    setIsOpen(true);
    setTimeout(() => {
      setShowLetter(true);
    }, 1500);
  };

  return (
    <section className="relative w-full min-h-screen select-none bg-gradient-to-b from-[#0c051a] to-[#030008] flex flex-col justify-center items-center overflow-hidden py-20 px-6">
      {/* Fireworks background */}
      {isOpen && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />
      )}

      {/* Background glow */}
      <div className="absolute w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(255,42,133,0.1),transparent_70%)] pointer-events-none filter blur-3xl animate-pulse-slow z-0" />

      {/* Main Content */}
      <div className="z-10 text-center max-w-xl w-full flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="unopened"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center"
            >
              <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide text-glow-pink mb-4">
                A Gift For You
              </h2>
              <p className="text-sm text-gray-400 max-w-sm leading-relaxed mb-12 font-light">
                The journey has led you here. Click the gift box to open the heart of this universe.
              </p>

              {/* Gift Box Container */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, -1, 1, -1, 1, 0]
                }}
                transition={{ 
                  y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 1.5, repeat: Infinity, repeatDelay: 1 }
                }}
                onClick={handleOpenGift}
                className="relative cursor-pointer group"
              >
                {/* Glowing aura */}
                <div className="absolute inset-0 bg-cosmic-pink rounded-full filter blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-75" />
                
                <div className="relative w-36 h-36 bg-gradient-to-br from-cosmic-pink to-cosmic-violet rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl group-hover:border-cosmic-pink/50 transition-all duration-300">
                  <Gift size={64} className="text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-300" />
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center w-full"
            >
              {/* Photo Montage */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative w-full max-w-md h-64 rounded-2xl overflow-hidden border border-white/10 shadow-2xl mb-8"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={montageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={montageImages[montageIndex]}
                      alt="Our Journey"
                      fill
                      sizes="400px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-glow-gold text-cosmic-gold font-semibold">Our Eternal Symphony</span>
                </div>
              </motion.div>

              {/* Show Letter Trigger */}
              {!showLetter && (
                <button
                  onClick={() => setShowLetter(true)}
                  className="px-8 py-3 rounded-full border border-cosmic-pink/40 bg-gradient-to-r from-cosmic-pink/10 to-cosmic-violet/10 text-white font-medium tracking-widest text-xs uppercase cursor-pointer relative overflow-hidden group shadow-lg shadow-glow-pink hover:border-cosmic-pink transition-all duration-300"
                >
                  <span className="relative">Read The Final Letter</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Final Love Letter Modal */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 100 }}
              className="w-full max-w-2xl bg-gradient-to-b from-[#180d2d] to-[#0c051a] rounded-3xl border border-cosmic-gold/20 relative shadow-2xl flex flex-col max-h-[90vh] md:max-h-[85vh] overflow-hidden text-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowLetter(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer p-1.5 rounded-full hover:bg-white/5 transition-all z-20"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="pt-8 px-8 md:px-12 pb-4 border-b border-white/5 flex flex-col items-center flex-shrink-0">
                <Heart size={28} className="text-cosmic-pink fill-cosmic-pink animate-pulse mb-2" />
                <span className="text-[10px] uppercase tracking-widest text-cosmic-gold font-semibold">{finalLetter.subtitle}</span>
                <h3 className="font-serif text-2xl md:text-3xl text-white font-light mt-1 text-glow-gold">{finalLetter.title}</h3>
              </div>

              {/* Scrollable Letter Body */}
              <div className="font-dancing text-xl md:text-2xl text-cosmic-pink/95 leading-relaxed whitespace-pre-line px-8 md:px-12 py-6 overflow-y-auto flex-grow select-text no-scrollbar">
                {finalLetter.content}

                {/* Hidden Heart Hunt - Hidden as a Golden Seal at the bottom of the Final Letter */}
                <div className="mt-8 flex flex-col items-center gap-2 pt-6 border-t border-white/5">
                  <button
                    onClick={() => findHeart(heartId)}
                    className={`p-3 rounded-full border cursor-pointer transition-all duration-500 ${
                      isHeartFound
                        ? 'bg-cosmic-gold border-cosmic-gold text-black scale-110 shadow-glow-gold'
                        : 'bg-white/5 border-white/10 text-cosmic-gold/30 hover:text-cosmic-gold hover:scale-110 hover:border-cosmic-gold/50'
                    }`}
                    title={isHeartFound ? "Heart found!" : "Break the golden seal"}
                  >
                    <Heart size={18} className={isHeartFound ? "fill-black" : "fill-transparent"} />
                  </button>
                  <span className="text-[9px] uppercase tracking-widest text-cosmic-gold/50 font-medium font-sans">
                    {isHeartFound ? "Cosmic Heart Unlocked" : "Unlock the Golden Seal"}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
