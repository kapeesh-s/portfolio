import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProjectCard({ project }) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}>
      <Link
        to={`/projects/${project.slug}`}
        className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0f17] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              loading="lazy"
              src={project.cover}
              alt={`${project.title} cover`}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/70" />
            <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[0.57rem] uppercase tracking-[0.35em] text-fog/80 backdrop-blur">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[0.6rem] uppercase tracking-[0.3em] text-fog/70">
                  {project.duration}
                </span>
              </div>
              {project.status && (
                <span
                  className={`rounded-full border px-3 py-1 text-[0.55rem] uppercase tracking-[0.35em] ${statusStyles[project.status.code] ?? statusStyles.default}`}
                >
                  {project.status.label}
                </span>
              )}
            </div>
          </div>
          <div className="space-y-4 border-t border-white/10 bg-gradient-to-b from-white/5 to-transparent px-6 py-5">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">{project.role}</p>
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <p className="text-sm text-white/70">{project.summary}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>{project.tools.slice(0, 2).join(' + ')}</span>
              <span className="inline-flex items-center gap-1 text-accent">
                View case
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3 w-3"
                >
                  <path d="M13.5 5.25a.75.75 0 0 0 0 1.5h4.19l-9.97 9.97a.75.75 0 1 0 1.06 1.06l9.97-9.97v4.19a.75.75 0 0 0 1.5 0v-6c0-.414-.336-.75-.75-.75h-6Z" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

const statusStyles = {
  live: 'border-accent/60 bg-black/60 text-accent drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]',
  paused: 'border-white/25 bg-black/60 text-white/70 drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]',
  process: 'border-white/30 bg-black/60 text-white drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]',
  default: 'border-white/25 bg-black/60 text-white/70 drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]',
};
