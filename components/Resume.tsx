export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h2 className="mb-6 text-2xl font-semibold">Resume</h2>
      <a
        href="/cv.pdf"
        download
        className="inline-block rounded-full bg-amber-500 px-6 py-3 font-medium text-black"
      >
        Download CV (PDF)
      </a>
      {/* Optional: embed inline preview */}
      <iframe
        src="/cv.pdf"
        className="mt-8 h-[600px] w-full rounded-xl border border-neutral-800"
        title="CV preview"
      />
    </section>
  );
}
