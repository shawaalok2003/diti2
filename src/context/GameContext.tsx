'use block';
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface GameContextType {
  foundHearts: string[];
  findHeart: (id: string) => void;
  foundCount: number;
  totalHearts: number;
  isGameCompleted: boolean;
  resetGame: () => void;
  showUnlockModal: boolean;
  closeUnlockModal: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [foundHearts, setFoundHearts] = useState<string[]>([]);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const totalHearts = 7;

  const playHeartSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Heartbeat chime sound (two sweet high-pitched notes)
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc1.type = 'sine';
      osc2.type = 'triangle';
      
      // Note 1: C6 (1046.50 Hz)
      osc1.frequency.setValueAtTime(1046.50, audioCtx.currentTime);
      // Note 2: E6 (1318.51 Hz) after 0.1s
      osc2.frequency.setValueAtTime(1318.51, audioCtx.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
      
      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc1.start();
      osc1.stop(audioCtx.currentTime + 0.3);
      
      osc2.start(audioCtx.currentTime + 0.1);
      osc2.stop(audioCtx.currentTime + 0.6);
    } catch (e) {
      console.warn("Web Audio API not supported or blocked: ", e);
    }
  };

  const playUnlockSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio
      notes.forEach((freq, index) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.15);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime + index * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + index * 0.15 + 0.4);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.start(audioCtx.currentTime + index * 0.15);
        osc.stop(audioCtx.currentTime + index * 0.15 + 0.4);
      });
    } catch (e) {
      console.warn("Web Audio API not supported or blocked: ", e);
    }
  };

  const findHeart = (id: string) => {
    if (foundHearts.includes(id)) return;
    
    const newFound = [...foundHearts, id];
    setFoundHearts(newFound);
    playHeartSound();

    if (newFound.length === totalHearts) {
      setTimeout(() => {
        playUnlockSound();
        setShowUnlockModal(true);
      }, 800);
    }
  };

  const resetGame = () => {
    setFoundHearts([]);
    setShowUnlockModal(false);
  };

  const closeUnlockModal = () => {
    setShowUnlockModal(false);
  };

  const isGameCompleted = foundHearts.length === totalHearts;

  return (
    <GameContext.Provider
      value={{
        foundHearts,
        findHeart,
        foundCount: foundHearts.length,
        totalHearts,
        isGameCompleted,
        resetGame,
        showUnlockModal,
        closeUnlockModal
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
