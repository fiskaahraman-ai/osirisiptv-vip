'use client';
import { Fragment, ViewTransition, startTransition, useEffect, useRef, useState } from 'react';
import { waLink, site } from '@/config/site';
import { fmt } from '@/config/pricing';
import { IconChat } from './Icons';

const Swap = ViewTransition || Fragment;
const YEAR_PRICE = 59.99;

// Catégories de dépenses. Les logos sont ceux de services que les foyers cumulent souvent ; le visiteur saisit ses propres montants.
const ROWS_FULL = [
  { id: 'box', label: 'Box TV ou bouquet de chaînes payantes', hint: 'Abonnement de votre opérateur ou de votre bouquet', logos: [['canalplus', 'Canal+', 70]] },
  { id: 'sport', label: 'Sport', hint: 'Football, rugby, tennis, courses', logos: [['bein', 'beIN SPORTS', 34], ['dazn', 'DAZN', 34]] },
  { id: 'films', label: 'Films et séries', hint: 'Plateformes de vidéo à la demande', logos: [['netflix', 'Netflix', 64], ['disney', 'Disney+', 52], ['prime', 'Prime Video', 64], ['paramount', 'Paramount+', 64], ['appletv', 'Apple TV+', 50]] },
  { id: 'autre', label: 'Autres abonnements TV', hint: 'Chaînes à l’unité, options, location de décodeur', logos: [] },
];
const ROWS_SHORT = ROWS_FULL.slice(0, 3);

const parse = (v) => {
  const n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? Math.min(n, 999) : 0;
};

// Défilement des chiffres : compte jusqu'à la nouvelle valeur, sans compter si l'animation est réduite.
function useRoll(target) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(target); from.current = target; return; }
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / 450);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(a + (target - a) * e);
      if (k < 1) raf = requestAnimationFrame(tick); else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

export default function Calculator({ compact = false, idPrefix = 'calc' }) {
  const rows = compact ? ROWS_SHORT : ROWS_FULL;
  const [vals, setVals] = useState({});
  const monthly = rows.reduce((s, r) => s + parse(vals[r.id] || ''), 0);
  const yearly = monthly * 12;
  const diff = yearly - YEAR_PRICE;
  const rolled = useRoll(yearly);
  const set = (id, v) => startTransition(() => setVals((o) => ({ ...o, [id]: v })));
  const barW = yearly > 0 ? Math.max(4, Math.min(100, (YEAR_PRICE / Math.max(yearly, YEAR_PRICE)) * 100)) : 0;

  const msg = yearly > 0
    ? `Bonjour Osiris IPTV, mes abonnements TV et streaming me coûtent environ ${fmt(monthly)} par mois, soit ${fmt(yearly)} par an. Je voudrais en savoir plus sur la formule 12 mois à ${fmt(YEAR_PRICE)}.`
    : 'Bonjour Osiris IPTV, je voudrais comparer ma dépense actuelle avec votre formule 12 mois à 59,99 €.';

  return (
    <div className={`os-calc${compact ? ' os-calc--compact' : ''}`}>
      <form className="os-calc-form" onSubmit={(e) => e.preventDefault()} aria-describedby={`${idPrefix}-note`}>
        {rows.map((r) => (
          <div key={r.id} className="os-calc-row">
            <div className="os-calc-text">
              <label htmlFor={`${idPrefix}-${r.id}`}>{r.label}</label>
              <span>{r.hint}</span>
              {r.logos.length > 0 && (
                <span className="os-brands" aria-label="Exemples de services de cette catégorie">
                  {r.logos.map(([f, name, w]) => (
                    <span key={f} className="os-brand"><img src={`/marques/${f}.svg`} alt={`Logo ${name}`} width={w} height={22} loading="lazy" decoding="async" /></span>
                  ))}
                </span>
              )}
            </div>
            <div className="os-calc-input">
              <input
                id={`${idPrefix}-${r.id}`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="0"
                value={vals[r.id] || ''}
                onChange={(e) => set(r.id, e.target.value.replace(/[^\d.,\s]/g, ''))}
              />
              <span aria-hidden="true">€ par mois</span>
            </div>
          </div>
        ))}
        <p className="os-calc-note" id={`${idPrefix}-note`}>
          Saisissez ce que vous payez vraiment, vos montants restent dans votre navigateur. Les logos illustrent des catégories de services : Osiris IPTV n’a aucun lien avec ces marques.
        </p>
      </form>

      <div className="os-calc-result" aria-live="polite">
        <Swap key={yearly > 0 ? (diff > 0 ? 'plus' : 'moins') : 'vide'} {...(ViewTransition ? { default: 'auto' } : {})}>
          <div className="os-calc-panel">
            {yearly > 0 ? (
              <>
                <p className="os-calc-kicker">Votre total sur 12 mois</p>
                <p className="os-calc-total"><strong>{fmt(Math.round(rolled * 100) / 100)}</strong></p>
                <p className="os-calc-sub">{fmt(monthly)} par mois, en additionnant vos montants.</p>
                <div className="os-calc-bars" aria-hidden="true">
                  <div className="os-calc-bar os-calc-bar--you"><span>Vos abonnements</span></div>
                  <div className="os-calc-bar os-calc-bar--os" style={{ '--w': `${barW}%` }}><span>12 mois chez nous : {fmt(YEAR_PRICE)}</span></div>
                </div>
                <p className="os-calc-verdict">
                  {diff > 0
                    ? `L’écart est de ${fmt(diff)} par an avec la formule 12 mois pour 1 écran (${fmt(YEAR_PRICE)}, soit 5,00 € par mois).`
                    : `Votre total est déjà sous ${fmt(YEAR_PRICE)} par an : le gain ne tiendrait pas dans le prix. Regroupez surtout si la gestion de plusieurs factures vous pèse.`}
                </p>
              </>
            ) : (
              <>
                <p className="os-calc-kicker">Votre total sur 12 mois</p>
                <p className="os-calc-total os-calc-total--empty"><strong>0,00&nbsp;€</strong></p>
                <p className="os-calc-sub">Tapez un montant pour comparer avec {site.facts.yearly} par an, soit {site.facts.monthly} par mois.</p>
              </>
            )}
            <a className="os-btn os-btn--wa" href={waLink(msg)} target="_blank" rel="noopener noreferrer">
              <IconChat width={20} height={20} /> {yearly > 0 ? 'Envoyer mon calcul sur WhatsApp' : 'Poser ma question sur WhatsApp'}
            </a>
          </div>
        </Swap>
      </div>
    </div>
  );
}
