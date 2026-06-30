'use block';
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '@/context/AudioContext';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function MusicPlayer() {
  const { isPlaying, isMuted, volume, togglePlay, toggleMute, setVolume } = useAudio();
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  return (
    <div 
      className="fixed top-6 right-6 z-45 flex items-center gap-3"
      onMouseEnter={() => setShowVolumeSlider(true)}
      onMouseLeave={() => setShowVolumeSlider(false)}
    >
      <AnimatePresence>
        {showVolumeSlider && (
          <motion.div
            initial={{ opacity: 0, x: 20, width: 0 }}
            animate={{ opacity: 1, x: 0, width: 100 }}
            exit={{ opacity: 0, x: 20, width: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex items-center bg-[#0d0518]/80 border border-white/5 backdrop-blur-md rounded-full px-3 py-2 h-10 overflow-hidden"
          >
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cosmic-pink"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={togglePlay}
        className="h-10 w-10 flex items-center justify-center rounded-full bg-[#0d0518]/80 border border-white/5 backdrop-blur-md text-white cursor-pointer shadow-lg hover:border-cosmic-pink/50 hover:shadow-glow-pink transition-all duration-300 relative group"
        aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {isPlaying ? (
          <div className="flex items-end gap-[3px] h-3.5 w-4 justify-center">
            <span className="w-[3px] bg-cosmic-pink rounded-full origin-bottom animate-[visualizer-bar_0.8s_ease-in-out_infinite_alternate]" style={{ height: '60%' }} />
            <span className="w-[3px] bg-cosmic-pink rounded-full origin-bottom animate-[visualizer-bar_0.5s_ease-in-out_infinite_alternate_0.2s]" style={{ height: '100%' }} />
            <span className="w-[3px] bg-cosmic-pink rounded-full origin-bottom animate-[visualizer-bar_0.7s_ease-in-out_infinite_alternate_0.1s]" style={{ height: '40%' }} />
            <span className="w-[3px] bg-cosmic-pink rounded-full origin-bottom animate-[visualizer-bar_0.6s_ease-in-out_infinite_alternate_0.3s]" style={{ height: '80%' }} />
          </div>
        ) : (
          <Pause size={14} className="text-white fill-white" />
        )}
      </button>

      <button
        onClick={toggleMute}
        className="h-10 w-10 flex items-center justify-center rounded-full bg-[#0d0518]/80 border border-white/5 backdrop-blur-md text-white cursor-pointer shadow-lg hover:border-cosmic-violet/50 hover:shadow-glow-purple transition-all duration-300"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </div>
  );
}
