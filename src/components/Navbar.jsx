import { useEffect, useRef, useState } from "react";
import { site, navLinks } from "../config/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const closeMenu = (returnFocus = false) => {
    setOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  };

  // While the menu is open: lock page scroll, close on Escape, move focus into the menu.
  useEffect(() => {
    if (!open) return;
    // Short delay: the menu is still hidden for the first instant of its slide-in.
    const focusTimer = setTimeout(() => closeButtonRef.current?.focus(), 50);
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // If the window grows to desktop size while the menu is open, close it.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-sand bg-cream">
        <nav aria-label="Primary" className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <a href="#home" className="font-display text-lg font-semibold text-sage-dark">
            {site.name}
          </a>

          {/* Tablet and desktop: links in the bar */}
          <ul className="hidden gap-6 text-sm sm:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="py-1 text-ink/80 transition-colors hover:text-sage-dark">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Phones: three-line button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="-mr-2 rounded-lg p-2 sm:hidden"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Dimmed page behind the menu: tap it to close */}
      <div
        aria-hidden="true"
        onClick={() => closeMenu()}
        className={`fixed inset-0 z-40 bg-ink/40 transition-[opacity,visibility] duration-300 sm:hidden ${
          open ? "opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* The sidebar */}
      <nav
        id="mobile-menu"
        aria-label="Mobile menu"
        className={`fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col border-l border-sand bg-cream p-6 shadow-xl transition-[transform,visibility] duration-300 sm:hidden ${
          open ? "translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-semibold text-sage-dark">{site.name}</span>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close menu"
            onClick={() => closeMenu(true)}
            className="-mr-2 rounded-lg p-2"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <ul className="mt-8 space-y-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => closeMenu()}
                className="block rounded-xl px-3 py-3 text-lg text-ink/85 transition-colors hover:bg-moss hover:text-sage-dark"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={site.resumePath} download={site.resumeFileName} className="btn btn-primary mt-auto justify-center">
          Download Resume
        </a>
      </nav>
    </>
  );
}