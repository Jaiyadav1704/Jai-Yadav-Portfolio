import { site } from "../config/site";

const snippet = `// Can this user touch this task?
const task = await prisma.task.findFirst({
  where: {
    id: Number(taskId),
    column: { board: { workspace: memberFilter(userId) } },
  },
});

if (!task) {
  return res.status(404).json({ message: "Not found" });
}`;

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 px-5 py-20 md:grid-cols-[1.1fr_1fr] md:gap-16 md:py-28"
    >
      <div className="min-w-0">
        <p className="text-sage-dark">Hi, I'm {site.name}.</p>

        <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          Full-stack developer with a focus on secure backend systems.
        </h1>

        <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink/80">
          I build full-stack applications with a focus on backend engineering—designing APIs, 
          data models and access control using Node.js, Express and PostgreSQL, while building 
          React interfaces to bring them together.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href={site.resumePath} download={site.resumeFileName} className="btn btn-secondary">
            Download Resume
          </a>
        </div>

        <p className="mt-12 flex max-w-lg items-center gap-3 border-t border-sand pt-6 text-sm text-ink/70">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-sage" />
          Working at TCS since June 2024, and open to software developer roles.
        </p>
      </div>

      <div className="relative min-w-0">
        <div aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] bg-moss" />
        <figure className="relative overflow-hidden rounded-3xl bg-ink text-cream">
          <figcaption className="border-b border-white/10 px-6 py-3 text-xs text-cream/70">
            From the Kanban app (simplified)
          </figcaption>
          <pre
            aria-label="Code sample from the Kanban app"
            className="overflow-x-auto px-6 py-6 text-xs leading-7"
          >
            <code className="font-mono">{snippet}</code>
          </pre>
        </figure>
      </div>
    </section>
  );
}