import { IDENTITY } from '../data/profile';
import Reveal from './Reveal';

const LINKS = [
  { label: 'GitHub', href: IDENTITY.github, value: 'Vedant-Git-dev' },
  { label: 'LinkedIn', href: IDENTITY.linkedin, value: 'vedant-pardeshi' },
  { label: 'Résumé', href: IDENTITY.resume, value: 'PDF' },
];

export default function Contact() {
  return (
    <section id="contact" className="section scroll-anchor">
      <div className="shell">
        <Reveal className="section__head">
          <div className="section__head-text">
            <p className="mono section__eyebrow">05 — Contact</p>
            <h2 className="display-l">Get in touch</h2>
          </div>
          <p className="section__head-note">
            I read everything sent here. If you are building something where a wrong
            answer is expensive, I would like to hear about it.
          </p>
        </Reveal>

        <div className="grid contact__grid">
          <a className="contact__email" href={`mailto:${IDENTITY.email}`}>
            {IDENTITY.email}
          </a>

          <div className="contact__links">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{link.label}</span>
                <span aria-hidden="true">{link.value} ↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="colophon">
          <span className="mono mono--sm">
            {IDENTITY.name} · {IDENTITY.location}
          </span>
          <span className="mono mono--sm">© 2026</span>
        </div>
      </div>
    </section>
  );
}