export default function Contact() {
  return (
    <footer
      id="contact"
      className="border-t border-neutral-800 py-12 text-center text-neutral-400"
    >
      {/* PLACEHOLDER: fill in real links */}
      <p>Let&apos;s connect</p>
      <div className="mt-4 flex justify-center gap-6">
        <a href="mailto:you@email.com">Email</a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </footer>
  );
}
