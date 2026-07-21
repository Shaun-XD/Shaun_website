import type { Achievement } from "@/data/achievements";

interface AchievementCardProps {
  achievement: Achievement;
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-neutral-900 p-5">
      <h3 className="mb-3 font-medium">{achievement.title}</h3>
      <span className="rounded-full bg-neutral-800 px-2 py-1 text-xs text-amber-400">
        {achievement.year}
      </span>
    </div>
  );
}
