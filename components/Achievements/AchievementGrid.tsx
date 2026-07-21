import { achievements } from "@/data/achievements";
import AchievementCard from "./AchievementCard";

export default function AchievementGrid() {
  return (
    <section id="achievements" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-6 text-2xl font-semibold">Achievements</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.title} achievement={achievement} />
        ))}
      </div>
    </section>
  );
}
