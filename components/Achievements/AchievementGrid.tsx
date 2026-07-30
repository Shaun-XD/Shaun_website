import { achievements } from "@/data/achievements";
import AchievementCard from "./AchievementCard";

export default function AchievementGrid() {
  return (
    <section id="achievements" className="relative mx-auto max-w-5xl px-6 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-64 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.06),transparent_70%)]"
      />
      <div data-reveal-section>
        <div className="section-rule mb-4" />
        <h2 className="mb-2 text-2xl font-semibold">Achievements</h2>
        <p className="mb-10 text-sm text-neutral-500">
          Milestones earned along the way
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2" data-reveal-group>
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.title} achievement={achievement} />
        ))}
      </div>
    </section>
  );
}
