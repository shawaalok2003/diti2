'use client';

import dynamic from 'next/dynamic';

const StarfieldBgImpl = dynamic(() => import('./StarfieldBgImpl'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 w-full h-full -z-10 bg-[#030008] overflow-hidden" />
  ),
});

export default function StarfieldBg() {
  return <StarfieldBgImpl />;
}
