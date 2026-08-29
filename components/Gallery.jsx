'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import photos from '@/data/gallery.json';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Gallery() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!photos.length) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      const items = gridRef.current
        ? gridRef.current.querySelectorAll('[data-gallery-item]')
        : [];

      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: prefersReducedMotion ? 0 : 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: prefersReducedMotion ? 0.2 : 0.9,
            ease: 'power3.out',
            delay: prefersReducedMotion ? 0 : (i % 3) * 0.08,
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-5xl px-6 py-28 sm:py-36"
    >
      <div className="mb-14 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.35em] text-lavender">
          Gallery
        </p>
        <h2 className="font-display mt-4 text-3xl italic text-ivory sm:text-5xl">
          Her, in every light
        </h2>
      </div>

      {photos.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gold/25 px-6 py-16 text-center">
          <p className="font-display text-xl italic text-lavender">
            Her gallery is waiting for its first photo.
          </p>
          <p className="mt-3 text-sm text-lavender/70">
            Add images to <code className="text-gold-soft">/public/images/gallery</code>{' '}
            and list them in <code className="text-gold-soft">/data/gallery.json</code>{' '}
            — see the README in that folder for the exact format.
          </p>
        </div>
      ) : (
        <div
          ref={gridRef}
          className="columns-1 gap-4 sm:columns-2 md:columns-3"
        >
          {photos.map((photo) => (
            <figure
              key={photo.src}
              data-gallery-item
              className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-gold/10 bg-night-plum/40 opacity-0"
            >
              {/* Local photos the user supplies — plain <img> keeps this
                  robust for arbitrary aspect ratios without pre-declared
                  width/height. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt || 'Huda'}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
              {photo.caption ? (
                <figcaption className="font-sans px-4 py-3 text-sm text-lavender">
                  {photo.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
