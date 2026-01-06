import Section from '../components/Section';
import ProjectGrid from '../components/ProjectGrid';
import { projects } from '../data/projects';

const featurePillars = [
  {
    title: 'Component systems',
    body: 'Every demo ships with tokens, sections, and patterns that can be reskinned fast.',
  },
  {
    title: 'Content-ready',
    body: 'Copy, assets, and story structure follow a plug-and-play outline for clients.',
  },
  {
    title: 'Performance-first',
    body: 'Optimized media, careful motion, and Lighthouse-friendly builds.',
  },
  {
    title: 'Flexible handoff',
    body: 'Clean React components, Tailwind tokens, and clear naming for teams.',
  },
];

export default function Projects() {
  return (
    <div className="space-y-8">
      <Section
        eyebrow="Projects"
        title="Demo portfolio projects"
        description="These case studies are demo content built to showcase layout, structure, and presentation. Real projects can plug in later without touching the architecture."
        className="pt-40"
      >
        <ProjectGrid projects={projects} />
      </Section>
      <section className="px-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-ink/50">
          {['Web Design', 'Systems', 'Product', 'Landing'].map((facet) => (
            <span key={facet} className="rounded-full border border-white/10 px-4 py-2">
              {facet}
            </span>
          ))}
        </div>
      </section>
      <Section
        eyebrow="Feature set"
        title="What these demos prove"
        description="Each case is built to show a core strength—systems thinking, story-driven layouts, and developer-ready handoff."
        className="pb-24"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-3xl border border-white/10 bg-black/20 p-6 text-ink/80">
              <p className="text-xs uppercase tracking-[0.3em] text-ink/50">{pillar.title}</p>
              <p className="mt-3 text-sm">{pillar.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
