import Hero from '../components/Hero';
import Section from '../components/Section';
import ProjectGrid from '../components/ProjectGrid';
import { projects } from '../data/projects';

const services = [
  {
    title: 'Website Design',
    body: 'Clean, modern UI design focused on clarity and usability.',
  },
  {
    title: 'Front-End Development',
    body: 'Responsive, component-based development using React.',
  },
  {
    title: 'Landing Pages',
    body: 'Effective hero-first layouts designed for conversion and performance.',
  },
  {
    title: 'Website Redesigns',
    body: 'Improving layout, readability, and overall user experience.',
  },
];

const process = [
  {
    title: '01 · Listen',
    detail: 'Interviews, screen-shares, and audits to understand where clarity is missing.',
  },
  {
    title: '02 · Shape',
    detail: 'Translate findings into structured flows, copy frames, and component maps.',
  },
  {
    title: '03 · Build',
    detail: 'Ship production-ready React/Tailwind builds with tidy tokens and docs.',
  },
];

const toolkit = [
  { title: 'Stack', detail: 'React 18, Vite, Tailwind, Framer Motion' },
  { title: 'Workflow', detail: 'Linear, Notion, Figma, Loom walkthroughs' },
  { title: 'Delivery', detail: 'Component libraries, tokens, docs, light training' },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <Hero />

      <Section
        eyebrow="Value"
        title="I create simple, effective web experiences that combine thoughtful design with reliable front-end development."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {['Design Systems', 'Product Marketing', 'Founder Support'].map((value) => (
            <div key={value} className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-ink/40">{value}</p>
              <p className="text-sm text-ink/70">
                Systems thinking, edit passes, and component builds tuned for calm digital products.
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Featured"
        title="Demo projects"
        description="These projects demonstrate layout and presentation only. Real client work can replace them later without changing the structure."
      >
        <ProjectGrid projects={projects} />
      </Section>

      <Section eyebrow="What I Do" description="Focused services for startups, small teams, and personal brands.">
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="space-y-2 rounded-2xl border border-white/10 bg-black/20 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-ink/40">{service.title}</p>
              <p className="text-base text-ink/70">{service.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Process" description="Lightweight, transparent, and fast.">
        <div className="grid gap-8 md:grid-cols-3">
          {process.map((step) => (
            <div key={step.title} className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-accent">{step.title}</p>
              <p className="text-sm text-ink/70">{step.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-ink/40">Toolkit</p>
            <h3 className="text-2xl font-semibold text-ink">Everything you need to launch quickly.</h3>
            <p className="text-sm text-ink/70">
              I keep the stack lean and the docs clear so your team can iterate without me. Engagements include async updates,
              Loom walkthroughs, and tidy repositories.
            </p>
          </div>
          <div className="grid gap-4 md:w-1/2">
            {toolkit.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-black/25 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-ink/50">{item.title}</p>
                <p className="mt-2 text-sm text-ink/80">{item.detail}</p>
              </div>
            ))}
            <a
              href="mailto:kapeesh004@gmail.com"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.35em] text-ink/80 transition hover:border-accent hover:text-ink"
            >
              Book a walkthrough
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
}
