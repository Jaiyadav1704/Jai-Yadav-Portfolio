import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-xl space-y-4 text-lg leading-relaxed text-ink/80">
          <p>
            I’m a software developer drawn to the problem-solving side of building applications. 
            I enjoy understanding how the pieces fit together—from the data model and API design 
            to the rules that keep information secure and accessible to the right people.
          </p>
          <p>
            I like turning practical problems into software that’s clear, reliable and useful. 
            Building full-stack projects has helped me understand how backend systems and user 
            interfaces work together, and it’s strengthened my interest in backend engineering.
          </p>
          <p>I’m looking for a software developer role where I can contribute to backend systems, keep learning from real-world challenges, and grow as an engineer.</p>
        </div>

        <aside aria-label="Current role" className="self-start rounded-3xl border border-sand bg-white/60 p-6">
          <h3 className="font-display text-xl font-semibold">Assistant Systems Engineer</h3>
          <p className="mt-1 text-sm text-ink/70">
            Tata Consultancy Services, Datacenter Operations, June 2024 to present
          </p>
          <p className="mt-4 text-ink/80">
            I monitor datacenter clusters, manage incidents in ServiceNow and coordinate change
            requests with vendors and internal teams.
          </p>
        </aside>
      </div>
    </Section>
  );
}