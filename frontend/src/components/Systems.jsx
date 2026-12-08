import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';
import CaseStudy from './CaseStudy';
import Reveal from './Reveal';

export default function Systems() {
  return (
    <section id="systems" className="section scroll-anchor">
      <div className="shell">
        <Reveal className="section__head">
          <div className="section__head-text">
            <p className="mono section__eyebrow">02 — Systems</p>
            <h2 className="display-l">Six systems, one shape</h2>
          </div>
          <p className="section__head-note">
            Each entry below makes the same argument at a different layer: the model
            proposes, something deterministic decides, and a record survives the decision.
          </p>
        </Reveal>

        <Reveal className="gates" delay={80}>
          {CASE_STUDIES.map((study) => (
            <a className="gates__row" href={`#${study.id}`} key={study.id}>
              <span className="gates__num">{study.index}</span>
              <span className="gates__name">{study.name}</span>
              <span className="gates__trace">
                {study.trace.map((part, i) => (
                  <span key={part}>
                    {i > 0 && <span aria-hidden="true"> → </span>}
                    {i === 1 ? <em>{part}</em> : part}
                  </span>
                ))}
              </span>
              <span className="gates__status">{study.status}</span>
              <ArrowRight className="gates__arrow" size={13} strokeWidth={1.25} aria-hidden="true" />
            </a>
          ))}
        </Reveal>

        {CASE_STUDIES.map((study, i) => (
          <CaseStudy key={study.id} study={study} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}