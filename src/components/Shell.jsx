import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import Img from './Img';
import { IconChat, IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { imageAlt } from '@/data/images';
import { rich } from '@/lib/rich';

// Header block of every inner page: breadcrumbs, one H1, a lead paragraph.
export function PageHead({ crumbs, h1, lead, updated }) {
  return (
    <div className="os-pagehead">
      <div className="os-wrap os-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="os-lead">{rich(lead)}</p>}
        {updated && <p className="os-updated">Mis à jour le <time {...{ datetime: updated.iso }}>{updated.label}</time></p>}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '', id }) {
  return (
    <section id={id} className={`os-sec${alt ? ' os-sec--alt' : ''} ${className}`}>
      <div className={`os-wrap${narrow ? ' os-narrow os-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }) {
  return (
    <div className="os-sechead">
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing band: one heading, one line, two buttons (the secondary one is an internal link, text set per page).
export function CtaBand({ title, text, waText, waLabel = 'Écrire sur WhatsApp', href, hrefLabel }) {
  return (
    <section className="os-sec os-cta">
      <div className="os-wrap os-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="os-cta-actions">
          <a className="os-btn os-btn--wa" href={waLink(waText)} target="_blank" rel="noopener noreferrer">
            <IconChat width={20} height={20} /> {waLabel}
          </a>
          {href && <Link className="os-btn os-btn--ghost" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}

// Horizontal auto-scrolling strip of generic movie-night photos (real photos, never film posters).
export function Reel() {
  const names = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `tuile-${n}`);
  return (
    <div className="os-reel" role="group" aria-label="Photos de soirées cinéma et de scènes de spectacle, défilant sur le côté">
      <div className="os-reel-track">
        {names.map((n) => (
          <figure key={n} className="os-reel-item">
            <Img name={n} alt={imageAlt[n]} sizes="(max-width: 640px) 160px, 220px" />
          </figure>
        ))}
        {names.map((n) => (
          <figure key={`${n}-b`} className="os-reel-item" aria-hidden="true">
            <Img name={n} alt="" sizes="(max-width: 640px) 160px, 220px" />
          </figure>
        ))}
      </div>
    </div>
  );
}
