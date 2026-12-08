export default function ProjectBlueprint({ type = 'generic', language }) {
  return (
    <div className="relative h-44 w-full bg-deep border-b border-hairline overflow-hidden select-none">
      {/* Calm Swiss-editorial plate composition with quiet hover choreography */}
      <div className="h-full w-full flex items-center justify-center p-5">
        {type === 'policy-gate' && (
          <div className="plate-layer w-full max-w-[340px] rounded-xl bg-card border border-hairline p-4 flex items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="text-[11px] font-mono text-muted">Action check</div>
              <div className="text-[13px] font-medium text-ink truncate">
                Send reply to Sam
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="px-2.5 py-1 rounded-md bg-raised border border-hairline text-[11px] font-medium text-secondary">
                Hold
              </span>
              <span className="px-2.5 py-1 rounded-md bg-accent text-accent-ink text-[11px] font-medium transition-transform duration-200 ease-craft group-hover:translate-x-[1px]">
                Approve
              </span>
            </div>
          </div>
        )}

        {type === 'pec-loop' && (
          <svg
            viewBox="0 0 320 110"
            className="plate-layer w-full max-w-[300px] h-auto"
            fill="none"
            aria-hidden="true"
          >
            <rect x="8" y="10" width="304" height="90" rx="12" fill="var(--bg-card)" stroke="var(--border-hairline)" />
            <path d="M36 78 C90 76, 130 62, 175 52 C215 44, 248 34, 284 28" className="plate-curve" stroke="var(--border-strong)" strokeWidth="1.5" />
            <path d="M36 78 C92 70, 134 50, 178 42 C216 35, 250 26, 284 22" stroke="var(--accent)" strokeWidth="2" />
            <circle cx="178" cy="42" r="3.5" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="284" cy="22" r="4" fill="var(--accent)" />
            <text x="36" y="30" fill="var(--text-muted)" fontSize="10" fontFamily="DM Sans, sans-serif">Evaluated spec promotion</text>
            <text x="206" y="80" fill="var(--accent-text)" fontSize="10" fontFamily="JetBrains Mono, monospace">Δ score ≥ τ</text>
          </svg>
        )}

        {type === 'geospatial' && (
          <svg
            viewBox="0 0 320 110"
            className="plate-layer w-full max-w-[300px] h-auto"
            fill="none"
            aria-hidden="true"
          >
            <rect x="8" y="10" width="304" height="90" rx="12" fill="var(--bg-card)" stroke="var(--border-hairline)" />
            <path d="M28 74 C72 60, 118 82, 168 58 C210 38, 252 54, 292 34" stroke="var(--border-strong)" strokeWidth="1.25" />
            <path d="M28 86 C80 72, 130 90, 182 68 C222 50, 260 66, 292 48" stroke="var(--border-hairline)" strokeWidth="1.25" />
            <circle cx="196" cy="48" r="14" className="plate-ring" stroke="var(--accent)" strokeWidth="1.25" fill="var(--bg-card)" />
            <circle cx="196" cy="48" r="3.5" fill="var(--accent)" />
            <text x="28" y="34" fill="var(--text-secondary)" fontSize="10.5" fontFamily="DM Sans, sans-serif">Sentinel-2 · Land-cover shift</text>
          </svg>
        )}

        {type === 'distillation' && (
          <div className="plate-layer w-full max-w-[300px] rounded-xl bg-card border border-hairline p-4 flex items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="plate-bar plate-bar-1 h-2 w-full rounded-full bg-raised" />
              <div className="plate-bar plate-bar-2 h-2 w-4/5 rounded-full bg-raised" />
              <div className="plate-bar plate-bar-3 h-2 w-3/5 rounded-full bg-raised" />
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-serif text-[26px] leading-none text-accent-text tabular-nums">
                −84%
              </div>
              <div className="text-[11px] text-muted mt-1">context distilled</div>
            </div>
          </div>
        )}

        {type === 'debugger' && (
          <div className="plate-layer w-full max-w-[300px] rounded-xl bg-card border border-hairline p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] text-muted">
              <span>Diagnostic synthesis</span>
              <span className="font-mono text-accent-text">6 agents</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Metrics', 'Data slice', 'Features'].map((label, idx) => (
                <div
                  key={label}
                  style={{ transitionDelay: `${idx * 35}ms` }}
                  className="rounded-lg bg-raised px-2 py-2 text-center text-[11px] font-medium text-secondary transition-transform duration-200 ease-craft group-hover:-translate-y-[1px]"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'clinical' && (
          <div className="plate-layer w-full max-w-[300px] rounded-xl bg-card border border-hairline p-4 flex items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[11px] text-muted">Clinical triage</div>
              <div className="text-[13px] font-medium text-ink">
                Uncertain scan routed
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-raised border border-[var(--accent-border)] font-mono text-[11px] text-accent-text flex-shrink-0 transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-ink">
              Grad-CAM
            </span>
          </div>
        )}

        {type === 'generic' && (
          <div className="plate-layer w-full max-w-[300px] rounded-xl bg-card border border-hairline p-4 text-center">
            <div className="text-[13px] font-medium text-ink">
              github.com/Vedant-Git-dev
            </div>
            <div className="text-[12px] text-muted mt-0.5">
              {language || 'Pinned repository'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
