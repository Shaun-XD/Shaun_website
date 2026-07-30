"use client";

import { useEffect } from "react";
import { animate, createTimeline, onScroll, stagger, utils } from "animejs";

export default function PageMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const heroTargets = '[data-hero="avatar"], [data-hero="item"]';
    const sectionTargets = document.querySelectorAll<HTMLElement>(
      "[data-reveal-section]"
    );
    const cardTargets = document.querySelectorAll<HTMLElement>(
      "[data-reveal-card]"
    );
    const goalTargets = document.querySelectorAll<HTMLElement>(
      "[data-reveal-goal]"
    );

    utils.set(heroTargets, { opacity: 0 });
    utils.set(sectionTargets, { opacity: 0, y: 48 });
    utils.set(cardTargets, { opacity: 0, y: 36 });
    utils.set(goalTargets, { opacity: 0, x: -18 });

    const hero = createTimeline({ defaults: { ease: "outCubic" } });

    hero
      .add('[data-hero="avatar"]', {
        opacity: { from: 0, to: 1 },
        scale: { from: 0.82, to: 1 },
        duration: 900,
      })
      .add(
        '[data-hero="item"]',
        {
          opacity: { from: 0, to: 1 },
          y: { from: 28, to: 0 },
          duration: 650,
          delay: stagger(90),
        },
        "-=500"
      );

    sectionTargets.forEach((el) => {
      animate(el, {
        opacity: { from: 0, to: 1 },
        y: { from: 48, to: 0 },
        duration: 800,
        ease: "outCubic",
        autoplay: onScroll({
          target: el,
          enter: "bottom-=100 top",
          leave: "top bottom",
          repeat: false,
        }),
      });
    });

    const cardGroups = document.querySelectorAll<HTMLElement>(
      "[data-reveal-group]"
    );

    cardGroups.forEach((group) => {
      const cards = group.querySelectorAll<HTMLElement>("[data-reveal-card]");
      if (!cards.length) return;

      animate(cards, {
        opacity: { from: 0, to: 1 },
        y: { from: 36, to: 0 },
        duration: 700,
        ease: "outCubic",
        delay: stagger(110),
        autoplay: onScroll({
          target: group,
          enter: "bottom-=80 top",
          leave: "top bottom",
          repeat: false,
        }),
      });
    });

    const goalsSection = document.querySelector("#goals");
    if (goalTargets.length && goalsSection) {
      animate(goalTargets, {
        opacity: { from: 0, to: 1 },
        x: { from: -18, to: 0 },
        duration: 650,
        ease: "outCubic",
        delay: stagger(120),
        autoplay: onScroll({
          target: goalsSection as HTMLElement,
          enter: "bottom-=120 top",
          leave: "top bottom",
          repeat: false,
        }),
      });
    }

    return () => {
      hero.revert();
    };
  }, []);

  return null;
}
