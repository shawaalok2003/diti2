'use block';
'use client';

import dynamic from 'next/dynamic';

const GalaxyOfLoveImpl = dynamic(() => import('./GalaxyOfLoveImpl'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-[#0c051a] flex flex-col items-center justify-center relative">
      <div className="text-center">
        <h2 className="font-serif text-3xl text-white font-light tracking-wide text-glow-gold animate-pulse">
          Loading Galaxy of Love...
        </h2>
        <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500 mt-2">
          Aligning orbital paths
        </p>
      </div>
    </div>
  ),
});


export default function GalaxyOfLove() {
  return <GalaxyOfLoveImpl />;
}
