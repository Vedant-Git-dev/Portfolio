import { Moon, Sun } from 'lucide-react';
import Reveal from './Reveal';

export default function Footer({ theme, onToggleTheme }) {
  return (
    <footer className="py-12 px-6 border-t border-hairline bg-deep">
      <Reveal className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="text-left">
          <div className="text-[15px] font-medium text-ink">Vedant Pardeshi</div>
          <p className="text-[13px] text-muted mt-1">
            AI/ML &amp; Agentic Systems Engineer · Pune, India
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[13px] text-secondary">
          <a href="#home" className="link-underline hover:text-ink transition-colors duration-150">
            Home
          </a>
          <a href="#about" className="link-underline hover:text-ink transition-colors duration-150">
            About
          </a>
          <a href="#projects" className="link-underline hover:text-ink transition-colors duration-150">
            Projects
          </a>
          <a href="#skills" className="link-underline hover:text-ink transition-colors duration-150">
            Skills
          </a>
          <a
            href="mailto:vedantpardeshi26@gmail.com"
            className="link-underline hover:text-ink transition-colors duration-150"
          >
            Email
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="h-8 px-3 rounded-lg bg-card border border-hairline hover:border-strong text-[12px] font-mono text-secondary hover:text-ink inline-flex items-center gap-1.5 btn-press"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Dark</span>
              </>
            )}
          </button>
          <span className="font-mono text-[12px] text-muted tabular-nums">
            © 2026
          </span>
        </div>
      </Reveal>
    </footer>
  );
}
