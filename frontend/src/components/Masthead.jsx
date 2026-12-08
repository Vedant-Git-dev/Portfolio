import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { IDENTITY, SECTIONS } from '../data/profile';
import { useActiveSection } from '../hooks/useMotion';

const NAV = SECTIONS.filter((section) => section.id !== 'opening');
const IDS = SECTIONS.map((section) => section.id);

export default function Masthead({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="masthead">
      <div className="shell">
        <div className="masthead__inner">
          <a
            href="#opening"
            className="wordmark"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setOpen(false);
            }}
          >
            Vedant Pardeshi<span className="wordmark__mark" aria-hidden="true">.</span>
          </a>

          <nav className="nav" aria-label="Sections">
            {NAV.map((section) => (
              <a
                key={section.id}
                className={`nav__link ${active === section.id ? 'is-active' : ''}`}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(section.id);
                }}
              >
                <span className="nav__num">{section.index}</span>
                {section.label}
              </a>
            ))}
          </nav>

          <div className="masthead__actions">
            <a
              className="control"
              href={IDENTITY.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé
            </a>

            <button
              type="button"
              className="control"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              className="control menu-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close section menu' : 'Open section menu'}
            >
              {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="drawer">
          <div className="shell">
            {NAV.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="drawer__link"
                onClick={(e) => {
                  e.preventDefault();
                  go(section.id);
                }}
              >
                <span className="drawer__num">{section.index}</span>
                {section.label}
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.25}
                  style={{ marginLeft: 'auto', color: 'var(--ink-3)' }}
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}