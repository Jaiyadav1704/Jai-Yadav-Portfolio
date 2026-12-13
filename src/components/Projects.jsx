import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { GitHub } from "./Icons";
import { projects } from "../data/projects";
import { site } from "../config/site";

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Two projects I built end to end. Open a card for the details.">
      <div className="grid items-start gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}

        <article className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-dashed border-sage bg-moss/50 p-6 md:col-span-2 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold">More Projects</h3>
            <p className="mt-2 text-ink/75">Explore more of my work, experiments and repositories.</p>
          </div>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0">
            <GitHub width={16} height={16} /> Browse my GitHub
          </a>
        </article>
      </div>
    </Section>
  );
}
