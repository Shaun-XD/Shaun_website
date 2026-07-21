const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#resume", label: "Resume" },
  { href: "#goals", label: "Goals" },
  { href: "#timeline", label: "Timeline" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
      <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 text-sm text-neutral-400">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="transition hover:text-amber-400">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
