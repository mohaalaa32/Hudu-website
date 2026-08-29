'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function LandingOverlay({ onEnter }) {
  const containerRef = useRef(null);
  const flourishRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          duration: prefersReducedMotion ? 0.01 : 1,
          ease: 'power3.out',
        },
      });

      tl.fromTo(
        flourishRef.current,
        { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
        { opacity: 1, y: 0 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
          { opacity: 1, y: 0 },
          '-=0.6'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
          { opacity: 1, y: 0 },
          '-=0.7'
        )
        .fromTo(
          buttonRef.current,
          { opacity: 0, scale: prefersReducedMotion ? 1 : 0.9 },
          { opacity: 1, scale: 1 },
          '-=0.5'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    // Play must fire synchronously inside this click handler or the
    // browser's autoplay policy will silently block it.
    onEnter();

    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.03,
      duration: 1.1,
      ease: 'power2.inOut',
      onComplete: () => setHidden(true),
    });
  };

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-night-deep px-6 text-center"
    >
      <div className="bg-radial-veil pointer-events-none absolute inset-0" />

      <p
        ref={flourishRef}
        dir="rtl"
        className="font-arabic text-2xl text-gold-soft/90 sm:text-3xl"
      >
        أحبك يا هدى
      </p>

      <h1
        ref={titleRef}
        className="font-display mt-4 text-4xl italic text-ivory sm:text-6xl"
      >
        For Huda
      </h1>

      <p
        ref={subtitleRef}
        className="mt-4 max-w-sm text-sm tracking-wide text-lavender sm:text-base"
      >
        A hundred languages. One name. Turn your sound on.
      </p>

      <button
        ref={buttonRef}
        type="button"
        onClick={handleEnter}
        className="group relative mt-10 flex h-24 w-24 items-center justify-center rounded-full border border-gold/60 text-sm uppercase tracking-[0.2em] text-gold-soft transition hover:border-gold sm:h-28 sm:w-28"
      >
        <span className="absolute inset-0 rounded-full border border-gold/20 opacity-0 transition group-hover:scale-110 group-hover:opacity-100" />
        Enter
      </button>
    </div>
  );
}
