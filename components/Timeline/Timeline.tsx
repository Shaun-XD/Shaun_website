import { timeline } from "@/data/timeline";
import TimelineItem from "./TimelineItem";

export default function Timeline() {
  return (
    <section id="timeline" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-6 text-2xl font-semibold">Events & Extracurriculars</h2>
      <div>
        {timeline.map((entry) => (
          <TimelineItem key={`${entry.date}-${entry.title}`} entry={entry} />
        ))}
      </div>
    </section>
  );
}
