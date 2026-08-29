# For Huda 🕯️

A private, single-page love letter to Huda — her name in 100 languages,
each one sitting beside its Arabic translation, over a soft three.js field
of drifting gold light, with a gallery of her photos and a personal note at
the end.

Built with Next.js 16 (App Router), GSAP, three.js, and Tailwind CSS.

---

## Two things you need to add yourself

I built the whole site, but two pieces are legally/technically not mine to
fill in for you:

### 1. The music

I can't bundle Billie Eilish's "i love you" — it's a commercial recording,
and shipping it inside a public GitHub repo or a public Vercel deployment
would be copyright infringement (distribution + public performance), not
something either of us can wave away because the site is romantic and
non-commercial. The audio player is fully built and ready — it just needs a
real file.

**What to do:**
- Add your own **legally-owned** copy of the track (bought from iTunes/a
  store, or a copy you already have the rights to) as
  `public/audio/song.mp3`. That's it — the player picks it up automatically.
- If you'd rather not deal with licensing at all, swap in a royalty-free
  romantic instrumental instead (Pixabay Music and Uppbeat both have free,
  no-copyright-strike options) — same file name, same folder.
- **Keep the site private either way.** I already set `robots: noindex` in
  `app/layout.jsx` so search engines won't index it, and I'd suggest not
  sharing the Vercel link publicly if it's carrying a copyrighted track —
  send it directly to the people you want to see it, or set a Vercel
  password (Project Settings → Deployment Protection, needs a paid plan) if
  you want a extra lock on it.

### 2. Huda's photos

I can't pull images out of an Instagram post — Instagram doesn't allow
scraping its media, and I don't have a way to access a private/authenticated
post even if it did. So instead of guessing, I built the gallery to read
from a clean JSON file, exactly like you asked as a fallback:

1. Save the photos you want (from your phone, from Instagram's own "save"
   button, wherever you have the rights to them) into
   `public/images/gallery/`.
2. List each one in `data/gallery.json`:
   ```json
   [
     { "src": "/images/gallery/photo-1.jpg", "alt": "Huda smiling", "caption": "" }
   ]
   ```
3. Save — the gallery re-renders from this file automatically, no component
   code to touch. Full instructions are also in
   `public/images/gallery/README.md`.

Until you add photos, the gallery shows a clean "waiting for its first
photo" placeholder instead of broken image icons.

---

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. You'll see the landing overlay — click "Enter"
to unlock the music and reveal the site (this click-to-start step is
required by every modern browser's autoplay policy, there's no way around
it, so I made the button itself feel like part of the gift).

## Deploy to Vercel (1-click)

1. Push this project to a **private** GitHub repository (keep it private,
   especially once the song file is in there).
2. Go to https://vercel.com/new, import that repo, and click **Deploy** —
   zero configuration needed, Vercel auto-detects Next.js.
3. Done. Every future push to `main` redeploys automatically.

Or from the CLI:
```bash
npm i -g vercel
vercel
```

---

## What's inside

```
app/
  layout.jsx        Root layout — loads the four fonts, sets metadata
  page.jsx           Assembles the overlay, audio, 3D background, and sections
  globals.css        Tailwind layers + reduced-motion & focus-visible rules
components/
  LandingOverlay.jsx GSAP intro + the "Enter" button that unlocks audio
  AudioPlayer.jsx     Hidden <audio> + minimal play/mute control, leak-safe cleanup
  ThreeBackground.jsx Vanilla three.js particle field (dynamically imported, ssr:false)
  LanguageCycler.jsx  The 100-language crossfade, GSAP-driven
  Gallery.jsx         Responsive masonry gallery with scroll reveal
  ClosingNote.jsx      Editable personal note section
data/
  languages.json      All 100 language entries ({ language, native, phrase })
  gallery.json         Your photo list (starts empty — see above)
```

### Design notes

- Palette is a deep indigo night (`#0B0815`/`#120E1E`) with antique gold
  (`#C9A24B`) and dusty rose accents — a desert-night feel rather than a
  generic template look, since a lot of this is a love letter written in
  Arabic first.
- Type: **Cormorant Garamond** (display, Latin), **Aref Ruqaa** (the big
  Arabic line — a calligraphic Naskh-style face), **Cairo** (Arabic UI
  text), **Jost** (small Latin labels).
- The Arabic line "أحبك يا هدى" stays on screen underneath every language
  rather than being redrawn 100 times — it's the one constant while
  everything else changes around it.
- `prefers-reduced-motion` is respected throughout (shorter/no transitions,
  static three.js field) and all interactive elements have a visible focus
  ring for keyboard use.

### On the language translations

The 100 phrases in `data/languages.json` are my best-effort translations of
"I love you, Huda" — solid for the ~60 major world languages, reasonable
but worth a native speaker's once-over for some of the less common ones
(a few regional/minority languages included for range). If you spot one
that's off, it's a one-line edit in that file.

### Performance & correctness

- `ThreeBackground` is loaded via `next/dynamic` with `ssr: false` — it
  touches `WebGLRenderer`/`document` directly, which don't exist during
  server rendering, so this avoids hydration mismatches and keeps three.js
  out of the initial server bundle.
- Its `useEffect` cleanup disposes every geometry/material/texture, cancels
  the animation frame, and removes the renderer's canvas — no leaked WebGL
  contexts on unmount or hot reload.
- `AudioPlayer` pauses the element and clears its `src` on unmount so the
  decoded audio buffer isn't held in memory after the component goes away.
- `npm run build` completes cleanly with static prerendering (verified
  while building this — the one step I couldn't verify end-to-end here was
  the Google Fonts fetch inside `next/font/google`, since this build
  sandbox only allows outbound requests to package registries, not
  `fonts.googleapis.com`. That's a sandbox restriction, not a code issue —
  it's the standard, officially-documented way Next.js self-hosts Google
  Fonts, and Vercel's build servers have normal internet access, so it
  resolves there without any changes needed).
