'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import { activePlans, screenOptions, fmt, perMonth, planName, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconCheck } from './Icons';

// Le sélecteur 1/2/3 écrans change la clé des cartes dans un <ViewTransition> React : les prix se fondent
// là où le navigateur gère les transitions de vue, et se remplacent simplement ailleurs.
const Swap = ViewTransition || Fragment;

const base3 = (screens) => activePlans.find((p) => p.months === 3).prices[screens];
const word = (n) => (n === 1 ? 'écran' : 'écrans');

export default function PricingCards({ idPrefix = 'formules', defaultScreens = 1 }) {
  const [screens, setScreens] = useState(defaultScreens);
  const choose = (n) => startTransition(() => setScreens(n));

  return (
    <div className="os-plans">
      <div className="os-switch-row">
        <p className="os-switch-label" id={`${idPrefix}-label`}>Écrans qui regardent en même temps</p>
        <div className="os-switch" role="radiogroup" aria-labelledby={`${idPrefix}-label`}>
          {screenOptions.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={screens === n}
              className={`os-switch-opt${screens === n ? ' os-on' : ''}`}
              onClick={() => choose(n)}
            >
              {n} {word(n)}
            </button>
          ))}
        </div>
      </div>

      <Swap key={screens} {...(ViewTransition ? { default: 'auto' } : {})}>
        <div className="os-plan-grid">
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = base3(screens) * (p.months / 3);
            const saving = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const discountSave = screens > 1 ? p.prices[1] * screens - price : 0;
            const discountPct = discountSave > 0 ? Math.round((discountSave / (p.prices[1] * screens)) * 100) : 0;
            const msg = `Bonjour Osiris IPTV, je voudrais la formule ${p.months} mois pour ${screens} ${word(screens)} (${fmt(price)}).`;
            return (
              <article key={p.id} className={`os-plan${p.recommended ? ' os-pick' : ''}`}>
                <div className="os-plan-head">
                  <h3>{planName(p.months)}</h3>
                  {p.recommended && <span className="os-badge">Le plus avantageux</span>}
                </div>
                <p className="os-plan-price"><span>{fmt(price)}</span> en une fois</p>
                <p className="os-plan-month">soit {perMonth(price, p.months)} par mois</p>
                <p className="os-plan-note">
                  {saving > 0 ? `${saving} % de moins que la formule 3 mois, à durée égale` : 'Durée la plus courte, mêmes chaînes'}
                  {discountSave > 0 ? `. ${discountPct} % de moins que ${screens} formules à un écran : ${fmt(discountSave)} économisés` : ''}
                </p>
                <ul className="os-plan-list">
                  <li><IconCheck width={18} height={18} />{screens} {word(screens)} en simultané</li>
                  {included.map((t) => (
                    <li key={t}><IconCheck width={18} height={18} />{t}</li>
                  ))}
                </ul>
                <a className={p.recommended ? 'os-btn os-btn--wa' : 'os-btn os-btn--ghost'} href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Commencer avec la formule ${p.months} mois`}>Commencer</a>
              </article>
            );
          })}
        </div>
      </Swap>
    </div>
  );
}
