import type { TimelineEntry } from "@/data/timeline";

interface TimelineItemProps {
  entry: TimelineEntry;
}

export default function TimelineItem({ entry }: TimelineItemProps) {
  return (
    <div className="flex gap-6">
      <p className="w-20 shrink-0 pt-1 text-sm text-amber-400">{entry.date}</p>
      <div className="border-l-2 border-neutral-800 pl-6 pb-10">
        <h3 className="font-medium">{entry.title}</h3>
        <p className="mt-1 text-sm text-neutral-400">{entry.desc}</p>
      </div>
    </div>
  );
}
