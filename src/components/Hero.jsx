import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Section from './Section';

const metrics = [
  { label: 'Projects', value: '4+' },
  { label: 'Exp', value: '2 yr' },
  { label: 'Focus', value: 'Web Dev' },
];

export default function Hero() {
  return (
    <Section
      className="relative isolate overflow-hidden pt-28 pb-12 md:pt-32"
      eyebrow="Portfolio 2026"
      title="Web Developer & UI Designer"
      description="I design and build clean, responsive websites with a focus on usability, performance, and modern design systems."
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-56 w-56 rounded-full" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-white/10 blur-[120px]" />
      <div className="relative flex flex-col gap-10 text-ink/80 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-6 md:max-w-2xl md:text-lg">
          <p className="text-base text-ink/70">
            Partnering with founders and design-led teams to craft intentional experiences that feel sharp, minimal, and fast.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-full border border-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.3em] transition-colors hover:bg-ink hover:text-fog"
            >
              View Work
            </Link>
            <Link
              to="/contact"
              className="text-xs uppercase tracking-[0.35em] text-ink/60 underline-offset-4 hover:text-accent hover:underline"
            >
              Available for projects
            </Link>
          </div>
        </div>
        <div className="grid w-full gap-4 sm:grid-cols-2 md:w-auto md:grid-cols-3">
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-left text-ink/80"
            >
              <p className="text-3xl font-semibold text-ink">{metric.value}</p>
              <p className="text-xs uppercase tracking-[0.35em] text-ink/50">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
