export const GITHUB_USERNAME = 'Vedant-Git-dev';

/**
 * Verified architectural metadata for Vedant's pinned repositories.
 * Live order, stars, descriptions, languages, and URLs are automatically
 * synced from github.com/Vedant-Git-dev via /api/pinned-repos.
 */
export const REPO_METADATA = {
  aether: {
    displayTitle: 'Aether',
    category: 'Agent governance',
    role: 'Deterministic policy & audit engine',
    blueprint: 'policy-gate',
    summary:
      'Self-hosted personal AI agent you can grant write access to because deterministic policy rules decide before execution and every action is recorded in a SHA-256 hash-chained log.',
    architecture:
      'Connects to external apps via native integrations and MCP servers. Before any tool executes, deterministic regex policy rules evaluate tool names and parameters—no LLM sits in the decision path. Reads proceed immediately; writes, sends, and deletes pause for one-tap approval on Telegram, Discord, or the web panel, committing each decision to an append-only SHA-256 chain verified via /verify.',
    highlights: [
      'Deterministic policy engine outside the LLM inference path',
      'One-tap write approvals across Telegram, Discord, and web UI',
      'SHA-256 hash-chained audit trail with /verify integrity check',
      'Cross-app memory deduplication and MCP server support',
    ],
    tech: ['Python', 'MCP', 'SHA-256 Audit', 'Telegram / Discord', 'Policy Engine'],
  },
  'archforge-optimizer': {
    displayTitle: 'ArchForge Optimizer',
    category: 'Agent meta-layer',
    role: 'Self-improving MAS optimization loop',
    blueprint: 'pec-loop',
    summary:
      'An optimization meta-layer over multi-agent systems that inspects execution traces, proposes one targeted spec change per cycle, and promotes candidates only when they beat the incumbent by margin τ.',
    architecture:
      'Wraps existing multi-agent graphs via TracingMiddleware without mutating live runtime state. Each P-E-C cycle inspects judge scores and step traces, proposes a single atomic Spec mutation (prompt, knob, node wiring, or model), evaluates against a held-out suite with R repeats, and promotes through Gatekeeper only when mean score improves by at least τ.',
    highlights: [
      'Published on PyPI (pip install archforge-optimizer)',
      'Immutable, content-addressed SpecStore & TraceStore',
      'Hybrid autonomy: auto-promotes safe edits, queues structural changes',
      'Verified end-to-end on LangGraph, Groq, Gemini, and OpenTelemetry',
    ],
    tech: ['Python', 'LangGraph', 'OpenTelemetry', 'LLM-as-Judge', 'PyPI'],
  },
  geovision: {
    displayTitle: 'GeoVision',
    category: 'Geospatial AI',
    role: 'Satellite change-detection pipeline',
    blueprint: 'geospatial',
    summary:
      'Satellite intelligence web application that analyzes Sentinel-2 imagery and land-cover probabilities to detect genuine environmental transitions and answer natural-language queries.',
    architecture:
      'Combines Google Earth Engine, Sentinel-2 composites, and Dynamic World land-cover probabilities inside a three-gate validation pipeline. Uses confidence thresholds, probability-surge checks, and spectral NDVI/NDWI cross-validation to suppress false positives before streaming natural-language explanations over an interactive Leaflet map.',
    highlights: [
      '5-stage satellite ingestion and composite pipeline',
      'Three-gate validation reducing pixel-difference false positives',
      'Spectral cross-validation using NDVI and NDWI indices',
      'Interactive Leaflet map with streamed natural-language querying',
    ],
    tech: ['Python', 'Google Earth Engine', 'Sentinel-2', 'Flask', 'Leaflet', 'Groq'],
  },
  adaptiveevidencedistillationengine: {
    displayTitle: 'AEDE',
    category: 'LLM infrastructure',
    role: 'Adaptive evidence distillation engine',
    blueprint: 'distillation',
    summary:
      'Context optimization layer that extracts claims, evaluates evidence coverage, and distills retrieval payloads before frontier model reasoning—cutting token usage by 42–84%.',
    architecture:
      'Routes queries dynamically through LangGraph between direct answer, retrieval, and multi-stage evidence distillation. Instead of stuffing raw retrieved chunks into frontier contexts, AEDE filters redundancy and preserves traceable source citations across lightweight and frontier models.',
    highlights: [
      '42–84% token reduction across 50+ benchmark questions',
      '90% answer quality retention with preserved source citations',
      'Dynamic complexity-based routing in LangGraph',
      'Hybrid pipeline combining FastAPI, ChromaDB, and Next.js',
    ],
    tech: ['Python', 'FastAPI', 'LangGraph', 'ChromaDB', 'Sentence Transformers', 'Next.js'],
  },
  multiagentdebugger: {
    displayTitle: 'Multi-Agent Debugger',
    category: 'ML diagnostics',
    role: 'Multi-agent model failure analysis',
    blueprint: 'debugger',
    summary:
      'Multi-agent diagnostic framework that inspects classification metrics, dataset distributions, error slices, and feature importance to pinpoint why an ML model underperforms.',
    architecture:
      'After training a baseline classifier on tabular data, six specialized diagnostic agents evaluate metrics, class balance, residual patterns, and feature attribution independently. A synthesis agent separates confirmed root causes from suspected issues and ranks engineering fixes by expected impact.',
    highlights: [
      '6 specialized diagnostic agents for tabular ML classifiers',
      'Distinguishes confirmed failure modes from suspected hypotheses',
      'Priority-ranked remediation steps grounded in error slices',
      'Interactive diagnostic report UI built with Streamlit',
    ],
    tech: ['Python', 'Scikit-learn', 'Streamlit', 'Multi-Agent Systems', 'Rule Reasoning'],
  },
  radiantai: {
    displayTitle: 'RadiantAI',
    category: 'Clinical AI',
    role: 'Uncertainty-aware radiology assistant',
    blueprint: 'clinical',
    summary:
      'MCP-driven chest X-ray screening system built around sensitivity-first calibration and confidence-aware triage—triggering Grad-CAM visual explanations and human review on uncertain cases.',
    architecture:
      'Runs EfficientNetB0 inference on chest radiographs and applies clinically calibrated precision-recall thresholds to route studies into normal, indeterminate, or high-risk escalation paths. Uncertain predictions automatically generate Grad-CAM heatmaps and structured guidance for clinician review.',
    highlights: [
      '~97% screening recall and ~0.78 AUC on unseen test splits',
      'Confidence-aware routing with human-in-the-loop escalation',
      'Grad-CAM explainability triggered selectively on uncertain scans',
      'Live Streamlit deployment backed by MCP decision orchestration',
    ],
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Grad-CAM', 'MCP', 'Streamlit'],
  },
};

export const FALLBACK_PINNED_REPOS = [
  {
    name: 'Aether',
    description:
      'Self-hosted, open-source personal AI agent you can give write access to, because it shows its work. The model proposes, code decides, the record proves it.',
    language: 'Python',
    stars: 4,
    forks: 0,
    topics: ['ai-agent', 'mcp', 'policy-engine', 'self-hosted'],
    homepage: '',
    html_url: 'https://github.com/Vedant-Git-dev/Aether',
  },
  {
    name: 'archforge-optimizer',
    description:
      'An optimization layer for multi-agent systems that systematically proposes, evaluates and commits architecture improvements.',
    language: 'Python',
    stars: 1,
    forks: 0,
    topics: ['multi-agent-systems', 'llm-ops', 'optimization'],
    homepage: '',
    html_url: 'https://github.com/Vedant-Git-dev/archforge-optimizer',
  },
  {
    name: 'GeoVision',
    description:
      'GeoVision is a web application that analyzes satellite imagery to detect land cover changes over time.',
    language: 'Python',
    stars: 2,
    forks: 0,
    topics: ['earth-engine', 'sentinel-2', 'geospatial'],
    homepage: '',
    html_url: 'https://github.com/Vedant-Git-dev/GeoVision',
  },
  {
    name: 'AdaptiveEvidenceDistillationEngine',
    description:
      'A context optimization layer that extracts, analyzes and distills evidence before frontier model reasoning.',
    language: 'Python',
    stars: 1,
    forks: 0,
    topics: ['rag', 'langgraph', 'context-compression'],
    homepage: '',
    html_url: 'https://github.com/Vedant-Git-dev/AdaptiveEvidenceDistillationEngine',
  },
  {
    name: 'MultiAgentDebugger',
    description:
      'Multi agent system that analyzes why a ML model is not performing well across metrics, data distribution, error patterns, and feature importance.',
    language: 'Python',
    stars: 2,
    forks: 0,
    topics: ['ml-debugging', 'multi-agent', 'scikit-learn'],
    homepage: '',
    html_url: 'https://github.com/Vedant-Git-dev/MultiAgentDebugger',
  },
  {
    name: 'RadiantAI',
    description:
      'Built an AI assisted chest X ray screening system using deep learning and a Model Context Protocol based decision layer.',
    language: 'Jupyter Notebook',
    stars: 2,
    forks: 0,
    topics: ['medical-imaging', 'mcp', 'grad-cam'],
    homepage: 'https://radiantai-jnle2pz7dedksseytcnncg.streamlit.app/',
    html_url: 'https://github.com/Vedant-Git-dev/RadiantAI',
  },
];

export function enrichRepo(rawRepo) {
  const key = (rawRepo.name || '').toLowerCase();
  const meta = REPO_METADATA[key];

  return {
    name: rawRepo.name,
    displayTitle: meta?.displayTitle || rawRepo.name.replace(/[-_]+/g, ' '),
    category: meta?.category || rawRepo.language || 'Repository',
    role: meta?.role || (rawRepo.topics?.slice(0, 2).join(' · ') || 'Open-source repository'),
    blueprint: meta?.blueprint || 'generic',
    summary: meta?.summary || rawRepo.description || 'Repository from github.com/Vedant-Git-dev.',
    architecture: meta?.architecture || rawRepo.description || 'Source code and documentation available on GitHub.',
    highlights:
      meta?.highlights ||
      [
        rawRepo.language ? `Primary language: ${rawRepo.language}` : 'Open-source project',
        typeof rawRepo.stars === 'number' ? `${rawRepo.stars} GitHub stars` : 'Pinned repository',
      ],
    tech:
      meta?.tech ||
      [rawRepo.language, ...(rawRepo.topics || []).slice(0, 4)].filter(Boolean),
    language: rawRepo.language || null,
    stars: typeof rawRepo.stars === 'number' ? rawRepo.stars : null,
    forks: typeof rawRepo.forks === 'number' ? rawRepo.forks : null,
    homepage: rawRepo.homepage || '',
    html_url: rawRepo.html_url || `https://github.com/${GITHUB_USERNAME}/${rawRepo.name}`,
    updated_at: rawRepo.updated_at || null,
  };
}
