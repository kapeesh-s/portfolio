import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <Section title="Project not found" description="This case study has moved. Explore other work instead.">
        <Link to="/projects" className="text-sm uppercase tracking-[0.2em] text-accent">
          Back to work
        </Link>
      </Section>
    );
  }

  const metadata = [
    { label: 'Role', value: project.role },
    { label: 'Tools', value: project.tools.join(', ') },
    { label: 'Duration', value: project.duration },
  ];

  const narrative = [
    { label: 'Goal', copy: project.goal },
    { label: 'Approach', copy: project.approach },
    { label: 'Result', copy: project.result },
  ];

  return (
    <div className="space-y-16">
      <Section eyebrow="Case study" title={project.title} description={project.summary} className="pt-40">
        <div className="flex flex-col gap-8">
          <div className="grid gap-6 border-y border-ink/10 py-6 text-sm uppercase tracking-[0.3em] text-ink/60 md:grid-cols-3">
            {metadata.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-ink/40">{item.label}</p>
                <p className="mt-2 text-base tracking-tight text-ink">{item.value}</p>
              </div>
            ))}
          </div>
          <figure className="overflow-hidden">
            <img src={project.cover} alt={`${project.title} hero visual`} className="w-full object-cover" loading="lazy" />
          </figure>
        </div>
      </Section>

      <section className="px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
          {project.gallery.map((image, index) => (
            <motion.figure
              key={image}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="overflow-hidden"
            >
              <img src={image} alt={`${project.title} gallery visual ${index + 1}`} className="w-full object-cover" loading="lazy" />
            </motion.figure>
          ))}
        </div>
      </section>

      <Section className="pb-32">
        <div className="grid gap-10 md:grid-cols-3">
          {narrative.map((item) => (
            <div key={item.label} className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-ink/40">{item.label}</p>
              <p className="text-base text-ink/80">{item.copy}</p>
            </div>
          ))}
        </div>
        {project.highlights && (
          <div className="mt-12 rounded-3xl border border-white/10 bg-black/30 p-6 text-sm text-ink/80">
            <p className="text-xs uppercase tracking-[0.3em] text-ink/40">Highlights</p>
            <ul className="mt-4 space-y-3 list-disc pl-4 text-ink/70">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-accent">
            Back to projects
          </Link>
        </div>
      </Section>
    </div>
  );
}
