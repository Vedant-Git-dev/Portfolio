import { Code2, Cpu, Database, Terminal } from 'lucide-react';
import Reveal from './Reveal';

const CAPABILITIES = [
  {
    icon: Code2,
    title: 'Core languages',
    note: 'Production services, ML workflows, and frontend tooling.',
    items: ['Python', 'JavaScript', 'C / C++', 'SQL'],
  },
  {
    icon: Cpu,
    title: 'Agent & LLM systems',
    note: 'Orchestration, retrieval compression, and policy-gated execution.',
    items: [
      'LangGraph',
      'LangChain',
      'Model Context Protocol (MCP)',
      'RAG Pipelines',
      'Sentence Transformers',
      'LLM-as-Judge',
    ],
  },
  {
    icon: Database,
    title: 'ML & data science',
    note: 'Training, evaluation, vision calibration, and error analysis.',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    icon: Terminal,
    title: 'Web & infrastructure',
    note: 'APIs, vector stores, interactive interfaces, and deployment.',
    items: [
      'FastAPI',
      'Flask',
      'React',
      'Next.js',
      'Streamlit',
      'ChromaDB',
      'Docker',
      'Git',
      'Linux CLI',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-24 sm:py-32 px-6 border-t border-hairline bg-deep">
      <div className="max-w-6xl mx-auto">
        <Reveal className="max-w-2xl mb-14">
          <p className="font-mono text-[12px] text-accent-text mb-3">
            Technical stack
          </p>
          <h2 className="font-serif text-[34px] sm:text-[44px] font-normal tracking-[-0.02em] leading-[1.08] text-ink">
            Tools used across shipped systems
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAPABILITIES.map((group, idx) => {
            const Icon = group.icon;
            return (
              <Reveal
                key={group.title}
                delay={(idx % 2) * 80}
                className="h-full"
              >
                <div className="surface-card rounded-2xl p-6 flex flex-col justify-between text-left h-full">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-raised border border-hairline flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-accent-text" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-[16px] font-medium text-ink">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-[14px] text-secondary mb-5">{group.note}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-hairline">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-raised border border-hairline hover:border-strong font-mono text-[12px] text-ink transition-colors duration-150"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
