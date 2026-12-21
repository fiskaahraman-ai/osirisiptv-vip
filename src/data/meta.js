// Titre (30-60) et meta description (120-160) par page, écrits selon la méthode de SEO-SPEC §3b (voir snippets.md).
// Séparateur du site : « : ». La marque apparaît une seule fois, dans son orthographe principale.
const D = '2026-12-21';
export const meta = {
  home: {
    path: '/', updated: D,
    title: 'Osiris IPTV : abonnement IPTV unique à 5,00 € par mois',
    description: 'Osiris IPTV réunit 40 000+ chaînes et 200 000+ films et séries en 4K dans un seul abonnement IPTV à 59,99 € par an. Calculez votre total, puis testez.',
  },
  pricing: {
    path: '/tarifs/', updated: D,
    title: 'Osiris IPTV : abonnement IPTV prix, dès 29,99 € les 3 mois',
    description: 'Osiris IPTV affiche son abonnement IPTV prix par prix : 29,99 €, 44,99 € ou 59,99 € pour 3, 6 ou 12 mois, de 1 à 3 écrans, soit 5,00 € par mois sur 12 mois.',
  },
  channels: {
    path: '/chaines/', updated: D,
    title: 'Osiris IPTV : chaînes IPTV, 40 000+ en direct et en 4K',
    description: 'Osiris IPTV propose 40 000+ chaînes IPTV en six groupes, du sport à la jeunesse, avec 200 000+ films et séries à la demande et un guide des programmes.',
  },
  features: {
    path: '/fonctionnalites/', updated: D,
    title: 'Osiris IPTV : IPTV 4K, guide des programmes et 3 écrans',
    description: 'Osiris IPTV détaille chaque formule : IPTV 4K et Full HD, guide EPG, Xtream Codes et M3U, 1 à 3 écrans, 99,9 % de disponibilité et assistance 24 h/24.',
  },
  devices: {
    path: '/appareils/', updated: D,
    title: 'Osiris IPTV : appareils compatibles IPTV, Firestick à Mac',
    description: 'Osiris IPTV liste les appareils compatibles IPTV avant paiement : Firestick, Android TV, Samsung, LG, Apple TV, box MAG, mobiles, ordinateurs.',
  },
  setup: {
    path: '/installation/', updated: D,
    title: 'Osiris IPTV : installer IPTV sur 10 appareils pas à pas',
    description: 'Osiris IPTV guide l’installation IPTV sur dix appareils, du Firestick au Mac : préparatifs, type d’identifiants adapté et un remède pour chaque étape bloquée.',
  },
  freeTrial: {
    path: '/essai-gratuit/', updated: D,
    title: 'Osiris IPTV : essai IPTV gratuit sur WhatsApp, sans payer',
    description: 'Osiris IPTV offre un essai IPTV gratuit sur demande par WhatsApp : testez 40 000+ chaînes et 200 000+ films et séries sur votre appareil avant de choisir.',
  },
  reseller: {
    path: '/revendeur/', updated: D,
    title: 'Osiris IPTV : revendeur IPTV, forfaits de 120 à 600 crédits',
    description: 'Osiris IPTV propose aux revendeurs IPTV des forfaits de 120 à 600 crédits : un crédit vaut un mois pour un client sur un écran. Tarif revendeur sur WhatsApp.',
  },
  support: {
    path: '/assistance/', updated: D,
    title: 'Osiris IPTV : IPTV ne fonctionne plus ? Écran noir, erreurs',
    description: 'Osiris IPTV : quand l’IPTV ne fonctionne plus, un tableau symptôme, cause, remède (écran noir, identifiants, liste vide) et l’aide WhatsApp 24 h/24.',
  },
  faq: {
    path: '/faq/', updated: D,
    title: 'Osiris IPTV : questions fréquentes sur l’IPTV, prix, essai',
    description: 'Osiris IPTV répond aux questions fréquentes sur l’IPTV : prix, essai gratuit, nombre d’écrans, appareils, identifiants Xtream et M3U, remboursement.',
  },
  about: {
    path: '/a-propos/', updated: D,
    title: 'Osiris IPTV : à propos, qui répond et pourquoi',
    description: 'Osiris IPTV présente son équipe d’assistance, son idée d’un seul abonnement plutôt qu’une pile de factures, et ses engagements : essai gratuit, remboursement.',
  },
  contact: {
    path: '/contact/', updated: D,
    title: 'Osiris IPTV : contact WhatsApp, réponse à toute heure',
    description: 'Osiris IPTV répond sur WhatsApp à toute heure. Que mettre dans le premier message : essai, choix de formule, panne, remboursement ou crédits pour revendeur.',
  },
  blog: {
    path: '/blog/', updated: D,
    title: 'Osiris IPTV : conseils sur l’abonnement IPTV et la télé',
    description: 'Osiris IPTV : conseils sur l’abonnement IPTV, trois guides sur le coût réel des abonnements TV cumulés, la résiliation sans perte et les frais cachés.',
  },
  terms: {
    path: '/conditions/', updated: D, noindex: true,
    title: 'Osiris IPTV : conditions de vente de l’abonnement IPTV',
    description: 'Osiris IPTV décrit dans ses conditions de vente ce que couvre un abonnement : écrans, paiement, livraison des identifiants et remboursement sous 5 jours.',
  },
  privacy: {
    path: '/confidentialite/', updated: D, noindex: true,
    title: 'Osiris IPTV : politique de confidentialité et données',
    description: 'Osiris IPTV explique quelles données sont collectées lors d’une commande ou d’un message WhatsApp, pourquoi, combien de temps et comment les faire effacer.',
  },
  refund: {
    path: '/remboursement/', updated: D, noindex: true,
    title: 'Osiris IPTV : remboursement sous 5 jours, mode d’emploi',
    description: 'Osiris IPTV rembourse sous 5 jours quand un problème technique persiste après l’aide de l’assistance : cas couverts, étapes et informations à envoyer.',
  },
  publisher: {
    path: '/informations-editeur/', updated: D, noindex: true,
    title: 'Osiris IPTV : informations éditeur et signalement d’erreur',
    description: 'Osiris IPTV donne ses informations d’éditeur du site, le moyen de le joindre et la marche à suivre pour signaler une erreur ou un contenu à corriger.',
  },
};

export const guideMeta = {
  firestick: {
    title: 'Osiris IPTV : installer IPTV sur Firestick avec Downloader',
    description: 'Osiris IPTV montre comment installer IPTV sur Firestick : activer Downloader, ajouter un lecteur, saisir vos identifiants et corriger une liste vide.',
  },
  'android-tv': {
    title: 'Osiris IPTV : installer IPTV sur Android TV et Google TV',
    description: 'Osiris IPTV montre comment installer IPTV sur Android TV : lecteur du Play Store, code Xtream ou lien M3U, et remèdes aux erreurs de connexion.',
  },
  'samsung-tv': {
    title: 'Osiris IPTV : installer IPTV sur Samsung TV (Tizen)',
    description: 'Osiris IPTV montre comment installer IPTV sur Samsung TV : trouver un lecteur dans Smart Hub, ajouter vos identifiants et agir si la liste ne charge pas.',
  },
  'lg-tv': {
    title: 'Osiris IPTV : installer IPTV sur LG TV avec webOS, détail',
    description: 'Osiris IPTV montre comment installer IPTV sur LG TV : trouver un lecteur dans LG Content Store, ajouter la playlist et agir si la liste reste vide sous webOS.',
  },
  'apple-tv': {
    title: 'Osiris IPTV : installer IPTV sur Apple TV sous tvOS',
    description: 'Osiris IPTV montre comment installer IPTV sur Apple TV : choisir un lecteur dans l’App Store, saisir les identifiants Xtream et réparer une connexion refusée.',
  },
  'mag-box': {
    title: 'Osiris IPTV : installer IPTV sur box MAG avec le portail',
    description: 'Osiris IPTV montre comment installer IPTV sur une box MAG : relever l’adresse MAC, saisir l’URL du portail dans Serveurs, et quoi envoyer si rien ne s’ouvre.',
  },
  iphone: {
    title: 'Osiris IPTV : installer IPTV sur iPhone et iPad, pas à pas',
    description: 'Osiris IPTV montre comment installer IPTV sur iPhone et iPad : lecteur de l’App Store, identifiants Xtream et envoi de l’image vers la télé avec AirPlay.',
  },
  'android-phone': {
    title: 'Osiris IPTV : IPTV sur téléphone Android, mode d’emploi',
    description: 'Osiris IPTV montre comment régler IPTV sur téléphone Android ou tablette : lecteur Google Play, saisie des identifiants et envoi vers la télévision.',
  },
  'windows-pc': {
    title: 'Osiris IPTV : installer IPTV sur PC Windows avec VLC',
    description: 'Osiris IPTV montre comment installer IPTV sur PC Windows : lien M3U dans VLC ou code Xtream dans un lecteur de bureau, et remèdes aux plantages.',
  },
  mac: {
    title: 'Osiris IPTV : installer IPTV sur Mac avec VLC sous macOS',
    description: 'Osiris IPTV montre comment installer IPTV sur Mac : lien M3U dans VLC via Fichier puis Ouvrir un flux réseau, ou code Xtream, et remèdes aux erreurs.',
  },
};
