'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import languages from '@/data/languages.json';

const DISPLAY_SECONDS = 2.4;

const RTL_LANGUAGES = new Set([
  'Arabic',
  'Hebrew',
  'Persian',
  'Urdu',
  'Pashto',
  'Kurdish',
  'Yiddish',
]);

export default function LanguageCycler() {
  const [index, setIndex] = useState(0);
  const phraseRef = useRef(null);
  const counterRef = useRef(null);
  const delayedCallRef = useRef(null);

  const current = languages[index];
  const isRtl = RTL_LANGUAGES.has(current.language);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const yOffset = prefersReducedMotion ? 0 : 16;
    const duration = prefersReducedMotion ? 0.15 : 0.65;

    const targets = () => [phraseRef.current, counterRef.current];

    function cycle() {
      const tl = gsap.timeline({
        onComplete: () => {
          delayedCallRef.current = gsap.delayedCall(DISPLAY_SECONDS, cycle);
        },
      });

      tl.to(targets(), {
        opacity: 0,
        y: -yOffset,
        duration,
        ease: 'power2.in',
        stagger: 0.05,
      })
        .call(() => {
          setIndex((prev) => (prev + 1) % languages.length);
        })
        .set(targets(), { y: yOffset })
        .to(targets(), {
          opacity: 1,
          y: 0,
          duration,
          ease: 'power2.out',
          stagger: 0.05,
        });
    }

    // Gentle entrance for the very first phrase shown.
    gsap.fromTo(
      targets(),
      { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.05 }
    );

    delayedCallRef.current = gsap.delayedCall(DISPLAY_SECONDS, cycle);

    return () => {
      delayedCallRef.current?.kill();
      gsap.killTweensOf(targets());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <p
        ref={counterRef}
        className="font-sans text-xs uppercase tracking-[0.35em] text-lavender"
      >
        {String(index + 1).padStart(2, '0')} / {languages.length} ·{' '}
        {current.native}
      </p>

      <p
        ref={phraseRef}
        dir={isRtl ? 'rtl' : 'ltr'}
        className="font-display mt-6 max-w-4xl text-4xl italic text-ivory sm:text-6xl md:text-7xl"
      >
        {current.phrase}
      </p>

      <p
        dir="rtl"
        aria-hidden="true"
        className="font-arabic animate-flicker mt-8 text-2xl text-gold-soft sm:text-3xl"
      >
        أحبك يا هدى
      </p>

      <span className="sr-only" lang="ar" dir="rtl">
        أحبك يا هدى — I love you, Huda, said in every language on this page.
      </span>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-lavender/70">
        <svg
          width="18"
          height="28"
          viewBox="0 0 18 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
          className="animate-bounce"
        >
          <rect x="1" y="1" width="16" height="26" rx="8" />
          <line x1="9" y1="7" x2="9" y2="13" />
        </svg>
      </div>
    </section>
  );
}
