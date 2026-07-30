"use client";

import { timeline } from "@/data/timeline";
import TimelineItem from "./TimelineItem";
import ShowMore from "@/components/ShowMore";

const PREVIEW = 3;

export default function Timeline() {
  return (
    <section id="timeline" className="relative mx-auto max-w-3xl px-6 py-24">
      <div data-reveal-section>
        <div className="section-rule mb-4" />
        <h2 className="mb-2 text-2xl font-semibold">Events & Extracurriculars</h2>
        <p className="mb-10 text-sm text-neutral-500">
          Flight log of clubs, courses, and competitions
        </p>
      </div>

      <div data-reveal-group>
        <ShowMore previewCount={PREVIEW} total={timeline.length}>
          {(visibleCount) => (
            <div>
              {timeline.slice(0, visibleCount).map((entry) => (
                <TimelineItem
                  key={`${entry.date}-${entry.title}`}
                  entry={entry}
                />
              ))}
            </div>
          )}
        </ShowMore>
      </div>
    </section>
  );
}
