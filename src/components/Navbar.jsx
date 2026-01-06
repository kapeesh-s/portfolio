import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? 'border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.6)]'
          : 'bg-transparent'
      }`}
      aria-label="Primary navigation"
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 text-[0.7rem] uppercase tracking-[0.3em] sm:px-6 sm:py-5 sm:text-[0.78rem]">
        <Link to="/" className="font-semibold text-ink tracking-[0.4em]">
          KAPEESH
        </Link>
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ink sm:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-ink transition ${
                menuOpen ? 'translate-y-1.5 rotate-45' : ''
              }`}
            />
            <span className={`block h-0.5 w-5 bg-ink transition ${menuOpen ? 'opacity-0' : ''}`} />
            <span
              className={`block h-0.5 w-5 bg-ink transition ${
                menuOpen ? '-translate-y-1.5 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
        <div
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute left-4 right-4 top-[64px] flex-col gap-4 rounded-2xl border border-white/15 bg-black/85 px-6 py-5 text-[0.7rem] shadow-2xl backdrop-blur lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:text-[0.75rem]`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative pb-1 transition ${
                  isActive
                    ? 'text-ink after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-accent'
                    : 'text-ink/50 hover:text-ink'
                }`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href="mailto:kapeesh004@gmail.com"
            className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1 text-[0.65rem] tracking-[0.3em] text-accent transition hover:border-accentHover hover:text-ink hover:bg-accentHover/20"
          >
            Available
          </a>
        </div>
      </nav>
    </header>
  );
}
