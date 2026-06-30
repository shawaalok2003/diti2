'use block';
'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/context/GameContext';
import { Heart, Plus, X } from 'lucide-react';
import Image from 'next/image';

interface GalleryItem {
  id: string;
  title: string;
  location: string;
  date: string;
  imgUrl: string;
  quote: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'frame-1',
    title: 'Autumn Together',
    location: 'City Garden',
    date: 'October 2023',
    imgUrl: '/diti/IMG_20250203_150622.jpg',
    quote: "A beautiful afternoon walking through the golden autumn leaves. Seeing your face light up in the crisp breeze made me realize how special you were becoming to me."
  },
  {
    id: 'frame-2',
    title: 'Lost in the City Lights',
    location: 'Downtown Lights',
    date: 'October 2024',
    imgUrl: '/diti/IMG_20231229_205447.jpg',
    quote: "The city lights were dazzling, but they couldn't compare to the sparkle in your eyes as we laughed and walked under the evening sky. A perfect, unforgettable night."
  },
  {
    id: 'frame-3',
    title: 'Holiday Sparkle',
    location: 'Winter Market',
    date: 'December 2024',
    imgUrl: '/diti/IMG_20250214_195056.jpg',
    quote: "Surrounded by festive lights and the warm cozy winter vibe. Your smile was the brightest light of all, keeping me warm through the cold December night."
  },
  {
    id: 'frame-4',
    title: 'Summer Sweetness',
    location: 'Weekend Getaway',
    date: 'June 2025',
    imgUrl: '/diti/IMG_20231019_211738.jpg',
    quote: "No schedules, no rush. Just the beautiful sun, cool breeze, and your hand in mine. These quiet, simple moments with you are my absolute favorite."
  }
];

export default function MuseumOfUs() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [bucketList, setBucketList] = useState<string[]>([
    "Witness the Aurora Borealis in Norway",
    "Adopt a golden retriever puppy",
    "Take a cooking class in Rome",
    "Build a cozy home library with a fireplace",
    "Stargaze from a glass dome igloo"
  ]);
  const [newWish, setNewWish] = useState('');
  const { findHeart, foundHearts } = useGame();
  const heartId = 'heart-museum';
  const isHeartFound = foundHearts.includes(heartId);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWish.trim()) return;
    setBucketList([...bucketList, newWish.trim()]);
    setNewWish('');
  };

  return (
    <section className="relative w-full min-h-screen select-none bg-gradient-to-b from-[#030008] to-[#0c051a] py-20 flex flex-col justify-between overflow-hidden">
      {/* Title */}
      <div className="text-center z-10 px-6 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide text-glow-violet"
        >
          Museum of Us
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mt-2 font-light"
        >
          Browse our framed memories & write our future
        </motion.p>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div 
        ref={scrollContainerRef}
        className="w-full flex overflow-x-auto gap-8 px-8 md:px-16 pb-12 pt-4 no-scrollbar cursor-grab active:cursor-grabbing snap-x snap-mandatory"
      >
        {/* Exhibition Room Introduction */}
        <div className="flex-shrink-0 w-[280px] md:w-[360px] flex flex-col justify-center snap-start">
          <div className="border-l-2 border-cosmic-pink/30 pl-6 py-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-cosmic-pink">Room I</span>
            <h3 className="font-serif text-2xl text-white font-light mt-2 mb-4">A Legacy of Moments</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              Every picture hung here represents a brushstroke in the masterpiece of our love. Walk through the gallery and feel the echoes of our favorite days.
            </p>
          </div>
        </div>

        {/* Gallery Frames */}
        {galleryItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            onClick={() => setActiveItem(item)}
            className="flex-shrink-0 w-[260px] md:w-[320px] bg-black/40 border border-white/5 p-4 rounded-xl cursor-pointer hover:border-cosmic-pink/40 hover:shadow-glow-purple transition-all duration-500 group snap-start"
          >
            {/* The Frame */}
            <div className="relative w-full h-[300px] bg-gray-900 rounded-lg overflow-hidden border-4 border-neutral-900 shadow-2xl">
              <Image
                src={item.imgUrl}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
            </div>

            {/* Caption */}
            <div className="mt-4">
              <span className="text-[10px] text-cosmic-gold tracking-widest uppercase font-semibold">{item.date}</span>
              <h4 className="font-serif text-base text-white font-light group-hover:text-cosmic-pink transition-colors mt-0.5">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                {item.location}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Future Wall / Bucket List Wall */}
        <div className="flex-shrink-0 w-[450px] md:w-[600px] bg-black/35 border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col justify-between snap-start relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(138,43,226,0.08),transparent_50%)] pointer-events-none" />

          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cosmic-gold">Room II</span>
            <h3 className="font-serif text-2xl text-white font-light mt-1 mb-6">Our Future Wall</h3>
            
            {/* Wish Sticky Notes Grid */}
            <div className="grid grid-cols-2 gap-3 max-h-[250px] overflow-y-auto pr-2 no-scrollbar">
              {bucketList.map((wish, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 12, delay: index * 0.05 }}
                  className="p-3 bg-[#110924]/60 border border-cosmic-violet/10 rounded-lg text-[11px] md:text-xs text-gray-300 italic leading-relaxed relative overflow-hidden"
                >
                  {/* Pin dot */}
                  <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-cosmic-gold rounded-full shadow-sm" />
                  <div className="pl-4">"{wish}"</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Add Wish Form */}
          <form onSubmit={handleAddWish} className="mt-6 flex gap-2 relative z-10">
            <input
              type="text"
              value={newWish}
              onChange={(e) => setNewWish(e.target.value)}
              placeholder="Add a dream to our wall..."
              maxLength={60}
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-cosmic-pink/50 placeholder-gray-600 transition-all"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-cosmic-pink to-cosmic-violet hover:shadow-glow-pink p-2 rounded-full text-white cursor-pointer transition-all duration-300"
            >
              <Plus size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="w-full max-w-4xl glassmorphism rounded-2xl overflow-hidden flex flex-col md:flex-row border border-white/10"
            >
              {/* Left Side: Image */}
              <div className="relative w-full md:w-3/5 h-64 md:h-[480px] bg-neutral-900">
                <Image
                  src={activeItem.imgUrl}
                  alt={activeItem.title}
                  fill
                  sizes="60vw"
                  className="object-cover"
                />
                
                {/* Hidden Heart Hunt - Hidden inside Frame 2 */}
                {activeItem.id === 'frame-2' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      findHeart(heartId);
                    }}
                    className={`absolute bottom-4 left-4 z-10 p-2.5 rounded-full backdrop-blur-md border cursor-pointer transition-all duration-500 ${
                      isHeartFound
                        ? 'bg-cosmic-pink border-cosmic-pink text-white scale-110 shadow-glow-pink'
                        : 'bg-black/50 border-white/10 text-cosmic-pink/30 hover:text-cosmic-pink hover:scale-110'
                    }`}
                  >
                    <Heart size={16} className={isHeartFound ? "fill-white" : "fill-transparent"} />
                  </button>
                )}
              </div>

              {/* Right Side: Quote and Description */}
              <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-between relative">
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer p-1 rounded-full hover:bg-white/5 transition-all"
                >
                  <X size={20} />
                </button>

                <div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-cosmic-gold">{activeItem.date}</span>
                  <h3 className="font-serif text-2xl text-white font-light mt-1 mb-2">{activeItem.title}</h3>
                  <p className="text-xs text-gray-400 flex items-center gap-1 mb-8">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    {activeItem.location}
                  </p>

                  <div className="font-serif italic text-sm md:text-base text-gray-300 leading-relaxed border-l-2 border-cosmic-pink/30 pl-4 py-2 select-text">
                    "{activeItem.quote}"
                  </div>
                </div>

                <div className="text-[10px] uppercase tracking-widest text-gray-600 mt-8">
                  Exhibit Room I • Frame Ref {activeItem.id}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
