import { site, navLinks } from "../config/site";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream">
      <nav aria-label="Primary" className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
        <a href="#home" className="hidden font-display text-lg font-semibold text-sage-dark sm:block">
          {site.name}
        </a>
        <ul className="flex flex-1 justify-end gap-5 overflow-x-auto text-sm sm:flex-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="py-1 text-ink/80 transition-colors hover:text-sage-dark">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
