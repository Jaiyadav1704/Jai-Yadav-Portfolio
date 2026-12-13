import Section from "./Section";
import { GitHub, LinkedIn, Mail } from "./Icons";
import { site } from "../config/site";

const links = [
  { label: "Email", text: site.email, href: `mailto:${site.email}`, Icon: Mail, external: false },
  { label: "GitHub", text: "Jaiyadav1704", href: site.github, Icon: GitHub, external: true },
  { label: "LinkedIn", text: "jaiyadav01", href: site.linkedin, Icon: LinkedIn, external: true },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Let's connect"
      intro="If you're hiring, building something interesting, or just want to talk code, I'd be glad to hear from you."
    >
      <ul className="grid gap-4 sm:grid-cols-3">
        {links.map(({ label, text, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-full items-center gap-3 rounded-3xl border border-sand bg-white/60 p-5 transition-colors hover:bg-moss"
            >
              <Icon className="shrink-0 text-sage-dark" />
              <span className="min-w-0">
                <span className="block text-sm text-ink/60">{label}</span>
                <span className="block truncate">{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
