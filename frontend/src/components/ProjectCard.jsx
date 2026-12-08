import { ArrowUpRight, ChevronRight, ExternalLink, Github, Star } from 'lucide-react';
import ProjectBlueprint from './ProjectBlueprint';

export default function ProjectCard({ project, index, onInspect }) {
  return (
    <article className="group surface-card rounded-2xl overflow-hidden flex flex-col h-full text-left">
      <ProjectBlueprint type={project.blueprint} language={project.language} />

      <div className="p-6 flex flex-col flex-1">
        {/* Top meta */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[12px] text-accent-text tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-[13px] text-muted truncate">{project.category}</span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[12px] text-muted flex-shrink-0">
            {project.language && <span>{project.language}</span>}
            {typeof project.stars === 'number' && (
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5" strokeWidth={1.5} />
                {project.stars}
              </span>
            )}
          </div>
        </div>

        {/* Title + Role */}
        <h3 className="font-serif text-[26px] font-normal tracking-[-0.015em] leading-[1.15] text-ink">
          {project.displayTitle}
        </h3>
        <p className="text-[13px] text-muted mt-1 mb-3">{project.role}</p>

        {/* Summary */}
        <p className="text-[14px] leading-[1.65] text-secondary mb-5 flex-1">
          {project.summary}
        </p>

        {/* Tech tags */}
        {project.tech?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.slice(0, 4).map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-md bg-raised border border-hairline font-mono text-[12px] text-secondary transition-colors duration-150 group-hover:border-strong"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Footer actions */}
        <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="h-9 px-3 -ml-3 rounded-lg text-[13px] font-medium text-ink hover:bg-raised inline-flex items-center gap-1.5 btn-press"
          >
            <span>Read details</span>
            <ChevronRight className="w-4 h-4 text-muted icon-shift-right" strokeWidth={1.5} />
          </button>

          <div className="flex items-center gap-2">
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live app for ${project.displayTitle}`}
                className="h-9 px-3 rounded-lg bg-raised border border-hairline hover:border-strong text-[13px] font-medium text-secondary hover:text-ink inline-flex items-center gap-1.5 btn-press"
              >
                <ExternalLink className="w-3.5 h-3.5 icon-shift-ne" strokeWidth={1.5} />
                <span>Live</span>
              </a>
            )}
            <a
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.displayTitle} on GitHub`}
              className="h-9 px-3 rounded-lg bg-raised border border-hairline hover:border-strong text-[13px] font-medium text-ink inline-flex items-center gap-1.5 btn-press"
            >
              <Github className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
              <span>Code</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted icon-shift-ne" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
