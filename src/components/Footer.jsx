export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 px-6 py-12 text-sm text-ink/70 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink/40">Contact</p>
          <a href="mailto:kapeesh004@gmail.com" className="text-lg font-medium text-ink hover:text-accent">
            kapeesh004@gmail.com
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em] text-ink/60">
          <a href="https://github.com/kapeesh-selvathangaraj" target="_blank" rel="noreferrer" className="hover:text-ink">
            GitHub
          </a>
          <span className="h-3 w-[1px] bg-white/20" aria-hidden="true" />
          <a href="https://www.linkedin.com/in/kapeeshs" target="_blank" rel="noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          <span className="h-3 w-[1px] bg-white/20" aria-hidden="true" />
          <a href="https://github.com/kapeesh-s" target="_blank" rel="noreferrer" className="hover:text-ink">
            Source
          </a>
        </div>
        <p className="text-xs text-ink/50">© {new Date().getFullYear()} — Designed &amp; Built by Kapeesh.</p>
      </div>
    </footer>
  );
}
