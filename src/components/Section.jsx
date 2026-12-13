export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-5xl px-5 py-20">
      <h2 id={`${id}-title`} className="font-display text-3xl font-semibold sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-xl text-ink/75">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
