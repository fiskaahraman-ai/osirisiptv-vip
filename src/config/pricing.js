// Prix en euros (propriétaire, 20 décembre 2026). 1 écran est la base ; 2 écrans = 1,6 x 1 écran ; 3 écrans = 2 x 1 écran
// (choix du 21 décembre 2026 d'après les prix publiés du marché français, voir CLAUDE.md).
// Aucune formule 1 mois ni 24 mois n'est vendue.
export const screenOptions = [1, 2, 3];

export const plans = [
  { id: '3m', months: 3, enabled: true, prices: { 1: 29.99, 2: 47.98, 3: 59.98 } },
  { id: '6m', months: 6, enabled: true, prices: { 1: 44.99, 2: 71.98, 3: 89.98 } },
  { id: '12m', months: 12, enabled: true, prices: { 1: 59.99, 2: 95.98, 3: 119.98 }, recommended: true },
];

export const activePlans = plans.filter((p) => p.enabled);

const nf = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// "29,99 €" avec espace insécable avant le symbole
export const fmt = (n) => nf.format(n).replace(/\u202f/g, '\u00a0') + '\u00a0€';
export const perMonth = (price, months) => fmt(price / months);
export const planName = (m) => `${m} mois`;

// Inclus dans chaque formule (faits confirmés uniquement).
export const included = [
  '40 000+ chaînes en direct',
  '200 000+ films et séries à la demande',
  'Flux 4K et Full HD',
  'Guide des programmes (EPG)',
  'Identifiants Xtream Codes et lien M3U',
  'Disponibilité des serveurs de 99,9 %',
  'Assistance WhatsApp 24 h/24',
  'Essai gratuit sur demande',
  'Remboursement sous 5 jours si un problème technique persiste',
];
