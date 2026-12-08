import Schematic from './Schematics';

const CAPTIONS = {
  'policy-gate':
    'Decision path. Reads execute; writes, sends and deletes hold for approval. Every step appends to the chain.',
  'pec-loop':
    'One cycle. A single proposed change is evaluated against held-out runs and promoted only above the margin.',
  distillation:
    'Compression path. Claims are scored against evidence before the payload shrinks, so citations survive.',
  'three-gate':
    'Validation order. A candidate must clear all three gates, in series, before it is reported.',
  triage:
    'Calibrated bands. Low confidence routes to a clinician instead of resolving itself.',
  'fan-in':
    'Six independent readings converge on a ranked, evidence-backed fix list.',
};

export default function CaseStudy({ study, flip }) {
  const shipped = study.status === 'Live' || study.status === 'Published';

  return (
    <article className={`case ${flip ? 'case--flip' : ''}`} id={study.id}>
      <div className="case__margin">
        <span className="case__num" aria-hidden="true">
          {study.index}
        </span>

        <p className="mono case__category">{study.category}</p>
        <p className="case__role">{study.role}</p>

        <span className={`mono case__status ${shipped ? 'case__status--shipped' : ''}`}>
          {study.status}
        </span>

        <ul className="case__stack">
          {study.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="case__links">
          <a href={study.links.code} target="_blank" rel="noopener noreferrer">
            <span>Code</span>
            <span aria-hidden="true">↗</span>
          </a>
          {study.links.package && (
            <a href={study.links.package} target="_blank" rel="noopener noreferrer">
              <span>Package</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {study.links.live && (
            <a href={study.links.live} target="_blank" rel="noopener noreferrer">
              <span>Live app</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      <div className="case__body">
        <h3 className="display-m case__title">{study.name}</h3>

        <p className="case__problem">{study.problem}</p>

        <p className="mono case__label">Mechanism</p>
        <p className="prose">{study.mechanism}</p>

        <figure className="case__figure">
          <Schematic type={study.schematic} />
          <figcaption className="mono mono--sm case__figure-caption">
            Fig. {study.index} — {CAPTIONS[study.schematic]}
          </figcaption>
        </figure>

        <p className="mono case__label">Evidence</p>
        <ol className="evidence">
          {study.evidence.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </div>
    </article>
  );
}