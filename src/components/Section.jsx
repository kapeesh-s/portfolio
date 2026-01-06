import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Section({ eyebrow, title, description, children, as = 'section', className = '' }) {
  const Component = as;
  const { ref, controls } = useScrollReveal();

  return (
    <Component ref={ref} className={`px-4 py-14 sm:px-8 md:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">
        <div className="relative rounded-[32px] border border-white/5 bg-gradient-to-b from-[#111111] to-[#080808] p-[1px] shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
          <div className="absolute inset-x-16 -top-10 hidden h-16 rounded-full bg-gradient-to-r from-accent/10 via-accentSecondary/20 to-transparent blur-3xl md:block" />
          <InnerSectionContent eyebrow={eyebrow} title={title} description={description} controls={controls}>
            {children}
          </InnerSectionContent>
        </div>
      </div>
    </Component>
  );
}

function InnerSectionContent({ eyebrow, title, description, controls, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={controls}
      className="flex w-full flex-col gap-6 rounded-[28px] border border-white/5 bg-[#0f0f0f]/90 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-10 md:p-14"
    >
      {(eyebrow || title || description) && (
        <header className="space-y-3">
          {eyebrow && <p className="text-xs uppercase tracking-[0.4em] text-ink/60">{eyebrow}</p>}
          {title && <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-5xl">{title}</h2>}
          {description && <p className="max-w-prose text-base text-white/70 md:text-lg">{description}</p>}
        </header>
      )}
      {children}
    </motion.div>
  );
}
