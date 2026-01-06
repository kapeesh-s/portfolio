import Section from '../components/Section';

const skills = [
  {
    label: 'Development',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js'],
  },
  {
    label: 'Design',
    items: ['UI Design Principles', 'Layout & Typography', 'Responsive Design', 'Design Systems'],
  },
  {
    label: 'Tools',
    items: ['Git & GitHub', 'Figma', 'VS Code', 'Chrome DevTools'],
  },
];

const enjoys = [
  'Website layouts and UI design',
  'Front-end development with React',
  'Responsive and accessible design',
  'Improving clarity and usability through design',
];

const milestones = [
  { year: '2022', detail: 'Started exploring UI design and basic HTML/CSS.' },
  { year: '2023', detail: 'Built personal projects and learned component-based React development.' },
  { year: '2024', detail: 'Focused on design systems, accessibility, and client-ready layouts.' },
];

const traits = [
  { title: 'Approach', copy: 'Systems thinking, honest feedback, and calm collaboration.' },
  { title: 'Values', copy: 'Clarity over clutter, consistency over novelty, usability over decoration.' },
  { title: 'Availability', copy: 'Open for freelance or contract collaborations, remote-friendly.' },
];

const currently = [
  { label: 'Based in', value: 'India · Remote-friendly' },
  { label: 'Focus', value: 'Web UI, React front-ends, lightweight systems' },
  { label: 'Learning', value: 'Advanced interaction design & motion' },
];

const principles = [
  {
    title: 'Clarity first',
    copy: 'Every screen starts with a tight narrative, tight typography, and intentional whitespace.',
  },
  {
    title: 'Ship in layers',
    copy: 'Develop modular sections so content and visuals can evolve without rebuilding.',
  },
  {
    title: 'Stay dependable',
    copy: 'Communicate async, document decisions, and keep collaboration stress-free.',
  },
];

export default function About() {
  return (
    <Section
      eyebrow="About Me"
      title="About Me"
      description="I am a web developer and UI designer focused on building clean, responsive, and user-friendly websites."
      className="pt-40"
    >
      <div className="grid gap-12 md:grid-cols-[2fr,1.2fr]">
        <div className="space-y-6">
          <p className="max-w-prose text-lg text-ink/80">
            I create simple, modern interfaces that keep the focus on the content. My work balances visual hierarchy with
            performant, component-based front-end development.
          </p>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ink/40">I enjoy working on</p>
            <ul className="mt-4 space-y-2 text-base text-ink/70">
              {enjoys.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-ink/60">
            This portfolio currently showcases demo projects and design concepts. Real client and production projects will be
            added soon.
          </p>

          <div className="grid gap-4 rounded-3xl border border-white/10 bg-black/25 p-6">
            {traits.map((trait) => (
              <div key={trait.title}>
                <p className="text-xs uppercase tracking-[0.35em] text-ink/40">{trait.title}</p>
                <p className="mt-1 text-sm text-ink/75">{trait.copy}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-ink/40">Currently</p>
            <dl className="mt-4 space-y-3 text-sm text-ink/75">
              {currently.map((item) => (
                <div key={item.label} className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-ink/60">{item.label}</dt>
                  <dd className="text-ink/80">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
            <p className="text-xs uppercase tracking-[0.35em] text-ink/40">Timeline</p>
            <div className="mt-4 space-y-4 text-sm text-ink/80">
              {milestones.map((item) => (
                <div key={item.year} className="flex gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent">{item.year}</p>
                  <p className="text-ink/70">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          {skills.map((group) => (
            <div key={group.label} className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-ink/40">{group.label}</p>
              <ul className="mt-4 space-y-3 text-sm text-ink/80">
                {group.items.map((skill) => (
                  <li key={skill} className="text-ink/80">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {principles.map((item) => (
          <div key={item.title} className="rounded-3xl border border-white/10 bg-black/25 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-ink/40">{item.title}</p>
            <p className="mt-3 text-sm text-ink/75">{item.copy}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
