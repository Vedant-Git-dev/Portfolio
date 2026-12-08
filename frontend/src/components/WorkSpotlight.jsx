import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Globe, MapPin, Pause, Play, ShieldCheck, Stethoscope } from 'lucide-react';

const STORIES = [
  {
    id: 'aether',
    label: 'Aether',
    icon: ShieldCheck,
    eyebrow: 'Personal AI assistant',
    headline: 'An assistant you can trust with real tasks',
    story:
      'Most AI assistants are stuck in read-only mode because handing over write access feels risky. Aether runs everyday reads automatically, and pauses with a single confirmation whenever an action sends, edits, or deletes something.',
    scenarioLabel: 'In everyday use',
    prompt: '“Reply to Sam and confirm our meeting for Friday at 10:00.”',
    outcome: 'Drafts the reply, asks you once before sending, and keeps a clear record.',
    fact: 'Human stays in the loop',
    repoUrl: 'https://github.com/Vedant-Git-dev/Aether',
  },
  {
    id: 'radiant',
    label: 'RadiantAI',
    icon: Stethoscope,
    eyebrow: 'Clinical screening aid',
    headline: 'Knowing when a model should ask a doctor',
    story:
      'In medical screening, a confident wrong answer is dangerous. RadiantAI prioritizes high sensitivity on chest X-rays and highlights the relevant region for a clinician whenever a scan falls into the uncertain band.',
    scenarioLabel: 'Built for safe triage',
    prompt: '97% screening recall across unseen chest radiographs.',
    outcome: 'Borderline cases route directly to clinician review with visual context.',
    fact: 'Selective explainability',
    repoUrl: 'https://github.com/Vedant-Git-dev/RadiantAI',
  },
  {
    id: 'geovision',
    label: 'GeoVision',
    icon: Globe,
    eyebrow: 'Earth observation',
    headline: 'Plain-language answers from satellite orbit',
    story:
      'Satellite data is usually locked inside specialist GIS tools. GeoVision lets anyone ask how forests, water bodies, or urban edges shifted over time—filtering seasonal noise before explaining what actually changed.',
    scenarioLabel: 'From imagery to clarity',
    prompt: '“Did tree cover around this watershed drop between 2021 and 2025?”',
    outcome: 'Cross-checks imagery across multiple indices before writing the summary.',
    fact: 'Interactive map & analysis',
    repoUrl: 'https://github.com/Vedant-Git-dev/GeoVision',
  },
];

export default function WorkSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const cardRef = useRef(null);

  const story = STORIES[activeIndex];
  const StoryIcon = story.icon;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORIES.length);
    }, 4400);
    return () => clearInterval(id);
  }, [playing, inView, activeIndex]);

  return (
    <div
      ref={cardRef}
      className="surface-card rounded-2xl overflow-hidden text-left w-full max-w-full"
      aria-label="Project field notes"
    >
      {/* Profile header */}
      <div className="p-5 sm:p-6 border-b border-hairline flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src="https://github.com/Vedant-Git-dev.png"
            alt="Vedant Pardeshi"
            width={44}
            height={44}
            className="w-11 h-11 rounded-full object-cover border border-strong flex-shrink-0 bg-raised"
          />
          <div className="min-w-0">
            <div className="text-[15px] font-medium text-ink truncate">
              Field notes · Selected work
            </div>
            <div className="flex items-center gap-1.5 text-[13px] text-secondary truncate">
              <MapPin className="w-3.5 h-3.5 text-muted flex-shrink-0" strokeWidth={1.5} />
              <span className="truncate">Rajarambapu Institute · Rank 1 in AI/ML</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause story rotation' : 'Resume story rotation'}
          title={playing ? 'Pause rotation' : 'Play rotation'}
          className="w-8 h-8 rounded-lg border border-hairline bg-raised hover:border-strong text-secondary hover:text-ink inline-flex items-center justify-center flex-shrink-0 btn-press"
        >
          {playing ? (
            <Pause className="w-3.5 h-3.5" strokeWidth={1.5} />
          ) : (
            <Play className="w-3.5 h-3.5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Story switcher bar */}
      <div className="relative px-5 sm:px-6 py-3 bg-deep border-b border-hairline flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured stories">
          {STORIES.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setPlaying(false);
                }}
                className={`h-8 px-3 rounded-lg text-[13px] font-medium transition-colors duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-card text-accent-text border border-hairline'
                    : 'text-secondary hover:text-ink border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] text-muted tabular-nums flex-shrink-0">
          {String(activeIndex + 1).padStart(2, '0')} / {String(STORIES.length).padStart(2, '0')}
        </span>

        {playing && inView && (
          <div
            key={`${story.id}-${activeIndex}`}
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent animate-step-progress"
          />
        )}
      </div>

      {/* Story content */}
      <div key={story.id} className="p-5 sm:p-6 space-y-5 animate-story-swap">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent-text">
            <StoryIcon className="w-4 h-4" strokeWidth={1.5} />
            <span>{story.eyebrow}</span>
          </div>
          <h2 className="font-serif text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] leading-[1.12] text-ink">
            {story.headline}
          </h2>
          <p className="text-[14px] sm:text-[15px] leading-[1.65] text-secondary">
            {story.story}
          </p>
        </div>

        {/* Human scenario callout */}
        <div className="rounded-xl p-4 bg-deep border border-hairline space-y-2">
          <div className="text-[12px] font-medium text-muted">
            {story.scenarioLabel}
          </div>
          <p className="text-[14px] font-medium text-ink leading-[1.5]">
            {story.prompt}
          </p>
          <div className="flex items-start gap-2 pt-1 text-[13px] text-secondary">
            <Check className="w-4 h-4 text-accent-text flex-shrink-0 mt-0.5" strokeWidth={1.5} />
            <span>{story.outcome}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 sm:px-6 py-3.5 border-t border-hairline bg-deep flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] text-muted">{story.fact}</span>
        <a
          href={story.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-[13px] font-medium text-accent-text hover:underline"
        >
          <span>Explore {story.label}</span>
          <ArrowUpRight className="w-3.5 h-3.5 icon-shift-ne" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
