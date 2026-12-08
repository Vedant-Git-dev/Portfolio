import { STACK } from '../data/profile';
import Reveal from './Reveal';

export default function Apparatus() {
  return (
    <section id="apparatus" className="section scroll-anchor">
      <div className="shell">
        <Reveal className="section__head">
          <div className="section__head-text">
            <p className="mono section__eyebrow">04 — Apparatus</p>
            <h2 className="display-l">What the work is made of</h2>
          </div>
          <p className="section__head-note">
            Every tool here is used in at least one of the systems described above.
          </p>
        </Reveal>

        <Reveal className="stack">
          {STACK.map((row) => (
            <div className="stack__row" key={row.label}>
              <p className="mono stack__label">{row.label}</p>
              <ul className="stack__items">
                {row.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}