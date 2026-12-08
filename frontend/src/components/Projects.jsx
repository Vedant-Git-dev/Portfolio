import { useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { usePinnedRepos } from '../hooks/usePinnedRepos';
import ProjectCard from './ProjectCard';
import ProjectInspector from './ProjectInspector';
import Reveal from './Reveal';

export default function Projects() {
  const { repos, syncState, refresh } = usePinnedRepos();
  const [selectedProject, setSelectedProject] = useState(null);

  const syncLabel =
    syncState === 'live'
      ? `Synced from GitHub · ${repos.length} pinned`
      : syncState === 'syncing'
      ? 'Syncing pinned repositories…'
      : `GitHub snapshot · ${repos.length} pinned`;

  return (
    <section id="projects" className="scroll-mt-16 py-24 sm:py-32 px-6 border-t border-hairline">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] text-accent-text mb-3">
              Pinned repositories
            </p>
            <h2 className="font-serif text-[34px] sm:text-[44px] font-normal tracking-[-0.02em] leading-[1.08] text-ink">
              Selected work from GitHub
            </h2>
          </div>

          {/* Subtle sync status */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-card border border-hairline text-[12px] text-secondary tabular-nums">
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                  syncState === 'live'
                    ? 'bg-accent'
                    : 'bg-[var(--text-muted)]'
                }`}
                aria-hidden="true"
              />
              <span>{syncLabel}</span>
            </span>
            <button
              type="button"
              onClick={refresh}
              disabled={syncState === 'syncing'}
              aria-label="Refresh pinned repositories from GitHub"
              title="Refresh pinned repositories"
              className="w-9 h-9 rounded-lg bg-card border border-hairline hover:border-strong text-secondary hover:text-ink inline-flex items-center justify-center btn-press disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${syncState === 'syncing' ? 'animate-spin' : ''}`}
                strokeWidth={1.5}
              />
            </button>
          </div>
        </Reveal>

        {/* Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {repos.map((project, index) => (
            <Reveal
              key={project.name}
              delay={(index % 2) * 80}
              className="h-full"
            >
              <ProjectCard
                project={project}
                index={index}
                onInspect={setSelectedProject}
              />
            </Reveal>
          ))}
        </div>

        {/* Explore all */}
        <Reveal delay={60} className="flex justify-start">
          <a
            href="https://github.com/Vedant-Git-dev?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group h-11 px-5 rounded-lg bg-card border border-hairline hover:border-strong text-[14px] font-medium text-ink inline-flex items-center gap-2 btn-press"
          >
            <span>Explore all repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4 text-muted icon-shift-ne" strokeWidth={1.5} />
          </a>
        </Reveal>
      </div>

      <ProjectInspector
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
