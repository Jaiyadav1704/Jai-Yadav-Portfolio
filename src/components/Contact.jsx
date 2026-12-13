import Section from "./Section";
import { Download, FileText, GitHub, LinkedIn, Mail, Phone } from "./Icons";
import { site } from "../config/site";

const links = [
  { label: "Email", text: site.email, href: `mailto:${site.email}`, Icon: Mail, external: false },
  site.phone && {
    label: "Phone",
    text: site.phone,
    href: `tel:${site.phone.replace(/\s/g, "")}`,
    Icon: Phone,
    external: false,
  },
  { label: "LinkedIn", text: "jaiyadav01", href: site.linkedin, Icon: LinkedIn, external: true },
  { label: "GitHub", text: "Jaiyadav1704", href: site.github, Icon: GitHub, external: true },
].filter(Boolean);

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Let's connect"
      intro="If you're hiring, building something interesting, or just want to talk code, I'd be glad to hear from you."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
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

      <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-sand bg-moss/60 p-6">
        <div>
          <h3 className="font-display text-xl font-semibold">Resume</h3>
          <p className="mt-1 text-ink/75">My full resume as a PDF.</p>
        </div>
        <div className="flex gap-3">
          <a href={site.resumePath} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <FileText width={16} height={16} /> View
          </a>
          <a href={site.resumePath} download={site.resumeFileName} className="btn btn-primary">
            <Download width={16} height={16} /> Download
          </a>
        </div>
      </div>
    </Section>
  );
}