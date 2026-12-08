import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useMotion';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
];

const SECTION_IDS = ['home', 'about', 'projects', 'skills'];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200 ease-craft ${
        scrolled
          ? 'bg-[var(--bg-nav)] backdrop-blur-md border-hairline'
          : 'bg-canvas border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="group inline-flex items-center gap-3 rounded-lg py-1 pr-2 text-ink hover:text-accent-text transition-colors duration-150"
        >
          <span className="w-7 h-7 rounded-md bg-accent text-accent-ink inline-flex items-center justify-center font-serif text-[17px] leading-none flex-shrink-0 transition-transform duration-200 ease-craft group-hover:scale-[1.04]">
            V
          </span>
          <span className="text-[15px] font-medium tracking-[-0.01em] text-ink">
            Vedant Pardeshi
          </span>
        </a>

        {/* Desktop navigation with active section indicator */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative h-9 px-3.5 rounded-lg text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-accent-text'
                    : 'text-secondary hover:text-ink hover:bg-raised'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-3.5 right-3.5 bottom-1 h-[1.5px] bg-accent origin-left transition-transform duration-200 ease-craft ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-9 h-9 rounded-lg bg-card border border-hairline hover:border-strong text-secondary hover:text-ink inline-flex items-center justify-center btn-press"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 transition-transform duration-200 ease-craft" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4 transition-transform duration-200 ease-craft" strokeWidth={1.5} />
            )}
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[14px] font-medium btn-press"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-fg)',
            }}
          >
            <span>Resume</span>
            <ArrowUpRight className="w-4 h-4 icon-shift-ne" strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-9 h-9 rounded-lg bg-card border border-hairline text-secondary hover:text-ink inline-flex items-center justify-center btn-press"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-canvas px-6 py-4 animate-story-swap">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`h-10 px-3 rounded-lg text-left text-[15px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-raised text-accent-text'
                      : 'text-secondary hover:text-ink hover:bg-raised'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 h-10 px-4 rounded-lg text-[14px] font-medium inline-flex items-center justify-between btn-press"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-fg)',
              }}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </nav>
        </div>
      )}

      {/* Reading progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-accent will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
