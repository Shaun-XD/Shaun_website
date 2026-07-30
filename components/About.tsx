"use client";

import { useEffect, useRef, useState } from "react";

const focusAreas = ["Aerospace", "AI", "Robotics", "Leadership"];

const paragraphs = [
  "I'm a Hong Kong-based secondary student with a growing focus on aerospace engineering, sparked by courses like Wings of Tomorrow and hands-on work with underwater robotics through HKUST's youth program.",
  "Alongside coursework, I've built AI-driven accessibility tools, competed in Model United Nations and Ethics Olympiad, and taught myself Python through Harvard's CS50.",
];

const MS_PER_LINE = 1000;

function emptyChars() {
  return paragraphs.map(() => 0);
}

function fullChars() {
  return paragraphs.map((p) => p.length);
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const startedRef = useRef(false);
  const doneRef = useRef(false);
  const [visibleChars, setVisibleChars] = useState(emptyChars);
  const [activeLine, setActiveLine] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [runId, setRunId] = useState(0);

  const resetTyping = () => {
    startedRef.current = false;
    doneRef.current = false;
    setVisibleChars(emptyChars());
    setActiveLine(0);
    setStarted(false);
    setDone(false);
    setRunId((n) => n + 1);
  };

  const finishInstantly = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    startedRef.current = true;
    setVisibleChars(fullChars());
    setActiveLine(paragraphs.length - 1);
    setDone(true);
    setStarted(true);
  };

  const beginTyping = () => {
    if (startedRef.current || doneRef.current) return;
    startedRef.current = true;
    setStarted(true);
  };

  useEffect(() => {
    resetTyping();

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) resetTyping();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishInstantly();
      return;
    }

    let lastY = window.scrollY;
    let lastT = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const dy = Math.abs(window.scrollY - lastY);
      const dt = Math.max(now - lastT, 1);
      const velocity = dy / dt;
      lastY = window.scrollY;
      lastT = now;

      if (doneRef.current || !startedRef.current) return;

      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;

      // Fast scroll through the section, or already past it — show full text
      if ((velocity > 0.8 && inView) || rect.bottom < window.innerHeight * 0.35) {
        finishInstantly();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!startedRef.current && !doneRef.current) {
            beginTyping();
          }
        } else if (startedRef.current && !doneRef.current) {
          finishInstantly();
        } else if (doneRef.current && entry.boundingClientRect.top > 0) {
          // Scrolled back above the section — ready to type again next visit
          resetTyping();
        }
      },
      { threshold: [0, 0.15, 0.3] }
    );

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runId]);

  useEffect(() => {
    if (!started || done) return;

    const full = paragraphs[activeLine];
    const current = visibleChars[activeLine];

    if (current < full.length) {
      const delay = Math.max(4, Math.round(MS_PER_LINE / full.length));
      const id = window.setTimeout(() => {
        // Avoid racing finishInstantly — a late tick used to overwrite full text
        if (doneRef.current) return;
        setVisibleChars((prev) => {
          if (doneRef.current) return prev;
          const next = [...prev];
          next[activeLine] = prev[activeLine] + 1;
          return next;
        });
      }, delay);
      return () => window.clearTimeout(id);
    }

    if (activeLine < paragraphs.length - 1) {
      const id = window.setTimeout(() => {
        if (doneRef.current) return;
        setActiveLine((n) => n + 1);
      }, 80);
      return () => window.clearTimeout(id);
    }

    doneRef.current = true;
    setDone(true);
  }, [started, done, activeLine, visibleChars, runId]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative mx-auto max-w-3xl px-6 py-24"
    >
      <div className="section-rule mb-4" />
      <div className="mb-8">
        <h2 className="text-2xl font-semibold">About Me</h2>
      </div>

      <div className="max-w-2xl space-y-5 font-mono text-[15px] leading-relaxed text-neutral-400 md:text-base">
        {paragraphs.map((text, index) => {
          const shown = text.slice(0, visibleChars[index]);
          const isTyping = started && !done && activeLine === index;
          const isPending = visibleChars[index] === 0 && index > activeLine;

          return (
            <p
              key={`${runId}-${index}`}
              className={isPending ? "opacity-0" : "opacity-100"}
              aria-hidden={isPending}
            >
              <span>{shown}</span>
              {isTyping && (
                <span
                  aria-hidden
                  className="ml-0.5 inline-block h-[1.05em] w-[0.55ch] translate-y-[2px] animate-pulse bg-amber-400 align-middle"
                />
              )}
            </p>
          );
        })}
      </div>

      <div className="sr-only">
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>

      <div
        className={`mt-10 flex flex-wrap gap-2 transition-opacity duration-500 ${
          done ? "opacity-100" : "opacity-0"
        }`}
      >
        {focusAreas.map((area) => (
          <span
            key={area}
            className="rounded-full border border-amber-500/25 bg-amber-500/5 px-3 py-1 text-xs tracking-wide text-amber-400"
          >
            {area}
          </span>
        ))}
      </div>
    </section>
  );
}
