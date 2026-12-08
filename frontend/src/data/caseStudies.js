/**
 * Ordered case studies. This is editorial content, not synced data — each
 * entry is a claim about how a system works, so it lives in the repo and is
 * reviewed like the systems it describes.
 *
 * `schematic` selects a diagram in components/Schematics.jsx.
 */

export const GITHUB_PROFILE = 'https://github.com/Vedant-Git-dev';

export const CASE_STUDIES = [
  {
    id: 'aether',
    index: '01',
    name: 'Aether',
    category: 'Agent governance',
    role: 'Deterministic policy and audit engine',
    problem:
      'Handing an assistant write access means trusting a language model with irreversible actions — sending, deleting, paying. Most agent frameworks answer this by putting the model back in the loop to check its own work, which is not a check at all.',
    mechanism:
      'Aether removes the model from the decision path. Deterministic rules match tool names and parameters before anything executes. Reads proceed on their own; writes, sends and deletes pause for one-tap approval before anything runs. Every decision is appended to a SHA-256 hash chain and can be re-verified at /verify.',
    evidence: [
      'Policy evaluation happens outside the inference path — no model sits between a proposal and a verdict',
      'One-tap approval for writes, with the proposed payload shown before sign-off',
      'Append-only SHA-256 chain, integrity-checkable end to end rather than spot-checked',
      'Cross-app memory deduplication over native integrations and MCP servers',
    ],
    stack: ['Python', 'MCP', 'Policy engine', 'SHA-256 chain'],
    trace: ['model proposes', 'policy gate', 'hash chain'],
    schematic: 'policy-gate',
    links: {
      code: 'https://github.com/Vedant-Git-dev/Aether',
    },
    status: 'Open source',
  },
  {
    id: 'archforge',
    index: '02',
    name: 'ArchForge Optimizer',
    category: 'Agent meta-layer',
    role: 'Self-improving multi-agent optimisation loop',
    problem:
      'Multi-agent systems are usually tuned by intuition. Someone rewrites a prompt, runs a handful of examples, and declares the new version better. Nothing records what changed, what improved, or against what.',
    mechanism:
      'ArchForge wraps an existing graph through TracingMiddleware without touching live runtime state. Each cycle reads judge scores and step traces, then proposes exactly one atomic change — a prompt, a knob, a node connection, or the model itself. Candidates run against a held-out suite with R repeats, and Gatekeeper promotes only when the mean score improves by at least τ.',
    evidence: [
      'Published on PyPI — pip install archforge-optimizer',
      'Immutable, content-addressed spec and trace stores, so every promotion is reproducible',
      'Auto-promotes safe edits and queues structural changes for human review',
      'Verified end to end on LangGraph, Groq, Gemini and OpenTelemetry',
    ],
    stack: ['Python', 'LangGraph', 'OpenTelemetry', 'LLM-as-Judge', 'PyPI'],
    trace: ['candidate spec', 'Δscore ≥ τ', 'promoted'],
    schematic: 'pec-loop',
    links: {
      code: 'https://github.com/Vedant-Git-dev/archforge-optimizer',
      package: 'https://pypi.org/project/archforge-optimizer/',
    },
    status: 'Published',
  },
  {
    id: 'aede',
    index: '03',
    name: 'AEDE',
    category: 'LLM infrastructure',
    role: 'Adaptive evidence distillation engine',
    problem:
      'Retrieval-augmented systems spend most of their context budget on redundant chunks. Frontier calls get expensive, and the evidence that actually decides the answer gets buried under the evidence that merely mentions it.',
    mechanism:
      'AEDE routes each query through LangGraph between three paths: direct answer, plain retrieval, and multi-stage distillation. Distillation extracts claims, measures how well each is covered, and compresses the payload before reasoning — keeping source citations attached instead of discarding them with the tokens.',
    evidence: [
      '42–84% token reduction across a 50-question benchmark suite',
      '90% answer-quality retention with source citations preserved',
      'Complexity-based routing between direct, retrieved and distilled paths',
      'FastAPI and ChromaDB pipeline behind a Next.js interface',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'ChromaDB', 'Sentence Transformers', 'Next.js'],
    trace: ['raw retrieval', 'distillation', 'cited payload'],
    schematic: 'distillation',
    links: {
      code: 'https://github.com/Vedant-Git-dev/AdaptiveEvidenceDistillationEngine',
    },
    status: 'Open source',
  },
  {
    id: 'geovision',
    index: '04',
    name: 'GeoVision',
    category: 'Geospatial AI',
    role: 'Satellite change-detection pipeline',
    problem:
      'Subtracting one satellite pass from another flags seasons, cloud cover and sensor drift as "change". Most of what a naive difference map reports never happened.',
    mechanism:
      'GeoVision composites Sentinel-2 imagery, reads Dynamic World land-cover probabilities, and passes every candidate through three gates in series: a confidence threshold, a probability-surge check, and spectral cross-validation with NDVI and NDWI. Only transitions that survive all three are reported — then explained in natural language over an interactive map.',
    evidence: [
      'Five-stage ingestion and compositing pipeline on Google Earth Engine',
      'Three-gate validation suppresses pixel-difference false positives before reporting',
      'Spectral cross-validation using NDVI and NDWI indices',
      'Streamed natural-language querying over a Leaflet map',
    ],
    stack: ['Python', 'Google Earth Engine', 'Sentinel-2', 'Flask', 'Leaflet', 'Groq'],
    trace: ['pixel delta', 'three gates', 'reported change'],
    schematic: 'three-gate',
    links: {
      code: 'https://github.com/Vedant-Git-dev/GeoVision',
    },
    status: 'Open source',
  },
  {
    id: 'radiantai',
    index: '05',
    name: 'RadiantAI',
    category: 'Clinical AI',
    role: 'Uncertainty-aware radiology assistant',
    problem:
      'In screening, a confident wrong answer is worse than an uncertain one — and a binary classifier produces both with exactly the same fluency. Accuracy is the wrong objective when the cost of missing a case dominates.',
    mechanism:
      'EfficientNetB0 inference on chest radiographs, then clinically calibrated precision-recall thresholds split studies into normal, indeterminate and high-risk. Uncertain predictions generate Grad-CAM heatmaps and structured guidance, and route to a clinician rather than resolving themselves.',
    evidence: [
      '~97% screening recall and ~0.78 AUC on unseen test splits',
      'Confidence-aware routing with human-in-the-loop escalation',
      'Grad-CAM generated selectively, only where a scan is uncertain',
      'Live Streamlit deployment behind MCP decision orchestration',
    ],
    stack: ['Python', 'TensorFlow', 'OpenCV', 'Grad-CAM', 'MCP', 'Streamlit'],
    trace: ['prediction', 'uncertainty band', 'escalation'],
    schematic: 'triage',
    links: {
      code: 'https://github.com/Vedant-Git-dev/RadiantAI',
      live: 'https://radiantai-jnle2pz7dedksseytcnncg.streamlit.app/',
    },
    status: 'Live',
  },
  {
    id: 'multiagentdebugger',
    index: '06',
    name: 'Multi-Agent Debugger',
    category: 'ML diagnostics',
    role: 'Multi-agent failure analysis',
    problem:
      'When a tabular model underperforms, the diagnosis is usually a hunch. Metrics, class balance, residual patterns and feature attribution each get read in isolation, and the fix that gets chosen is the one that was thought of first.',
    mechanism:
      'Six specialised diagnostic agents examine metrics, class balance, residual patterns and feature attribution independently. A synthesis agent then separates confirmed failure modes from suspected ones and ranks candidate fixes by expected impact, so the first fix tried is the one with the most evidence behind it.',
    evidence: [
      'Six specialised diagnostic agents for tabular classifiers',
      'Separates confirmed failure modes from suspected hypotheses',
      'Priority-ranked remediation grounded in error slices',
      'Interactive diagnostic report built with Streamlit',
    ],
    stack: ['Python', 'Scikit-learn', 'Streamlit', 'Multi-agent systems'],
    trace: ['six agents', 'synthesis', 'ranked fixes'],
    schematic: 'fan-in',
    links: {
      code: 'https://github.com/Vedant-Git-dev/MultiAgentDebugger',
    },
    status: 'Open source',
  },
];