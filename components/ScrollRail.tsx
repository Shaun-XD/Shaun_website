"use client";

import { useEffect, useState } from "react";

const markers = [
  { id: "home", label: "Launch" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Wins" },
  { id: "goals", label: "Goals" },
  { id: "timeline", label: "Log" },
  { id: "contact", label: "Signal" },
];

export default function ScrollRail() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(markers[0].id);

  const activeIndex = markers.findIndex((m) => m.id === active);
  const activeLabel = markers[activeIndex]?.label ?? markers[0].label;

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? window.scrollY / max : 0;
      setProgress(Math.min(1, Math.max(0, next)));

      let current = markers[0].id;
      for (const marker of markers) {
        const el = document.getElementById(marker.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = marker.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function jumpTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <aside
      aria-label="Page progress"
      className="pointer-events-none fixed right-2 top-1/2 z-40 hidden h-[58vh] w-14 -translate-y-1/2 md:block lg:right-4"
    >
      <div className="relative flex h-full flex-col items-center">
        <span
          className="mb-3 max-w-full truncate font-mono text-[10px] tracking-[0.18em] text-amber-400 uppercase transition-all"
          aria-live="polite"
        >
          {activeLabel}
        </span>

        <div className="relative h-full w-px bg-neutral-800">
          <div
            className="absolute inset-x-0 top-0 w-px origin-top bg-gradient-to-b from-amber-400 to-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.55)] transition-[height] duration-150 ease-out"
            style={{ height: `${progress * 100}%` }}
          />

          <div
            className="pointer-events-none absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${progress * 100}%` }}
          >
            <span className="absolute inset-0 rounded-full bg-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.9)]" />
            <span className="absolute -inset-1 animate-ping rounded-full bg-amber-400/30" />
          </div>

          {markers.map((marker, index) => {
            const top = (index / (markers.length - 1)) * 100;
            const isActive = active === marker.id;
            return (
              <button
                key={marker.id}
                type="button"
                title={marker.label}
                onClick={() => jumpTo(marker.id)}
                className="pointer-events-auto absolute left-1/2 group -translate-x-1/2 -translate-y-1/2"
                style={{ top: `${top}%` }}
                aria-label={`Go to ${marker.label}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`block h-2 w-2 rounded-full border transition ${
                    isActive
                      ? "border-amber-400 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)]"
                      : "border-neutral-600 bg-neutral-950 group-hover:border-amber-500/70"
                  }`}
                />
                <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded border border-neutral-800 bg-neutral-950/95 px-2 py-1 font-mono text-[10px] text-neutral-400 opacity-0 transition group-hover:opacity-100">
                  {marker.label}
                </span>
              </button>
            );
          })}
        </div>

        <span className="mt-3 font-mono text-[9px] tracking-widest text-neutral-500 tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")}
          <span className="text-neutral-700">/</span>
          {String(markers.length).padStart(2, "0")}
        </span>
      </div>
    </aside>
  );
}
