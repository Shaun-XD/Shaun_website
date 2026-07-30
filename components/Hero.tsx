export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden px-6 text-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[42%] h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-500/10 md:h-[420px] md:w-[420px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[42%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-amber-500/15 orbit-spin md:h-[540px] md:w-[540px]"
      />

      <div className="relative" data-hero="avatar">
        <div className="relative mx-auto h-40 w-40">
          <span
            aria-hidden
            className="absolute -inset-2 rounded-full bg-amber-500/20 blur-md pulse-soft"
          />
          <img
            src="/images/headshot.jpg"
            alt="Shourya Kataria headshot"
            className="relative h-40 w-40 rounded-full border-2 border-amber-500 object-cover"
          />
        </div>
      </div>

      <p
        data-hero="item"
        className="font-mono text-xs tracking-[0.25em] text-amber-400/80"
      >
        HONG KONG · AEROSPACE · AI
      </p>
      <h1
        data-hero="item"
        className="text-4xl font-semibold tracking-tight md:text-6xl"
      >
        Shourya Kataria
      </h1>
      <p data-hero="item" className="text-lg text-neutral-400 md:text-xl">
        Aspiring Aerospace Engineer & Self-Taught Developer
      </p>
      <p data-hero="item" className="max-w-xl text-neutral-400">
        Based in Hong Kong. Currently exploring flight systems, AI, and robotics
        through personal projects and competitions. Open to mentorship,
        internships, and scholarship opportunities.
      </p>

      <div data-hero="item" className="mt-2 flex gap-3">
        <a
          href="#projects"
          className="rounded-full border border-amber-500/40 bg-amber-500/10 px-5 py-2 text-sm text-amber-400 transition hover:bg-amber-500/20"
        >
          View work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-neutral-700 px-5 py-2 text-sm text-neutral-300 transition hover:border-neutral-500"
        >
          Contact
        </a>
      </div>
    </section>
  );
}
