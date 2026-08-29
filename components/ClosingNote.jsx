export default function ClosingNote() {
  return (
    <section className="relative mx-auto max-w-2xl px-6 pb-32 pt-10 text-center">
      <p className="font-sans text-xs uppercase tracking-[0.35em] text-lavender">
        A note, just for you
      </p>

      {/*
        Personalize this paragraph — it's the one part of the site written
        in plain first-person voice. Everything else on the page is
        structural; this is yours to rewrite.
      */}
      <p className="font-display mt-6 text-2xl italic leading-relaxed text-ivory sm:text-3xl">
        Huda, I said it a hundred ways so you'd feel it every way —
        but it always comes back to the same three words, in the
        language that matters most.
      </p>

      <p dir="rtl" className="font-arabic mt-8 text-3xl text-gold-soft sm:text-4xl">
        أحبك يا هدى
      </p>
    </section>
  );
}
