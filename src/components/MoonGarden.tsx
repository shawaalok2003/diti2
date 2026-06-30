'use block';
'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/context/GameContext';
import { Heart } from 'lucide-react';

class Firefly {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  angle: number;
  spin: number;
  opacity: number;
  maxOpacity: number;
  fadeSpeed: number;
  fadeDirection: number;

  constructor(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.02;
    this.opacity = Math.random();
    this.maxOpacity = Math.random() * 0.6 + 0.2;
    this.fadeSpeed = Math.random() * 0.01 + 0.005;
    this.fadeDirection = Math.random() > 0.5 ? 1 : -1;
  }

  update(width: number, height: number) {
    this.angle += this.spin;
    this.x += this.speedX + Math.sin(this.angle) * 0.2;
    this.y += this.speedY + Math.cos(this.angle) * 0.2;

    // Fade in and out
    this.opacity += this.fadeSpeed * this.fadeDirection;
    if (this.opacity >= this.maxOpacity) {
      this.opacity = this.maxOpacity;
      this.fadeDirection = -1;
    } else if (this.opacity <= 0) {
      this.opacity = 0;
      this.fadeDirection = 1;
      // Relocate when fully faded out
      this.x = Math.random() * width;
      this.y = Math.random() * height;
    }

    // Boundary check
    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180, 255, 100, ${this.opacity})`;
    // Firefly glow
    ctx.shadowBlur = this.size * 5;
    ctx.shadowColor = 'rgba(180, 255, 100, 0.8)';
    ctx.fill();
    ctx.restore();
  }
}

class Blossom {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;

  constructor(width: number, height: number, isInitial = false) {
    this.x = Math.random() * width;
    this.y = isInitial ? Math.random() * height : -10;
    this.size = Math.random() * 6 + 4;
    this.speedY = Math.random() * 1 + 0.5;
    this.speedX = Math.random() * 0.5 - 0.2;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    this.opacity = Math.random() * 0.5 + 0.3;
  }

  update(width: number, height: number) {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.y / 30) * 0.2;
    this.rotation += this.rotationSpeed;

    // Reset if out of bounds
    if (this.y > height + 10 || this.x < -10 || this.x > width + 10) {
      this.y = -10;
      this.x = Math.random() * width;
      this.opacity = Math.random() * 0.5 + 0.3;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.beginPath();
    // Draw a simple cherry blossom petal shape (oval with a notch)
    ctx.ellipse(0, 0, this.size, this.size / 1.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 182, 193, ${this.opacity})`;
    ctx.shadowBlur = 2;
    ctx.shadowColor = 'rgba(255, 182, 193, 0.3)';
    ctx.fill();
    ctx.restore();
  }
}

class Lantern {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swaySpeed: number;
  swayWidth: number;
  seed: number;
  opacity: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 12 + 10;
    this.speedY = -(Math.random() * 0.6 + 0.4);
    this.swaySpeed = Math.random() * 0.02 + 0.01;
    this.swayWidth = Math.random() * 15 + 10;
    this.seed = Math.random() * 100;
    this.opacity = 1;
  }

  update() {
    this.y += this.speedY;
    // Sway back and forth
    this.x += Math.sin(this.y * this.swaySpeed + this.seed) * 0.15;

    // Fade out as it rises
    if (this.y < 250) {
      this.opacity -= 0.003;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.opacity <= 0) return;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.beginPath();
    
    // Draw a traditional paper lantern shape (capsule)
    ctx.roundRect(-this.size / 2, -this.size, this.size, this.size * 1.4, 4);
    
    // Warm glowing gradient
    const gradient = ctx.createLinearGradient(0, -this.size, 0, this.size * 0.4);
    gradient.addColorStop(0, `rgba(255, 230, 150, ${this.opacity})`);
    gradient.addColorStop(0.5, `rgba(255, 120, 50, ${this.opacity * 0.9})`);
    gradient.addColorStop(1, `rgba(200, 40, 20, ${this.opacity * 0.7})`);
    
    ctx.fillStyle = gradient;
    ctx.shadowBlur = this.size;
    ctx.shadowColor = `rgba(255, 120, 50, ${this.opacity * 0.8})`;
    ctx.fill();

    // Draw little lantern cap and tassel
    ctx.beginPath();
    ctx.rect(-this.size / 3, -this.size - 2, (this.size * 2) / 3, 2);
    ctx.fillStyle = `rgba(50, 20, 10, ${this.opacity})`;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, this.size * 0.4);
    ctx.lineTo(0, this.size * 0.7);
    ctx.strokeStyle = `rgba(200, 40, 20, ${this.opacity})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }
}

export default function MoonGarden() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [lanterns, setLanterns] = useState<Lantern[]>([]);
  const { findHeart, foundHearts } = useGame();
  const heartId = 'heart-moon';
  const isHeartFound = foundHearts.includes(heartId);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let fireflies: Firefly[] = [];
    let blossoms: Blossom[] = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Re-init particles based on screen size
      const numFireflies = Math.min(60, Math.floor(window.innerWidth / 25));
      const numBlossoms = Math.min(50, Math.floor(window.innerWidth / 30));

      fireflies = Array.from({ length: numFireflies }, () => new Firefly(canvas.width, canvas.height));
      blossoms = Array.from({ length: numBlossoms }, () => new Blossom(canvas.width, canvas.height, true));
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw fireflies
      fireflies.forEach((f) => {
        f.update(canvas.width, canvas.height);
        f.draw(ctx);
      });

      // Update and draw blossoms
      blossoms.forEach((b) => {
        b.update(canvas.width, canvas.height);
        b.draw(ctx);
      });

      // Update and draw lanterns
      setLanterns((prevLanterns) => {
        const updated = prevLanterns.map((l) => {
          l.update();
          return l;
        }).filter((l) => l.opacity > 0 && l.y > -50);
        
        updated.forEach((l) => l.draw(ctx));
        return updated;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Spawn a new lantern at click position
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const newLantern = new Lantern(clickX, clickY);
    setLanterns((prev) => [...prev, newLantern]);
  };

  return (
    <div 
      ref={containerRef}
      onClick={handleCanvasClick}
      className="relative w-full h-screen min-h-screen bg-gradient-to-b from-[#030008] via-[#080214] to-[#0c051a] select-none overflow-hidden cursor-pointer flex flex-col justify-between py-16"
    >
      {/* Background Moon */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-[#ffeeb8] via-[#fffdf0] to-[#ffffff] shadow-[0_0_80px_rgba(255,253,240,0.4),inset_-15px_-15px_30px_rgba(0,0,0,0.15)] pointer-events-none z-0">
        {/* Soft crater details */}
        <div className="absolute top-8 left-12 w-6 h-6 rounded-full bg-black/5 blur-[1px]" />
        <div className="absolute top-16 left-20 w-8 h-8 rounded-full bg-black/5 blur-[2px]" />
        <div className="absolute top-24 left-10 w-10 h-10 rounded-full bg-black/5 blur-[2px]" />
      </div>

      {/* Hidden Heart Hunt - Floating right next to the Moon */}
      <div className="absolute top-[20%] left-[calc(50%+90px)] md:left-[calc(50%+120px)] z-10">
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevents spawning a lantern on top
            findHeart(heartId);
          }}
          className={`p-2 rounded-full cursor-pointer transition-all duration-700 ${
            isHeartFound
              ? 'text-cosmic-pink scale-110 shadow-glow-pink'
              : 'text-white/10 hover:text-cosmic-pink/60 hover:scale-110'
          }`}
          title={isHeartFound ? "Heart found!" : "Make a wish"}
        >
          <Heart size={16} className={isHeartFound ? "fill-cosmic-pink" : "fill-transparent"} />
        </button>
      </div>

      {/* Title */}
      <div className="text-center z-10 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide text-glow-pink"
        >
          The Moon Garden
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mt-2 font-light"
        >
          Click anywhere to release a lantern into the night
        </motion.p>
      </div>

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      {/* Subtle bottom silhouettes (ferns/leaves) */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black to-transparent opacity-80 pointer-events-none z-20" />
    </div>
  );
}
