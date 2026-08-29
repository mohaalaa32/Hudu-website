'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import LandingOverlay from '@/components/LandingOverlay';
import AudioPlayer from '@/components/AudioPlayer';
import LanguageCycler from '@/components/LanguageCycler';
import Gallery from '@/components/Gallery';
import ClosingNote from '@/components/ClosingNote';

// Three.js touches the DOM/WebGL directly, so it must never run during SSR —
// loading it dynamically with ssr:false avoids hydration mismatches and
// keeps the module out of the initial server-rendered bundle.
const ThreeBackground = dynamic(() => import('@/components/ThreeBackground'), {
  ssr: false,
});

export default function Home() {
  const [entered, setEntered] = useState(false);
  const audioPlayerRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  const handleEnter = () => {
    audioPlayerRef.current?.play();
    setEntered(true);
  };

  return (
    <>
      <ThreeBackground />

      <LandingOverlay onEnter={handleEnter} />
      <AudioPlayer ref={audioPlayerRef} visible={entered} />

      {entered && (
        <main>
          <LanguageCycler />
          <Gallery />
          <ClosingNote />
        </main>
      )}
    </>
  );
}
