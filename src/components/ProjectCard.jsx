import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Chevron, GitHub } from "./Icons";

function StackRow({ label, items, chipClass }) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-16 shrink-0 pt-1 text-xs text-ink/60">{label}</span>
      <ul className="flex flex-wrap gap-2">
        {items.map((tech) => (
          <li key={tech} className={`rounded-full px-3 py-1 text-xs ${chipClass}`}>{tech}</li>
        ))}
      </ul>
    </div>
  );
}

function PermissionsTable({ permissions }) {
  return (
    <div>
      <h4 className="font-semibold">Who can do what</h4>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-sand">
        <table className="w-full min-w-[22rem] text-left text-sm">
          <thead className="bg-cream-deep text-ink/70">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">Action</th>
              <th scope="col" className="px-4 py-2 font-medium">Owner</th>
              <th scope="col" className="px-4 py-2 font-medium">Member</th>
            </tr>
          </thead>
          <tbody>
            {permissions.rows.map((row) => (
              <tr key={row.action} className="border-t border-sand">
                <th scope="row" className="px-4 py-2 font-normal">{row.action}</th>
                {[row.owner, row.member].map((allowed, i) => (
                  <td key={i} className={`px-4 py-2 ${allowed ? "font-medium text-sage-dark" : "text-ink/50"}`}>
                    {allowed ? "Yes" : "No"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {permissions.note && <p className="mt-3 text-sm text-ink/70">{permissions.note}</p>}
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(null);
  const dialogRef = useRef(null);
  const panelId = useId();
  const { name, summary, stack, links, description, built, howItWorks, screenshots } = project;

  // Opens and closes the full-size image viewer (a native <dialog>: Esc closes it).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoom && !dialog.open) dialog.showModal();
    if (!zoom && dialog.open) dialog.close();
  }, [zoom]);

  return (
    <article className="rounded-3xl border border-sand bg-white/60 p-6">
      <h3 className="font-display text-2xl font-semibold">{name}</h3>
      <p className="mt-2 text-ink/75">{summary}</p>

      <div role="group" aria-label="Technology stack" className="mt-5 space-y-2">
        <StackRow label="Backend" items={stack.backend} chipClass="bg-moss text-sage-dark" />
        <StackRow label="Frontend" items={stack.frontend} chipClass="border border-sand bg-cream-deep text-ink/80" />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a href={links.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Live Demo <ArrowUpRight width={16} height={16} />
        </a>
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <GitHub width={16} height={16} /> GitHub
        </a>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="mt-5 flex w-full items-center justify-between border-t border-sand pt-4 text-left text-sm font-medium text-sage-dark"
      >
        {open ? "Hide details" : "See how it works"}
        <Chevron className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,visibility] duration-500 ${
          open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="space-y-7 pt-5">
            <p className="text-ink/80">{description}</p>

            <div>
              <h4 className="font-semibold">What I built</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">
                {built.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">How it works</h4>
              <p className="text-ink/80">{howItWorks.dataModel}</p>
              <ol className="list-decimal space-y-2 pl-5 text-ink/80">
                {howItWorks.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>

            {howItWorks.permissions && <PermissionsTable permissions={howItWorks.permissions} />}

            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                {screenshots.map((shot, index) => {
                  const span = index === 0 ? "sm:col-span-2" : "";
                  return shot.src ? (
                    <button
                      key={shot.alt}
                      type="button"
                      onClick={() => setZoom(shot)}
                      aria-label={`Enlarge: ${shot.alt}`}
                      className={`block cursor-zoom-in ${span}`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="aspect-video w-full rounded-2xl border border-sand object-cover object-top transition-opacity hover:opacity-90"
                      />
                    </button>
                  ) : (
                    <div
                      key={shot.alt}
                      role="img"
                      aria-label={`Placeholder: ${shot.alt}`}
                      className={`flex aspect-video items-center justify-center rounded-2xl border border-dashed border-sage/60 bg-cream-deep p-4 text-center text-sm text-ink/60 ${span}`}
                    >
                      Screenshot placeholder: {shot.alt}
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-ink/60">Click a screenshot to enlarge.</p>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setZoom(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setZoom(null);
        }}
        className="m-auto max-h-[92vh] max-w-[min(92vw,1400px)] rounded-2xl bg-transparent p-0 backdrop:bg-ink/70"
      >
        {zoom && (
          <figure className="relative">
            <img src={zoom.src} alt={zoom.alt} className="max-h-[88vh] w-auto max-w-full rounded-2xl" />
            <button
              type="button"
              onClick={() => setZoom(null)}
              className="absolute right-3 top-3 rounded-full bg-cream px-3 py-1 text-sm font-medium text-ink"
            >
              Close
            </button>
          </figure>
        )}
      </dialog>
    </article>
  );
}