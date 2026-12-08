export const IDENTITY = {
  name: 'Vedant Pardeshi',
  role: 'AI/ML & agentic systems engineer',
  location: 'Pune, India',
  email: 'vedantpardeshi26@gmail.com',
  github: 'https://github.com/Vedant-Git-dev',
  linkedin: 'https://www.linkedin.com/in/vedant-pardeshi',
  resume: '/resume.pdf',
};

/** The position the rest of the page is argued from. */
export const STATEMENT = {
  lead: 'The interesting part of a model is not what it can do.',
  emphasis: 'It’s what it’s allowed to do.',
};

export const LEDE =
  'I build agentic systems where deterministic code — not the model — holds authority, and every action leaves a record someone else can check.';

/** Operating principles, in the order they constrain a build. */
export const PRINCIPLES = [
  {
    title: 'Keep the model away from the verdict',
    body: 'Models propose plans and tool calls. Explicit rules, thresholds and schemas decide what actually runs. A second model asked to check the first is not a boundary.',
  },
  {
    title: 'Measure before tuning',
    body: 'Changes are evaluated against held-out suites and stated criteria. If an edit cannot be scored, it has not been tested, only tried.',
  },
  {
    title: 'Leave something checkable behind',
    body: 'Hash-chained approval logs, Grad-CAM regions, cited evidence spans. An output that cannot be inspected is not finished.',
  },
];

/** Figures that survive being checked. No vanity metrics. */
export const FIGURES = [
  { value: '92.94%', subject: 'Year 1 · AI/ML', note: 'Department rank 1' },
  { value: '90.56%', subject: 'Year 2 · AI/ML', note: 'Department rank 1' },
  { value: '42–84%', subject: 'Token reduction', note: 'AEDE benchmark suite' },
  { value: '~97%', subject: 'Screening recall', note: 'RadiantAI test split' },
];

export const EDUCATION = {
  qualification: 'Diploma in Artificial Intelligence & Machine Learning',
  institution: 'Rajarambapu Institute of Technology',
  years: '2024–2027',
  coursework: 'Machine learning · Deep learning · Data structures · Statistics',
};

export const STACK = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'C / C++', 'SQL'],
  },
  {
    label: 'Agent & LLM systems',
    items: [
      'LangGraph',
      'LangChain',
      'Model Context Protocol',
      'RAG pipelines',
      'Sentence Transformers',
      'LLM-as-Judge',
    ],
  },
  {
    label: 'ML & data',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Matplotlib',
    ],
  },
  {
    label: 'Web & infrastructure',
    items: ['FastAPI', 'Flask', 'React', 'Next.js', 'Streamlit', 'ChromaDB', 'Docker', 'Git', 'Linux'],
  },
];

export const SECTIONS = [
  { id: 'opening', index: '01', label: 'Opening' },
  { id: 'systems', index: '02', label: 'Systems' },
  { id: 'principles', index: '03', label: 'Principles' },
  { id: 'apparatus', index: '04', label: 'Apparatus' },
  { id: 'contact', index: '05', label: 'Contact' },
];