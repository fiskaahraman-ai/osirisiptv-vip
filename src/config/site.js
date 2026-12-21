// Faits du site. Seuls les faits confirmés figurent ici (playbook section 4).
export const site = {
  name: 'Osiris IPTV',
  url: 'https://www.osirisiptv.vip',
  domain: 'osirisiptv.vip',
  alternateNames: ['OsirisIPTV', 'Osiris TV IPTV', 'osirisiptv'],
  tagline: 'Un seul abonnement IPTV pour remplacer la pile de factures',
  whatsapp: '212753936672', // uniquement dans les liens wa.me, jamais affiché en clair
  published: '2026-12-21',
  updated: '2026-12-21',
  facts: {
    channels: '40 000+',
    vod: '200 000+',
    uptime: '99,9 %',
    refundDays: 5,
    yearly: '59,99 €',
    monthly: '5,00 €',
  },
};

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Bonjour Osiris IPTV, je souhaite un essai gratuit avant de m\u2019abonner. Nombre d\u2019écrans à la maison : ; mon appareil : ',
  help: 'Bonjour Osiris IPTV, j\u2019ai besoin d\u2019aide pour mon abonnement. Le problème est le suivant : ',
  general: 'Bonjour Osiris IPTV, j\u2019ai une question sur vos abonnements : ',
  reseller: 'Bonjour Osiris IPTV, les forfaits de crédits pour revendeur m\u2019intéressent : ',
};

export const nav = {
  main: [
    { href: '/tarifs/', label: 'Tarifs' },
    { href: '/chaines/', label: 'Chaînes' },
    { href: '/fonctionnalites/', label: 'Fonctionnalités' },
    { href: '/installation/', label: 'Installation' },
    { href: '/assistance/', label: 'Assistance' },
  ],
  more: [
    { href: '/appareils/', label: 'Appareils' },
    { href: '/essai-gratuit/', label: 'Essai gratuit' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/blog/', label: 'Blog' },
    { href: '/revendeur/', label: 'Revendeur' },
    { href: '/a-propos/', label: 'À propos' },
    { href: '/contact/', label: 'Contact' },
  ],
  policies: [
    { href: '/conditions/', label: 'Conditions de vente' },
    { href: '/confidentialite/', label: 'Confidentialité' },
    { href: '/remboursement/', label: 'Remboursement' },
    { href: '/informations-editeur/', label: 'Informations éditeur' },
  ],
};
