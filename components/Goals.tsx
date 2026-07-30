import { goals } from "@/data/goals";

export default function Goals() {
  return (
    <section id="goals" className="relative overflow-hidden py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.12),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"
      />

      <div className="relative mx-auto max-w-3xl px-6">
        <div data-reveal-section>
          <div className="section-rule mb-4" />
          <h2 className="mb-2 text-2xl font-semibold">Goals</h2>
          <p className="mb-12 text-sm text-neutral-500">
            The path I&apos;m climbing toward
          </p>
        </div>

        <ol className="relative">
          <div
            aria-hidden
            className="absolute bottom-6 left-[7px] top-2 w-px bg-gradient-to-b from-amber-500 via-amber-500/40 to-transparent"
          />

          {goals.map((goal) => (
            <li
              key={goal.title}
              data-reveal-goal
              className="group relative flex gap-5 pb-10 last:pb-0 md:gap-7"
            >
              <div className="relative z-10 mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center">
                <span className="absolute h-4 w-4 rounded-full border border-amber-500/50 pulse-soft" />
                <span className="relative h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.7)] transition group-hover:scale-125" />
              </div>
              <div>
                <p className="text-neutral-200 transition group-hover:text-white">
                  {goal.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
                  {goal.plan}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
