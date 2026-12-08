import { GraduationCap } from 'lucide-react';
import Reveal from './Reveal';

const STATS = [
  {
    value: '92.94%',
    label: 'Year 1 · AI/ML',
    context: 'Department Rank 1',
  },
  {
    value: '90.56%',
    label: 'Year 2 · AI/ML',
    context: 'Department Rank 1',
  },
  {
    value: '42–84%',
    label: 'Token reduction',
    context: 'AEDE benchmark suite',
  },
  {
    value: '~97%',
    label: 'Screening recall',
    context: 'RadiantAI test split',
  },
];

const PRINCIPLES = [
  {
    index: '01',
    title: 'Clear boundaries around language models',
    body: 'Models propose plans and tool calls, while explicit policy rules, thresholds, and schemas decide what actually runs.',
  },
  {
    index: '02',
    title: 'Measure before tuning',
    body: 'Changes are evaluated against held-out benchmarks and clear criteria rather than adjusted by intuition on single prompts.',
  },
  {
    index: '03',
    title: 'Work that leaves an audit trail',
    body: 'From verifiable approval logs to Grad-CAM scan highlights and cited evidence spans, every output can be inspected.',
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 py-24 sm:py-32 px-6 border-t border-hairline">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Reveal className="max-w-2xl mb-14">
          <p className="font-mono text-[12px] text-accent-text mb-3">About</p>
          <h2 className="font-serif text-[34px] sm:text-[44px] font-normal tracking-[-0.02em] leading-[1.08] text-ink">
            Thoughtful engineering for systems that carry real weight
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Narrative + Principles */}
          <div className="lg:col-span-7 min-w-0 space-y-8">
            <Reveal delay={60} className="space-y-4 text-[16px] leading-[1.7] text-secondary">
              <p>
                I enjoy working at the gap between promising AI demos and dependable software.
                Language models are remarkable at reasoning over messy inputs, yet fragile
                when given unchecked permissions or bloated context.
              </p>
              <p>
                Across projects like Aether, ArchForge, and AEDE, I focus on architectures
                that break complex goals into small verifiable steps, distill evidence before
                reasoning, and keep people in control of decisions that matter.
              </p>
            </Reveal>

            <div className="border-t border-hairline">
              {PRINCIPLES.map((item, idx) => (
                <Reveal
                  key={item.index}
                  delay={idx * 70}
                  className="py-5 border-b border-hairline flex items-start gap-4"
                >
                  <span className="font-mono text-[12px] text-accent-text tabular-nums pt-1 w-7 flex-shrink-0">
                    {item.index}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-[16px] font-medium text-ink">{item.title}</h3>
                    <p className="text-[14px] leading-[1.65] text-secondary">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Grounded numbers + Education */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, idx) => (
                <Reveal
                  key={stat.label}
                  delay={(idx % 2) * 65 + Math.floor(idx / 2) * 70}
                  className="surface-card rounded-xl p-5 flex flex-col justify-between text-left"
                >
                  <span className="text-[12px] text-muted">{stat.label}</span>
                  <div className="mt-3 font-serif text-[32px] sm:text-[36px] font-normal tracking-[-0.02em] leading-none text-ink tabular-nums">
                    {stat.value}
                  </div>
                  <span className="mt-2.5 text-[12px] text-secondary">
                    {stat.context}
                  </span>
                </Reveal>
              ))}
            </div>

            <Reveal delay={160} className="surface-card rounded-xl p-5 text-left">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-raised border border-hairline flex items-center justify-center flex-shrink-0 mt-0.5">
                  <GraduationCap
                    className="w-4 h-4 text-accent-text"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[15px] font-medium text-ink">
                    Diploma in Artificial Intelligence &amp; Machine Learning
                  </div>
                  <div className="text-[13px] text-secondary mt-0.5">
                    Rajarambapu Institute of Technology · 2024–2027
                  </div>
                  <div className="mt-2 text-[12px] text-muted">
                    Machine Learning, Deep Learning, Data Structures, Statistics
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
