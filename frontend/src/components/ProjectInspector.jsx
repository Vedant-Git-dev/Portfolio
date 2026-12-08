import { useEffect } from 'react';
import { ArrowUpRight, Check, ExternalLink, Github, Star, X } from 'lucide-react';
import ProjectBlueprint from './ProjectBlueprint';

export default function ProjectInspector({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
    >
      {/* Backdrop */}
      <div
        className="animate-modal-backdrop absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="animate-modal-panel relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-card border border-strong">
        {/* Top bar */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-card/95 backdrop-blur-sm border-b border-hairline flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="font-mono text-[12px] text-accent-text">
              {project.category}
            </div>
            <h3
              id="inspector-title"
              className="font-serif text-[26px] font-normal tracking-[-0.015em] text-ink truncate"
            >
              {project.displayTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg bg-raised border border-hairline hover:border-strong text-secondary hover:text-ink inline-flex items-center justify-center flex-shrink-0 btn-press"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Schematic preview */}
        <ProjectBlueprint type={project.blueprint} language={project.language} />

        {/* Body */}
        <div className="p-6 space-y-6 text-left">
          <div className="flex flex-wrap items-center gap-4 text-[13px] font-mono text-muted">
            {project.language && <span>{project.language}</span>}
            {typeof project.stars === 'number' && (
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5" strokeWidth={1.5} />
                {project.stars} stars
              </span>
            )}
            <span>{project.role}</span>
          </div>

          <div className="space-y-2">
            <h4 className="text-[13px] font-mono text-muted">Architecture</h4>
            <p className="text-[15px] leading-[1.7] text-secondary">
              {project.architecture}
            </p>
          </div>

          {project.highlights?.length > 0 && (
            <div className="space-y-3 bg-deep border border-hairline rounded-xl p-4">
              <h4 className="text-[13px] font-mono text-muted">Key outcomes</h4>
              <ul className="space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] text-ink">
                    <Check
                      className="w-4 h-4 text-accent-text flex-shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.tech?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-[13px] font-mono text-muted">Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-raised border border-hairline font-mono text-[12px] text-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-3">
            <a
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-10 px-4 rounded-lg text-[14px] font-medium inline-flex items-center gap-2 btn-press"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-fg)',
              }}
            >
              <Github className="w-4 h-4" strokeWidth={1.5} />
              <span>View repository</span>
              <ArrowUpRight className="w-4 h-4 icon-shift-ne" strokeWidth={1.5} />
            </a>

            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-10 px-4 rounded-lg text-[14px] font-medium bg-raised border border-hairline hover:border-strong text-ink inline-flex items-center gap-2 btn-press"
              >
                <ExternalLink className="w-4 h-4 icon-shift-ne" strokeWidth={1.5} />
                <span>Live app</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
