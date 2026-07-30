import type { TimelineEntry } from "@/data/timeline";

interface TimelineItemProps {
  entry: TimelineEntry;
}

export default function TimelineItem({ entry }: TimelineItemProps) {
  return (
    <div className="group flex gap-6" data-reveal-card>
      <div className="w-20 shrink-0 pt-1 text-right">
        <p className="font-mono text-xs text-amber-400">{entry.date}</p>
      </div>
      <div className="relative border-l border-neutral-800 pl-6 pb-10 group-last:pb-2">
        <span
          aria-hidden
          className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-amber-500 bg-neutral-950 transition group-hover:bg-amber-400 group-hover:shadow-[0_0_10px_rgba(245,158,11,0.8)]"
        />
        <h3 className="font-medium transition group-hover:text-amber-400">
          {entry.title}
        </h3>
        <p className="mt-1 text-sm text-neutral-400">{entry.desc}</p>
      </div>
    </div>
  );
}
