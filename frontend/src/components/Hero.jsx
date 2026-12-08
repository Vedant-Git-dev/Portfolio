import { IDENTITY, LEDE, STATEMENT } from '../data/profile';

/** Drafting lines either side of the opening rule: an iris that closes,
    holds as the rule, then opens past it. */
/* The centre line sits last in the DOM so it is painted on top when the
   band collapses — the rule flashes ultramarine before the ink draws over. */
const ARRIVAL_LINES = [-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 0];

export default function Hero() {
  return (
    <section id="opening" className="hero scroll-anchor">
      <div className="shell hero__shell">
        <div className="arrival" aria-hidden="true">
          {ARRIVAL_LINES.map((offset) => (
            <span
              key={offset}
              className={
                Math.abs(offset) % 5 === 0
                  ? 'arrival__line arrival__line--mark'
                  : 'arrival__line'
              }
              style={{ '--o': offset }}
            />
          ))}
        </div>

        <div className="spine">
          <span className="mono spine__item">
            <span className="spine__dot" aria-hidden="true" />
            {IDENTITY.role}
          </span>
          <span className="mono spine__item">
            <span className="spine__dot" aria-hidden="true" />
            {IDENTITY.location}
          </span>
          <span className="mono spine__item">
            <span className="spine__dot spine__dot--live" aria-hidden="true" />
            Available for work
          </span>
        </div>

        <div className="grid hero__grid">
          <h1 className="hero__name">
            <span className="hero__name-mask">
              <span className="hero__name-inner">
                {IDENTITY.name}
                <span className="hero__name-mark">.</span>
              </span>
            </span>
          </h1>

          <p className="lede hero__lede rise rise--6">{LEDE}</p>

          <div className="hero__rail">
            <p className="hero__statement rise rise--7">
              <span className="hero__statement-lead">{STATEMENT.lead}</span>
              <em>{STATEMENT.emphasis}</em>
            </p>

            <div className="hero__links rise rise--8">
              <a href={`mailto:${IDENTITY.email}`}>
                <span>Email</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer">
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer">
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href={IDENTITY.resume} target="_blank" rel="noopener noreferrer">
                <span>Résumé</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}