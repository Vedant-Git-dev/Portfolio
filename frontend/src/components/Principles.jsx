import { EDUCATION, FIGURES, PRINCIPLES } from '../data/profile';
import Reveal from './Reveal';

export default function Principles() {
  return (
    <section id="principles" className="section scroll-anchor">
      <div className="shell">
        <Reveal className="section__head">
          <div className="section__head-text">
            <p className="mono section__eyebrow">03 — Principles</p>
            <h2 className="display-l">The rules I build against</h2>
          </div>
          <p className="section__head-note">
            Three constraints that decide what gets shipped, in the order they bind.
          </p>
        </Reveal>

        <div className="grid principles__grid">
          <div className="principles__list">
            {PRINCIPLES.map((principle, i) => (
              <Reveal className="principle" key={principle.title} delay={i * 70}>
                <span className="principle__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="principle__title">{principle.title}</h3>
                  <p className="principle__body">{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <aside className="principles__aside">
            <Reveal delay={80}>
              <p className="mono muted" style={{ marginBottom: '10px' }}>
                Figures that survive checking
              </p>
              {FIGURES.map((figure) => (
                <div className="figure-row" key={figure.subject}>
                  <span className="figure-row__value">{figure.value}</span>
                  <span className="figure-row__subject">{figure.subject}</span>
                  <span className="mono mono--sm figure-row__note">{figure.note}</span>
                </div>
              ))}
            </Reveal>

            <Reveal delay={140} className="education">
              <p className="mono muted">Education</p>
              <h3 className="education__title">{EDUCATION.qualification}</h3>
              <p className="education__meta">
                {EDUCATION.institution} · {EDUCATION.years}
              </p>
              <p className="mono mono--sm muted">{EDUCATION.coursework}</p>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}