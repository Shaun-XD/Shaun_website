"use client";

import { useState } from "react";

const PLACEHOLDER_URL = "https://www.google.com";

const socials = [
  { label: "Email", url: PLACEHOLDER_URL },
  { label: "LinkedIn", url: PLACEHOLDER_URL },
  { label: "GitHub", url: PLACEHOLDER_URL },
];

export default function Contact() {
  const [toast, setToast] = useState<string | null>(null);

  async function copyLink(url: string, label: string) {
    try {
      await navigator.clipboard.writeText(url);
      setToast("Copied to clipboard");
      setTimeout(() => setToast(null), 2000);
    } catch {
      setToast(`Could not copy ${label}`);
      setTimeout(() => setToast(null), 2000);
    }
  }

  return (
    <footer
      id="contact"
      data-reveal-section
      className="relative overflow-hidden border-t border-neutral-800 py-16 text-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(245,158,11,0.1),transparent_55%)]"
      />

      <div className="relative">
        <div className="section-rule mx-auto mb-4" />
        <p className="text-sm tracking-[0.2em] text-neutral-500 uppercase">
          Socials
        </p>
        <div className="relative mt-6 flex flex-wrap justify-center gap-3">
          {socials.map((social) => (
            <button
              key={social.label}
              type="button"
              onClick={() => copyLink(social.url, social.label)}
              className="rounded-full border border-neutral-700 bg-neutral-900/80 px-5 py-2 text-sm text-neutral-300 transition hover:border-amber-500/50 hover:text-amber-400"
            >
              {social.label}
            </button>
          ))}
          {toast && (
            <span
              role="status"
              className="absolute left-1/2 top-full mt-4 -translate-x-1/2 whitespace-nowrap rounded-md border border-amber-500/30 bg-neutral-900 px-3 py-1.5 text-xs text-amber-400 shadow-lg"
            >
              {toast}
            </span>
          )}
        </div>
        <p className="mt-10 font-mono text-[11px] text-neutral-600">
          © {new Date().getFullYear()} Shourya Kataria
        </p>
      </div>
    </footer>
  );
}
