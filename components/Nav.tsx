const navLinks = [
  { href: "/", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#achievements", label: "Achievements" },
  { href: "/scholarship", label: "Scholarship" },
  { href: "/cv", label: "CV" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-800/80 bg-neutral-950/70 backdrop-blur-md">
      <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 text-sm text-neutral-400">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="relative transition hover:text-amber-400 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-amber-400 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
