import { useId } from 'react';
import { useScrollReveal } from '../hooks/useMotion';

/* ─────────────────────────────────────────────────────────────────────────
   Shared schematic primitives.
   Everything draws from the same vocabulary: 1px rules, squared-off nodes,
   condensed apparatus labels, and one rust gate that marks the decision.
   ───────────────────────────────────────────────────────────────────────── */

function Frame({ children, viewBox = '0 0 800 280', tall = false }) {
  const { ref, visible } = useScrollReveal({ threshold: 0.2 });
  const id = useId().replace(/[:]/g, '');
  const markerId = `arrow-${id}`;

  return (
    <div className="schematic-scroll">
      <svg
        ref={ref}
        viewBox={viewBox}
        className={`schematic ${tall ? 'schematic--tall' : ''} ${visible ? 'is-drawn' : ''}`}
        role="img"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L8 4 L0 8 z" className="sch-arrow" />
          </marker>
        </defs>
        <g style={{ '--marker': `url(#${markerId})` }}>
          {typeof children === 'function' ? children(markerId) : children}
        </g>
      </svg>
    </div>
  );
}

function Node({ x, y, w, h = 46, title, sub, accent = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        className={accent ? 'sch-node sch-node--accent' : 'sch-node'}
      />
      <text x={x + 12} y={y + 19} className="sch-title">
        {title}
      </text>
      {sub && (
        <text x={x + 12} y={y + 33} className="sch-sub">
          {sub}
        </text>
      )}
    </g>
  );
}

function Edge({ d, markerId, label, lx, ly, anchor = 'start', tone = 'plain' }) {
  return (
    <g>
      <path
        d={d}
        className={`sch-edge ${tone === 'accent' ? 'sch-edge--accent' : ''}`}
        markerEnd={`url(#${markerId})`}
      />
      {label && (
        <text x={lx} y={ly} textAnchor={anchor} className="sch-note">
          {label}
        </text>
      )}
    </g>
  );
}

function Tick({ x, y1, y2 }) {
  return <path d={`M${x} ${y1} L${x} ${y2}`} className="sch-tick" />;
}

function Rail({ x, y, w, label }) {
  return (
    <g>
      <path d={`M${x} ${y} H${x + w}`} className="sch-rail" />
      <text x={x} y={y + 15} className="sch-rail-label">
        {label}
      </text>
    </g>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   01 — Aether: the model proposes, deterministic rules decide.
   ───────────────────────────────────────────────────────────────────────── */

function PolicyGate({ markerId }) {
  return (
    <>
      <Node x={4} y={84} w={96} title="REQUEST" />
      <Node x={140} y={84} w={136} title="MODEL PROPOSES" sub="tool call + params" />
      <Node x={312} y={84} w={148} title="POLICY GATE" sub="deterministic rules" accent />

      <Edge d="M100 107 H136" markerId={markerId} />
      <Edge d="M276 107 H308" markerId={markerId} />

      {/* Branch out of the gate */}
      <path d="M460 107 H486 V52 H504" className="sch-edge" markerEnd={`url(#${markerId})`} />
      <path d="M460 107 H486 V174 H504" className="sch-edge" markerEnd={`url(#${markerId})`} />
      <text x="466" y="46" className="sch-note">read</text>
      <text x="466" y="168" className="sch-note">write</text>

      <Node x={504} y={30} w={176} title="EXECUTE" sub="reads pass through" />
      <Node x={504} y={152} w={128} title="HOLD" sub="await approval" />

      <Edge d="M632 174 H660" markerId={markerId} />
      <Node x={660} y={152} w={116} title="APPROVE" sub="one tap" accent />

      {/* Everything lands in the chain */}
      <Rail
        x={4}
        y={236}
        w={792}
        label="SHA-256 HASH-CHAINED AUDIT LOG · APPEND-ONLY · VERIFIED AT /VERIFY"
      />
      <Tick x={52} y1={130} y2={236} />
      <Tick x={208} y1={130} y2={236} />
      <Tick x={386} y1={130} y2={236} />
      <path d="M680 74 H786 V236" className="sch-tick" />
      <Tick x={718} y1={196} y2={236} />
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   02 — ArchForge: one change per cycle, promoted only on margin.
   ───────────────────────────────────────────────────────────────────────── */

function PecLoop({ markerId }) {
  return (
    <>
      <Node x={16} y={76} w={148} title="INSPECT" sub="judge scores · traces" />
      <Node x={200} y={76} w={148} title="PROPOSE" sub="one atomic spec Δ" />
      <Node x={384} y={76} w={148} title="EVALUATE" sub="held-out · R repeats" />
      <Node x={568} y={76} w={156} title="GATEKEEPER" sub="Δscore ≥ τ" accent />

      <Edge d="M164 99 H196" markerId={markerId} />
      <Edge d="M348 99 H380" markerId={markerId} />
      <Edge d="M532 99 H564" markerId={markerId} />

      {/* Promotion leaves the loop */}
      <Edge d="M724 92 H772 V40" markerId={markerId} />
      <text x="736" y="30" className="sch-note">promote</text>

      {/* Rejection returns to the next cycle */}
      <path
        d="M646 122 V204 H90 V122"
        className="sch-edge sch-edge--return"
        markerEnd={`url(#${markerId})`}
      />
      <text x="368" y="196" textAnchor="middle" className="sch-note">
        rejected — re-enter next cycle
      </text>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   03 — AEDE: compress the payload, keep the citations.
   ───────────────────────────────────────────────────────────────────────── */

const FUNNEL = [
  { y: 36, w: 760, title: 'RETRIEVED CHUNKS', sub: 'raw retrieval payload' },
  { y: 104, w: 540, title: 'EXTRACTED CLAIMS', sub: 'claims isolated from prose' },
  { y: 172, w: 372, title: 'COVERAGE SCORED', sub: 'claims measured against evidence' },
  { y: 240, w: 236, title: 'DISTILLED PAYLOAD', sub: 'citations retained' },
];

function Distillation() {
  return (
    <>
      {FUNNEL.map((step) => (
        <g key={step.title}>
          <rect
            x="16"
            y={step.y}
            width={step.w}
            height="44"
            rx="2"
            className="sch-node"
          />
          <text x="28" y={step.y + 19} className="sch-title">
            {step.title}
          </text>
          <text x="28" y={step.y + 33} className="sch-sub">
            {step.sub}
          </text>
        </g>
      ))}

      {/* Compression annotation, set beside the narrowest bar */}
      <text x="274" y="264" className="sch-note">42–84% fewer tokens</text>
      <text x="274" y="280" className="sch-note">answer quality held at 90%</text>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   04 — GeoVision: three gates in series, or it is not reported.
   ───────────────────────────────────────────────────────────────────────── */

function ThreeGate({ markerId }) {
  return (
    <>
      <Node x={8} y={80} w={112} title="CANDIDATE" sub="pixel delta" />
      <Node x={152} y={80} w={140} title="GATE 01" sub="confidence ≥ θ" accent />
      <Node x={324} y={80} w={140} title="GATE 02" sub="probability surge" accent />
      <Node x={496} y={80} w={140} title="GATE 03" sub="NDVI · NDWI" accent />
      <Node x={668} y={80} w={124} title="REPORT" sub="plain language" />

      <Edge d="M120 103 H148" markerId={markerId} />
      <Edge d="M292 103 H320" markerId={markerId} />
      <Edge d="M464 103 H492" markerId={markerId} />
      <Edge d="M636 103 H664" markerId={markerId} />

      <Rail x={8} y={220} w={784} label="SUPPRESSED — FALSE POSITIVE NOT REPORTED" />
      <path d="M222 126 V220" className="sch-tick" />
      <path d="M394 126 V220" className="sch-tick" />
      <path d="M566 126 V220" className="sch-tick" />
      <text x="228" y="140" className="sch-note">fail</text>
      <text x="400" y="140" className="sch-note">fail</text>
      <text x="572" y="140" className="sch-note">fail</text>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   05 — RadiantAI: calibrated bands, and uncertainty escalates.
   ───────────────────────────────────────────────────────────────────────── */

function Triage({ markerId }) {
  return (
    <>
      <Node x={16} y={108} w={136} title="CHEST X-RAY" sub="EfficientNetB0" />
      <Node x={192} y={108} w={144} title="CALIBRATED" sub="PR thresholds" accent />

      <Node x={420} y={28} w={240} title="NORMAL" sub="no escalation" />
      <Node x={420} y={108} w={240} title="INDETERMINATE" sub="Grad-CAM · clinician review" accent />
      <Node x={420} y={188} w={240} title="HIGH RISK" sub="escalate immediately" />

      <Edge d="M152 131 H188" markerId={markerId} />
      <path d="M336 131 H388 V50 H416" className="sch-edge" markerEnd={`url(#${markerId})`} />
      <path d="M336 131 H416" className="sch-edge" markerEnd={`url(#${markerId})`} />
      <path d="M336 131 H388 V210 H416" className="sch-edge" markerEnd={`url(#${markerId})`} />

      <text x="380" y="44" textAnchor="end" className="sch-note">p &gt; high</text>
      <text x="380" y="124" textAnchor="end" className="sch-note">band</text>
      <text x="380" y="204" textAnchor="end" className="sch-note">p &lt; low</text>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   06 — Multi-Agent Debugger: six readings, one ranked answer.
   ───────────────────────────────────────────────────────────────────────── */

const AGENTS = [
  'METRICS',
  'CLASS BALANCE',
  'RESIDUALS',
  'ATTRIBUTION',
  'ERROR SLICES',
  'CALIBRATION',
];

function FanIn({ markerId }) {
  return (
    <>
      {AGENTS.map((agent, i) => {
        const y = 24 + i * 42;
        return (
          <g key={agent}>
            <rect x="8" y={y} width="148" height="32" rx="2" className="sch-node" />
            <text x="20" y={y + 20} className="sch-title">
              {agent}
            </text>
            <path d={`M156 ${y + 16} H232 V145 H292`} className="sch-edge" markerEnd={`url(#${markerId})`} />
          </g>
        );
      })}

      <Node x={292} y={112} w={184} h={66} title="SYNTHESIS" sub="confirmed vs suspected" accent />

      <Node x={556} y={48} w={236} title="CONFIRMED CAUSES" sub="ranked by expected impact" />
      <Node x={556} y={164} w={236} title="SUSPECTED" sub="flagged, not asserted" />

      <path d="M476 132 H516 V70 H552" className="sch-edge" markerEnd={`url(#${markerId})`} />
      <path d="M476 158 H516 V186 H552" className="sch-edge" markerEnd={`url(#${markerId})`} />
    </>
  );
}

const DIAGRAMS = {
  'policy-gate': PolicyGate,
  'pec-loop': PecLoop,
  distillation: Distillation,
  'three-gate': ThreeGate,
  triage: Triage,
  'fan-in': FanIn,
};

const VIEWBOXES = {
  'policy-gate': '0 0 800 280',
  'pec-loop': '0 0 800 240',
  distillation: '0 0 800 300',
  'three-gate': '0 0 800 260',
  triage: '0 0 800 260',
  'fan-in': '0 0 800 300',
};

export default function Schematic({ type }) {
  const Diagram = DIAGRAMS[type];
  if (!Diagram) return null;

  return (
    <Frame viewBox={VIEWBOXES[type]}>
      {(markerId) => <Diagram markerId={markerId} />}
    </Frame>
  );
}