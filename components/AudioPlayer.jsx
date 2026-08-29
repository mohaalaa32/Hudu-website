'use client';

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

/**
 * Hidden <audio> element plus a minimal floating control.
 *
 * The actual play() call must happen synchronously inside the visitor's
 * click on the landing "Enter" button (see LandingOverlay + app/page.jsx) —
 * browsers block audio that starts any other way. That's why play() is
 * exposed imperatively via ref instead of being triggered from an effect.
 */
const AudioPlayer = forwardRef(function AudioPlayer({ visible }, ref) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useImperativeHandle(ref, () => ({
    play: () => {
      const audio = audioRef.current;
      if (!audio) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    },
  }));

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  // Cleanup on unmount: pause and detach the source so the element can be
  // garbage collected instead of holding a decoded-audio buffer in memory.
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (!audio) return;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    };
  }, []);

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={audioRef} loop preload="none">
        <source src="/audio/song.mp3" type="audio/mpeg" />
      </audio>

      <div
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 transition-opacity duration-700 ${
          visible ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-night/70 text-gold backdrop-blur transition hover:border-gold hover:text-gold-soft"
        >
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <rect x="2" y="1" width="3.5" height="12" rx="1" />
              <rect x="8.5" y="1" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M2.5 1.2c0-.9 1-1.4 1.7-.9l9 6.3c.6.4.6 1.3 0 1.7l-9 6.3c-.7.5-1.7 0-1.7-.9V1.2Z" />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-night/70 text-gold backdrop-blur transition hover:border-gold hover:text-gold-soft"
        >
          {isMuted ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              <line x1="16" y1="9" x2="22" y2="15" />
              <line x1="22" y1="9" x2="16" y2="15" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              <path d="M15.5 9a4 4 0 0 1 0 6" />
              <path d="M18 6.5a8 8 0 0 1 0 11" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
});

export default AudioPlayer;
