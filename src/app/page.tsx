'use block';
'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import StarfieldBg from '@/components/StarfieldBg';
import MusicPlayer from '@/components/MusicPlayer';
import HeartHunt from '@/components/HeartHunt';
import HeroSection from '@/components/HeroSection';
import MemoryTunnel from '@/components/MemoryTunnel';
import GalaxyOfLove from '@/components/GalaxyOfLove';
import MuseumOfUs from '@/components/MuseumOfUs';
import LettersSection from '@/components/LettersSection';
import MoonGarden from '@/components/MoonGarden';
import GrandFinale from '@/components/GrandFinale';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const startJourney = () => {
    // Scroll down past the hero section
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#030008]">
      {/* Preloader */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Cinematic Experience */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative w-full z-10"
        >
          {/* Persistent Background */}
          <StarfieldBg />

          {/* Persistent Floating Controls */}
          <MusicPlayer />
          <HeartHunt />

          {/* Cinematic Sections */}
          <HeroSection onStartJourney={startJourney} />
          
          <div className="relative z-10 w-full">
            <MemoryTunnel />
            <GalaxyOfLove />
            <MuseumOfUs />
            <LettersSection />
            <MoonGarden />
            <GrandFinale />
          </div>

          {/* Subtle footer */}
          <footer className="w-full py-8 text-center text-[10px] uppercase tracking-[0.3em] text-gray-600 bg-black/40 border-t border-white/5 relative z-20">
            © {new Date().getFullYear()} • Written in the Stars for You
          </footer>
        </motion.div>
      )}
    </main>
  );
}
