import { GitHub, LinkedIn } from "./Icons";
import { site } from "../config/site";

export default function Footer() {
  return (
    <footer className="border-t border-sand">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-ink/70">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <div className="flex gap-4">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-sage-dark"><GitHub /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-sage-dark"><LinkedIn /></a>
        </div>
      </div>
    </footer>
  );
}
