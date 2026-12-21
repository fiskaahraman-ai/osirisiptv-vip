// Titre (30-60) et meta description (120-160) par page, écrits selon la méthode de SEO-SPEC §3b (voir snippets.md).
// Motif du site (MARKETING-DNA §6) : mot-clé + accroche en euros ou en économie, puis « – Osiris IPTV » en fin de titre. La marque apparaît une seule fois, dans son orthographe principale.
const D = '2026-12-21';
export const meta = {
  home: {
    path: '/', updated: D,
    title: 'Un seul abonnement IPTV dès 5,00 € par mois – Osiris IPTV',
    description: 'Osiris IPTV réunit 40 000+ chaînes et 200 000+ films et séries en 4K dans un seul abonnement IPTV à 59,99 € par an. Calculez votre total, puis testez.',
  },
  pricing: {
    path: '/tarifs/', updated: D,
    title: 'Prix de l’abonnement IPTV dès 29,99 € – Osiris IPTV',
    description: 'Osiris IPTV affiche le prix de l’abonnement IPTV : 29,99 €, 44,99 € ou 59,99 € pour 3, 6 ou 12 mois, de 1 à 3 écrans, soit 5,00 € par mois sur 12 mois.',
  },
  channels: {
    path: '/chaines/', updated: D,
    title: 'Chaînes IPTV : 40 000+ dès 5,00 € par mois – Osiris IPTV',
    description: 'Osiris IPTV propose 40 000+ chaînes IPTV en six groupes, du sport à la jeunesse, avec 200 000+ films et séries à la demande et un guide des programmes.',
  },
  features: {
    path: '/fonctionnalites/', updated: D,
    title: 'IPTV 4K et guide des programmes dès 5,00 € – Osiris IPTV',
    description: 'Osiris IPTV détaille chaque formule : IPTV 4K et Full HD, guide EPG, Xtream Codes et M3U, 1 à 3 écrans, 99,9 % de disponibilité et assistance 24 h/24.',
  },
  devices: {
    path: '/appareils/', updated: D,
    title: 'Appareils compatibles IPTV : Firestick à Mac – Osiris IPTV',
    description: 'Osiris IPTV liste les appareils compatibles IPTV avant paiement : Firestick, Android TV, Samsung, LG, Apple TV, box MAG, mobiles, ordinateurs.',
  },
  setup: {
    path: '/installation/', updated: D,
    title: 'Installer IPTV sur 10 appareils pas à pas – Osiris IPTV',
    description: 'Osiris IPTV vous aide à installer IPTV sur dix appareils, du Firestick au Mac : préparatifs, type d’identifiants et un remède pour chaque étape bloquée.',
  },
  freeTrial: {
    path: '/essai-gratuit/', updated: D,
    title: 'Essai IPTV gratuit sur WhatsApp, sans payer – Osiris IPTV',
    description: 'Osiris IPTV offre un essai IPTV gratuit sur demande par WhatsApp : testez 40 000+ chaînes et 200 000+ films et séries sur votre appareil avant de choisir.',
  },
  reseller: {
    path: '/revendeur/', updated: D,
    title: 'Revendeur IPTV : forfaits de 120 à 600 crédits – Osiris IPTV',
    description: 'Osiris IPTV : devenez revendeur IPTV avec un forfait de 120 à 600 crédits ; un crédit vaut un mois pour un client sur un écran. Tarif revendeur sur WhatsApp.',
  },
  support: {
    path: '/assistance/', updated: D,
    title: 'IPTV ne fonctionne plus : écran noir, erreurs – Osiris IPTV',
    description: 'Osiris IPTV : quand l’IPTV ne fonctionne plus, un tableau symptôme, cause, remède (écran noir, identifiants, liste vide) et l’aide WhatsApp à toute heure.',
  },
  faq: {
    path: '/faq/', updated: D,
    title: 'Questions fréquentes sur l’IPTV, prix et essai – Osiris IPTV',
    description: 'Osiris IPTV répond aux questions fréquentes sur l’IPTV : prix, essai gratuit, nombre d’écrans, appareils, identifiants Xtream et M3U, remboursement.',
  },
  about: {
    path: '/a-propos/', updated: D,
    title: 'À propos : qui répond, sans numéro surtaxé – Osiris IPTV',
    description: 'Osiris IPTV présente son équipe d’assistance, son idée d’un seul abonnement plutôt qu’une pile de factures, et ses engagements : essai gratuit, remboursement.',
  },
  contact: {
    path: '/contact/', updated: D,
    title: 'Contact WhatsApp, réponse à toute heure – Osiris IPTV',
    description: 'Osiris IPTV répond sur WhatsApp à toute heure. Que mettre dans le premier message : essai, choix de formule, panne, remboursement ou crédits pour revendeur.',
  },
  blog: {
    path: '/blog/', updated: D,
    title: 'Conseils sur l’abonnement IPTV : le coût réel – Osiris IPTV',
    description: 'Osiris IPTV : conseils sur l’abonnement IPTV, trois guides sur le coût réel des abonnements TV cumulés, la résiliation sans perte et les frais cachés.',
  },
  terms: {
    path: '/conditions/', updated: D, noindex: true,
    title: 'Conditions de vente de l’abonnement IPTV – Osiris IPTV',
    description: 'Osiris IPTV décrit dans ses conditions de vente ce que couvre un abonnement : écrans, paiement, livraison des identifiants et remboursement sous 5 jours.',
  },
  privacy: {
    path: '/confidentialite/', updated: D, noindex: true,
    title: 'Politique de confidentialité et données – Osiris IPTV',
    description: 'Osiris IPTV explique quelles données sont collectées lors d’une commande ou d’un message WhatsApp, pourquoi, combien de temps et comment les faire effacer.',
  },
  refund: {
    path: '/remboursement/', updated: D, noindex: true,
    title: 'Remboursement sous 5 jours, mode d’emploi – Osiris IPTV',
    description: 'Osiris IPTV rembourse sous 5 jours quand un problème technique persiste après l’aide de l’assistance : cas couverts, étapes et informations à envoyer.',
  },
  publisher: {
    path: '/informations-editeur/', updated: D, noindex: true,
    title: 'Informations éditeur et signalement d’erreur – Osiris IPTV',
    description: 'Osiris IPTV donne ses informations d’éditeur du site, le moyen de le joindre et la marche à suivre pour signaler une erreur ou un contenu à corriger.',
  },
};

export const guideMeta = {
  firestick: {
    title: 'Installer IPTV sur Firestick avec Downloader – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur Firestick : activer Downloader, ajouter un lecteur, saisir vos identifiants et corriger une liste vide.',
  },
  'android-tv': {
    title: 'Installer IPTV sur Android TV, 10 minutes – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur Android TV : lecteur du Play Store, code Xtream ou lien M3U, et remèdes aux erreurs de connexion.',
  },
  'samsung-tv': {
    title: 'Installer IPTV sur Samsung TV selon le modèle – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur Samsung TV : trouver un lecteur dans Smart Hub, ajouter vos identifiants et agir si la liste ne charge pas.',
  },
  'lg-tv': {
    title: 'Installer IPTV sur LG TV : webOS et liste vide – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur LG TV : trouver un lecteur dans LG Content Store, ajouter la playlist et agir si la liste reste vide sous webOS.',
  },
  'apple-tv': {
    title: 'Installer IPTV sur Apple TV, saisie par iPhone – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur Apple TV : choisir un lecteur dans l’App Store, saisir les identifiants Xtream et réparer une connexion refusée.',
  },
  'mag-box': {
    title: 'Installer IPTV sur box MAG avec l’adresse MAC – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur box MAG : relever l’adresse MAC, saisir l’URL du portail dans Serveurs, et quoi envoyer si rien ne s’ouvre.',
  },
  iphone: {
    title: 'Installer IPTV sur iPhone et iPad en 5 minutes – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur iPhone et iPad : lecteur de l’App Store, identifiants Xtream et envoi de l’image vers la télé avec AirPlay.',
  },
  'android-phone': {
    title: 'IPTV sur téléphone Android, puis vers la télé – Osiris IPTV',
    description: 'Osiris IPTV montre comment régler IPTV sur téléphone Android ou tablette : lecteur Google Play, saisie des identifiants et envoi vers la télévision.',
  },
  'windows-pc': {
    title: 'Installer IPTV sur PC Windows avec VLC – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur PC Windows : lien M3U dans VLC ou code Xtream dans un lecteur de bureau, et remèdes aux plantages.',
  },
  mac: {
    title: 'Installer IPTV sur Mac avec VLC ou macOS – Osiris IPTV',
    description: 'Osiris IPTV montre comment installer IPTV sur Mac : lien M3U dans VLC via Fichier puis Ouvrir un flux réseau, ou code Xtream, et remèdes aux erreurs.',
  },
};
