import type { Achievement } from "@/data/achievements";

interface AchievementCardProps {
  achievement: Achievement;
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <div
      data-reveal-card
      className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 transition hover:border-amber-500/30"
    >
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-400 to-amber-600 opacity-70 transition group-hover:opacity-100"
      />
      <div className="flex items-start justify-between gap-4 pl-3">
        <h3 className="font-medium leading-snug">{achievement.title}</h3>
        <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-400">
          {achievement.year}
        </span>
      </div>
    </div>
  );
}
