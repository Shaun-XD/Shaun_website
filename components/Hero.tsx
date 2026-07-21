export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center"
    >
      {/* PLACEHOLDER: replace with your headshot, square crop, 400x400px */}
      <img
        src="/images/headshot.jpg"
        alt="Shourya Kataria headshot"
        className="h-40 w-40 rounded-full border-2 border-amber-500 object-cover"
      />
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
        Shourya Kataria
      </h1>
      <p className="text-lg text-neutral-400 md:text-xl">
        Aspiring Aerospace Engineer & Self-Taught Developer
      </p>
      {/* PLACEHOLDER: adjust wording as your focus evolves */}
      <p className="max-w-xl text-neutral-400">
        Based in Hong Kong. Currently exploring flight systems, AI, and robotics
        through personal projects and competitions. Open to mentorship,
        internships, and scholarship opportunities.
      </p>
    </section>
  );
}
