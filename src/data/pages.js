// Pages de contenu servies par app/[slug]/page.js. Chaque bloc suit le balisage de src/lib/rich.jsx.
// Faits : uniquement les faits confirmés (playbook section 4). Pas de nom de chaîne promis, pas de note.
import { guides } from './guides.js';

const hubLink = {
  firestick: 'installation d’IPTV sur Firestick et Fire TV',
  'android-tv': 'installation d’IPTV sur Android TV et Google TV',
  'samsung-tv': 'installation d’IPTV sur Samsung Smart TV',
  'lg-tv': 'installation d’IPTV sur LG TV (webOS)',
  'apple-tv': 'installation d’IPTV sur Apple TV (tvOS)',
  'mag-box': 'installation d’IPTV sur box MAG',
  iphone: 'installation d’IPTV sur iPhone et iPad',
  'android-phone': 'installation d’IPTV sur téléphone et tablette Android',
  'windows-pc': 'installation d’IPTV sur PC Windows',
  mac: 'installation d’IPTV sur Mac et macOS',
};
const cellLink = {
  firestick: 'installer IPTV sur Firestick',
  'android-tv': 'installer IPTV sur Android TV',
  'samsung-tv': 'installer IPTV sur Samsung TV',
  'lg-tv': 'installer IPTV sur LG TV',
  'apple-tv': 'installer IPTV sur Apple TV',
  'mag-box': 'installer IPTV sur box MAG',
  iphone: 'installer IPTV sur iPhone',
  'android-phone': 'IPTV sur téléphone Android',
  'windows-pc': 'installer IPTV sur PC Windows',
  mac: 'installer IPTV sur Mac',
};
const gp = (g) => `/installation/${g.slug}/`;

export const pages = {
  chaines: {
    meta: 'channels',
    h1: 'Chaînes IPTV : 40 000+ chaînes classées en six groupes',
    lead: 'Osiris IPTV donne accès à plus de 40 000 chaînes IPTV en direct, avec des chaînes de France, d’Europe et du reste du monde. Nous décrivons l’offre par groupes plutôt que par noms de chaînes, car une liste de noms vieillit vite. Ce qui compte, c’est de savoir comment la trouver et la tester.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Chaînes', href: '/chaines/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Comment les chaînes IPTV sont rangées en six groupes' },
          { t: 'p', x: 'Dans le lecteur, chaque chaîne se trouve dans l’un des groupes ci-dessous. Le total de 40 000+ comprend des chaînes en de nombreuses langues : une grande partie ne vous servira pas, et c’est normal. Les favoris existent pour cela.' },
          {
            t: 'cards', cols: 3,
            items: [
              { icon: 'ball', title: 'Sport', body: 'Chaînes de sport en direct et retransmissions du jour, de France, d’Europe et d’ailleurs. Ouvrez ce groupe en premier un soir de match.' },
              { icon: 'film', title: 'Films', body: 'Des chaînes qui diffusent des films toute la journée, à côté de la bibliothèque à la demande de plus de 200 000 titres, séries comprises.' },
              { icon: 'tv', title: 'Séries', body: 'Chaînes de séries, de comédies et de téléréalité, et des séries à la demande que l’on reprend à l’épisode un.' },
              { icon: 'kids', title: 'Jeunesse', body: 'Les chaînes pour enfants dans un groupe à part : un jeune spectateur reste dans une seule liste.' },
              { icon: 'news', title: 'Actualités', body: 'Chaînes d’information en continu, françaises et étrangères, utiles le matin comme en soirée.' },
              { icon: 'globe', title: 'International', body: 'Chaînes dans de nombreuses langues pour les foyers qui regardent en plusieurs langues.' },
            ],
          },
        ],
      },
      {
        alt: true, narrow: true,
        blocks: [
          { t: 'h2', x: 'Trouver une chaîne précise dans une si grande liste' },
          {
            t: 'table', caption: 'Quatre façons de retrouver ce que vous cherchez',
            head: ['Méthode', 'Où la trouver', 'Quand l’utiliser'],
            rows: [
              ['Recherche par nom', 'Loupe en haut de la liste de chaînes', 'Vous connaissez la chaîne'],
              ['Groupes', 'Menu de gauche ou onglets du lecteur', 'Vous cherchez un type de programme'],
              ['Favoris', 'Appui long sur une chaîne, puis ajouter aux favoris', 'Les dix chaînes que vous regardez vraiment'],
              ['Guide des programmes', 'Onglet Guide, ou touche EPG de la télécommande', 'Vous voulez savoir ce qui passe ce soir'],
            ],
          },
          { t: 'h2', x: 'Vérifier une chaîne avant de vous engager' },
          { t: 'p', x: 'Aucune liste de noms ne remplace un test sur votre écran. Pendant l’[essai gratuit sur WhatsApp](/essai-gratuit/), cherchez les cinq chaînes ou compétitions qui motivent votre achat, un jour de diffusion réel. Si l’une manque, dites-le nous avant de choisir une durée.' },
          { t: 'p', x: 'Les chaînes IPTV se lisent dans la qualité du flux d’origine : de la SD au Full HD, et en 4K quand le flux le propose. Un écran 4K n’améliore pas une chaîne diffusée en SD.' },
          { t: 'p', x: 'Chaque formule donne accès à toutes ces chaînes IPTV, dès 5,00 € par mois sur 12 mois. Les [tarifs de 3 à 12 mois](/tarifs/) détaillent les durées.' },
          { t: 'h2', x: 'Et les films et séries à la demande' },
          { t: 'p', x: 'La bibliothèque compte plus de 200 000 films et séries, rangés par genre et par année. Chaque titre se lance quand vous voulez, sans grille horaire. Le détail des fonctions figure dans le tableau d’[IPTV 4K et guide des programmes](/fonctionnalites/).' },
        ],
      },
    ],
    cta: {
      title: 'Voir ces chaînes sur votre écran',
      text: 'Demandez l’essai gratuit, puis comparez avec la [grille de prix](/tarifs/) pour choisir la durée.',
      waText: 'Bonjour Osiris IPTV, je voudrais tester ces chaînes sur mon écran. Mon appareil est : ',
      waLabel: 'Essayer gratuitement',
    },
  },

  fonctionnalites: {
    meta: 'features',
    h1: 'IPTV 4K, guide des programmes et trois écrans : ce que contient chaque formule',
    lead: 'Toutes les formules d’Osiris IPTV offrent la même IPTV 4K (quand la source existe), le même catalogue et les mêmes fonctions. Seuls la durée et le nombre d’écrans changent, à partir de 5,00 € par mois sur 12 mois. Ce tableau liste ce qui est inclus, sans option cachée à payer en plus.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Fonctionnalités', href: '/fonctionnalites/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'L’IPTV 4K et le reste : inclus dans toutes les formules' },
          {
            t: 'table', caption: 'Fonction, contenu et ce que cela change pour vous',
            head: ['Fonction', 'Ce que vous obtenez', 'Ce que cela change'],
            rows: [
              ['Chaînes en direct', '40 000+ chaînes classées en six groupes', 'Un seul endroit pour le sport, le cinéma, l’information et la jeunesse'],
              ['Films et séries', '200 000+ titres à la demande', 'Regarder sans grille horaire'],
              ['Qualité', 'Flux 4K et Full HD là où la source existe', 'Image nette sur un grand écran compatible'],
              ['Guide des programmes', 'EPG pour la télévision en direct', 'Savoir ce qui passe ce soir sans zapper'],
              ['Identifiants', 'Xtream Codes et lien M3U', 'Compatible avec la plupart des lecteurs'],
              ['Écrans', '1, 2 ou 3 lectures simultanées selon la formule', 'Un tarif adapté à la taille du foyer'],
              ['Disponibilité', '99,9 % de disponibilité des serveurs', 'Peu de coupures côté service'],
              ['Assistance', 'WhatsApp, 24 h/24', 'Une réponse à l’heure où vous en avez besoin'],
              ['Essai', 'Gratuit, sur demande', 'Tester avant de payer'],
              ['Remboursement', '5 jours si un problème technique persiste', 'Un recours clair en cas de panne durable'],
            ],
          },
          { t: 'h2', x: 'Ce qui dépend de vous' },
          { t: 'p', x: 'Pour profiter de l’IPTV 4K, il faut un écran 4K, une chaîne ou un film proposé en 4K et une connexion assez rapide. La qualité réelle dépend de votre connexion et de votre appareil. En Full HD, comptez de l’ordre de 8 Mbit/s par écran ; en 4K, plus. Le guide sur les [frais cachés d’un abonnement IPTV](/blog/frais-caches-abonnement-iptv/) détaille la connexion, et la page des [appareils compatibles](/appareils/) liste les systèmes pris en charge.' },
          { t: 'note', x: 'Un lecteur IPTV est une application séparée : certains sont gratuits, d’autres payants. Son prix, fixé par son éditeur, n’est pas inclus dans la formule.' },
          { t: 'h2', x: 'Comment lire le nombre d’écrans' },
          { t: 'p', x: 'Un écran correspond à une lecture en cours. Si deux téléviseurs lisent en même temps, il vous faut deux écrans. Le téléphone qui ne lit pas à ce moment-là n’en consomme pas. Les [formules de 3, 6 et 12 mois](/tarifs/) affichent chaque combinaison.' },
        ],
      },
    ],
    cta: {
      title: 'Voir si cela correspond à votre foyer',
      text: 'Testez l’IPTV 4K sur votre écran avec l’essai gratuit, faites le total de vos abonnements, ou posez votre question à l’assistance.',
      waText: 'Bonjour Osiris IPTV, j’ai une question sur les fonctions incluses : ',
      waLabel: 'Poser une question',
      href: '/essai-gratuit/', hrefLabel: 'Demander un essai',
    },
  },

  appareils: {
    meta: 'devices',
    h1: 'Appareils compatibles IPTV : de la clé Fire TV au Mac',
    lead: 'Avant de commander, consultez la liste des appareils compatibles IPTV : un lecteur doit exister pour votre téléviseur ou votre box. Le tableau ci-dessous donne, pour dix familles d’appareils, le type de connexion à utiliser et le guide d’installation qui correspond.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Appareils', href: '/appareils/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Les appareils compatibles IPTV, famille par famille' },
          {
            t: 'table', caption: 'Appareil, type de connexion et guide',
            head: ['Appareil', 'Connexion', 'Guide'],
            rows: guides.map((g) => [g.device, g.login, `[${cellLink[g.key]}](${gp(g)})`]),
          },
          { t: 'h2', x: 'Si votre téléviseur est ancien' },
          { t: 'p', x: 'Un téléviseur de plus de dix ans n’a souvent pas de lecteur IPTV et ne figure pas parmi les appareils compatibles IPTV sans clé externe. Une clé Fire TV ou une box Android TV branchée en HDMI règle la question pour quelques dizaines d’euros, et fonctionne sur tous les téléviseurs récents ou non. Le [guide d’installation d’IPTV sur Firestick](/installation/installer-iptv-firestick/) montre le chemin le plus court.' },
          { t: 'h2', x: 'Combien d’appareils avec une formule ?' },
          { t: 'p', x: 'Vous pouvez installer le lecteur sur autant d’appareils que vous voulez : ce sont les lectures en même temps qui comptent. La [grille de prix](/tarifs/) indique les formules 1, 2 et 3 écrans.' },
        ],
      },
    ],
    cta: {
      title: 'Un doute sur votre modèle ?',
      text: 'Un modèle absent des appareils compatibles IPTV ? Envoyez-nous la référence de votre téléviseur ou de votre box : nous répondons avec le guide adapté.',
      waText: 'Bonjour Osiris IPTV, voici la référence de mon appareil : ',
      waLabel: 'Envoyer mon modèle',
      href: '/installation/', hrefLabel: 'Ouvrir les guides',
    },
  },

  installation: {
    meta: 'setup',
    h1: 'Installer IPTV sur dix appareils : choisissez le vôtre',
    lead: 'Cette page sert de plan : choisissez votre appareil, suivez ses étapes et consultez le tableau des remèdes si une étape bloque. Pour installer IPTV, quel que soit l’appareil, le travail comporte quatre parties : un lecteur, un type de connexion, vos identifiants et un premier chargement des listes.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Installation', href: '/installation/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Choisissez votre appareil' },
          {
            t: 'cards', cols: 2,
            items: guides.map((g) => ({
              title: g.device,
              body: `${g.short}. Connexion : ${g.login}.`,
              href: gp(g),
              linkText: hubLink[g.key],
            })),
          },
        ],
      },
      {
        alt: true, narrow: true,
        blocks: [
          { t: 'h2', x: 'Installer IPTV : quel type d’identifiants choisir ?' },
          {
            t: 'table', caption: 'Xtream Codes, lien M3U ou portail : le bon choix par usage',
            head: ['Type', 'Ce que vous saisissez', 'Avantage', 'Limite'],
            rows: [
              ['Xtream Codes', 'Adresse du serveur, utilisateur, mot de passe', 'Catégories, films, séries et guide chargés ensemble', 'Trois champs à taper sans erreur'],
              ['Lien M3U', 'Un seul lien long', 'Marche dans VLC et dans presque tout lecteur', 'Pas toujours de catégories ni de guide'],
              ['Portail MAC', 'URL du portail et adresse MAC de la box', 'Rien à saisir à chaque fois', 'Réservé aux box MAG'],
            ],
          },
          { t: 'h2', x: 'Ce que tout le monde doit préparer' },
          {
            t: 'ul',
            items: [
              'Une connexion stable : comptez environ 8 Mbit/s par écran en Full HD.',
              'Vos identifiants : [demandez-les sur WhatsApp](wa:trial) avec votre appareil.',
              'Un quart d’heure tranquille pour installer IPTV, et la télécommande à portée de main.',
            ],
          },
          { t: 'p', x: 'Si une étape se passe mal, voyez [quand l’IPTV ne fonctionne plus](/assistance/) : le tableau trie les symptômes. Vous hésitez encore sur l’appareil ? Les [appareils compatibles avec l’IPTV](/appareils/) sont comparés avant achat.' },
        ],
      },
    ],
    cta: {
      title: 'Besoin d’un guide pour un autre appareil ?',
      text: 'Écrivez-nous le modèle : nous indiquons le lecteur qui convient et les étapes pour installer IPTV sur votre appareil.',
      waText: 'Bonjour Osiris IPTV, je voudrais de l’aide pour installer l’IPTV sur : ',
      waLabel: 'Demander de l’aide',
    },
  },

  assistance: {
    meta: 'support',
    h1: 'L’IPTV ne fonctionne plus : écran noir, erreurs et liste vide',
    lead: 'Quand l’IPTV ne fonctionne plus, la cause est le plus souvent dans l’appareil, la connexion ou la saisie des identifiants, rarement dans la chaîne elle-même. Ce tableau associe chaque symptôme à sa cause probable et à un remède à essayer dans l’ordre.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Assistance', href: '/assistance/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Quand l’IPTV ne fonctionne plus : symptôme, cause et remède' },
          {
            t: 'table', caption: 'Tableau des pannes courantes',
            head: ['Symptôme', 'Cause probable', 'Remède à essayer'],
            rows: [
              ['Écran noir avec le son', 'Décodeur matériel ou résolution trop haute', 'Passez la sortie en 1080p, ou changez le lecteur vidéo dans les réglages de l’application'],
              ['« Identifiants incorrects »', 'Espace en fin de champ, majuscule oubliée', 'Retapez chaque champ, sans copier-coller d’espace'],
              ['La liste est vide', 'Mauvais onglet, ou playlist à actualiser', 'Ouvrez la télévision en direct, puis actualisez la playlist'],
              ['Une seule chaîne saccade', 'La chaîne elle-même', 'Ouvrez trois autres chaînes : si elles passent, signalez celle-ci'],
              ['Tout saccade le soir', 'Réseau domestique chargé', 'Branchez un câble Ethernet, ou rapprochez le routeur'],
              ['Le guide est vide', 'Première synchronisation pas finie', 'Attendez quelques minutes, puis relancez l’application'],
              ['L’application se ferme', 'Version ancienne ou mémoire pleine', 'Mettez à jour, libérez de la place, redémarrez l’appareil'],
              ['Rien ne marche sur aucun appareil', 'Côté service ou abonnement expiré', 'Écrivez-nous avec l’heure et la chaîne : nous vérifions le serveur'],
            ],
          },
          { t: 'h2', x: 'Ce qu’il faut nous envoyer' },
          {
            t: 'ul',
            items: [
              'Le modèle de l’appareil et le nom du lecteur',
              'Ce que vous voyez, idéalement avec une photo de l’écran',
              'L’heure du problème et la chaîne concernée',
              'Les étapes déjà essayées',
            ],
          },
          { t: 'p', x: 'Avec ces quatre éléments, la première réponse est la bonne dans la plupart des cas, même quand l’IPTV ne fonctionne plus sur tous vos appareils. Si le problème technique persiste, le [remboursement sous 5 jours](/remboursement/) s’applique. Vous n’avez pas encore installé ? Voyez d’abord les [guides d’installation par appareil](/installation/).' },
        ],
      },
    ],
    cta: {
      title: 'Écrire à l’assistance',
      text: 'Si votre IPTV ne fonctionne plus malgré ces remèdes, nous répondons sur WhatsApp à toute heure. Joignez la photo de l’écran et le modèle.',
      waText: 'Bonjour Osiris IPTV, j’ai un problème sur mon abonnement. Voici l’appareil, l’heure et ce que je vois : ',
      waLabel: 'Écrire à l’assistance',
    },
  },

  'essai-gratuit': {
    meta: 'freeTrial',
    h1: 'Essai IPTV gratuit : testez sur votre propre écran avant de payer',
    lead: 'Un essai IPTV gratuit se demande par WhatsApp : indiquez votre appareil, nous envoyons des identifiants de test, et vous vérifiez les chaînes, la fluidité et le guide chez vous. Aucun paiement n’est demandé pour le test. Voici comment le mener pour qu’il vous apprenne vraiment quelque chose.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Essai gratuit', href: '/essai-gratuit/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Comment demander votre essai IPTV gratuit' },
          {
            t: 'steps',
            items: [
              { title: 'Écrire sur WhatsApp', body: 'Le bouton ci-dessous ouvre une conversation avec un message prêt : il suffit de compléter votre appareil. [Demander l’essai](wa:trial) prend une minute.' },
              { title: 'Recevoir les identifiants', body: 'Nous répondons avec le type de connexion adapté à votre appareil : Xtream Codes, lien M3U ou portail.' },
              { title: 'Installer le lecteur', body: 'Suivez le guide de votre appareil dans les [guides d’installation par appareil](/installation/).' },
              { title: 'Tester pendant l’essai', body: 'Passez la liste ci-dessous, puis dites-nous ce qui manque ou ce qui accroche.' },
            ],
          },
          { t: 'h2', x: 'La liste de ce qu’il faut vérifier' },
          {
            t: 'table', caption: 'Quoi tester, comment, et ce que vous devez constater',
            head: ['À tester', 'Comment', 'Résultat attendu'],
            rows: [
              ['Vos cinq chaînes essentielles', 'Cherchez-les par nom dans la liste', 'Les cinq se trouvent et se lisent'],
              ['Un événement en direct', 'Lancez-le à l’heure de la diffusion', 'Pas de saccades, image stable'],
              ['Un film à la demande', 'Ouvrez un titre en 4K si votre écran le gère', 'Démarrage rapide, son synchronisé'],
              ['Le guide des programmes', 'Ouvrez la grille du soir', 'Les horaires s’affichent'],
              ['Un deuxième écran', 'Lancez une autre chaîne en même temps', 'Les deux lisent, si votre formule le permet'],
            ],
          },
          { t: 'p', x: 'Pendant l’essai, ouvrez aussi un film : la bibliothèque compte 200 000+ films et séries, et la liste 40 000+ chaînes, de quoi vérifier vos cinq chaînes essentielles.' },
          { t: 'p', x: 'Testez à l’heure où vous regardez d’habitude : le soir, quand le réseau de la maison est le plus sollicité. Quand le test vous convient, choisissez parmi les [formules de 3, 6 et 12 mois](/tarifs/).' },
        ],
      },
    ],
    cta: {
      title: 'Prêt à tester ?',
      text: 'Un message suffit pour lancer votre essai IPTV gratuit. Précisez le nombre d’écrans que vous voudriez, nous préparons le test.',
      waText: 'Bonjour Osiris IPTV, je voudrais un essai gratuit. Mon appareil est : ; je regarde sur ce nombre d’écrans : ',
      waLabel: 'Demander l’essai',
    },
  },

  revendeur: {
    meta: 'reseller',
    h1: 'Revendeur IPTV : forfaits de crédits de 120 à 600',
    lead: 'Pour devenir revendeur IPTV chez Osiris IPTV, vous achetez un forfait de 120 à 600 crédits ; le tarif revendeur vous est donné sur WhatsApp. Un crédit correspond à un mois de connexion pour un client sur un écran. Cette page explique le calcul, pour savoir quel forfait correspond à votre clientèle.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Revendeur', href: '/revendeur/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Le fonctionnement des crédits' },
          { t: 'p', x: 'Un crédit vaut un mois pour un écran. Un client qui prend 3 mois sur un écran consomme 3 crédits, un client à 12 mois sur 2 écrans en consomme 24. Les crédits ne sont pas liés à une date : ils se dépensent au rythme de vos ventes.' },
          {
            t: 'table', caption: 'Exemples de consommation de crédits',
            head: ['Vente', 'Calcul', 'Crédits'],
            rows: [
              ['1 client, 3 mois, 1 écran', '3 mois × 1 écran', '3'],
              ['1 client, 12 mois, 1 écran', '12 mois × 1 écran', '12'],
              ['1 client, 6 mois, 2 écrans', '6 mois × 2 écrans', '12'],
              ['10 clients, 12 mois, 1 écran', '10 × 12', '120'],
            ],
          },
          { t: 'h2', x: 'Choisir un forfait de revendeur IPTV' },
          { t: 'p', x: 'Comptez vos clients et leurs durées moyennes : 120 crédits couvrent par exemple dix clients sur 12 mois. Le plus gros forfait (600 crédits) convient à un revendeur IPTV qui sert une clientèle plus large. Écrivez-nous votre estimation : nous vous donnons le tarif revendeur et le délai de livraison.' },
          { t: 'note', x: 'Vos clients sont les vôtres : vous fixez vos prix et vous assurez le premier contact. Nous restons disponibles pour les questions techniques que vous nous transmettez.' },
          { t: 'p', x: 'Pour vos clients finaux, les [tarifs de 3 à 12 mois](/tarifs/) servent de repère. Avant d’engager un forfait, [testez le service](/essai-gratuit/) comme un client le ferait.' },
        ],
      },
    ],
    cta: {
      title: 'Le tarif revendeur',
      text: 'Revendeur IPTV, indiquez le forfait qui vous intéresse et le nombre de clients visé : nous vous envoyons le tarif.',
      waText: wa_reseller(),
      waLabel: 'Contactez-nous pour le tarif revendeur',
    },
  },

  faq: {
    meta: 'faq',
    h1: 'Questions fréquentes sur l’IPTV, les prix et l’installation',
    lead: 'Ces questions fréquentes sur l’IPTV viennent de ce que l’assistance entend le plus souvent : les prix, l’essai, les écrans, les appareils et le remboursement. Chaque réponse renvoie à la page qui détaille le sujet.',
    faq: true,
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'FAQ', href: '/faq/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Questions fréquentes sur l’IPTV avant de commander' },
          {
            t: 'faq',
            items: [
              { q: 'Combien coûte un abonnement ?', a: 'Pour un écran : 29,99 € les 3 mois, 44,99 € les 6 mois, 59,99 € les 12 mois, soit 5,00 € par mois. Pour deux et trois écrans, voyez le [prix de l’abonnement IPTV](/tarifs/) selon la formule.' },
              { q: 'Y a-t-il un essai gratuit ?', a: 'Oui, sur demande par WhatsApp. La démarche et la liste de contrôle sont dans l’[essai IPTV gratuit sur WhatsApp](/essai-gratuit/).' },
              { q: 'Quelle durée choisir ?', a: 'Trois mois pour tester en famille, douze mois pour le prix mensuel le plus bas. La formule 6 mois est un entre-deux.' },
              { q: 'Combien de chaînes et de films ?', a: 'Plus de 40 000 chaînes en direct et plus de 200 000 films et séries à la demande, détaillés dans la [liste des chaînes IPTV](/chaines/).' },
              { q: 'Faut-il écrire Osiris IPTV ou OsirisIPTV ?', a: 'Nous écrivons Osiris IPTV. OsirisIPTV et osirisiptv sont deux graphies fréquentes dans les recherches : elles mènent au même site.' },
            ],
          },
          { t: 'h2', x: 'Écrans et appareils' },
          {
            t: 'faq',
            items: [
              { q: 'Que veut dire « un écran » ?', a: 'Une lecture en cours. Deux téléviseurs qui lisent ensemble demandent deux écrans, même si vous avez installé l’application sur quatre appareils.' },
              { q: 'Mon téléviseur est-il compatible ?', a: 'La plupart des téléviseurs et des box le sont. Vérifiez sur la page des [appareils compatibles](/appareils/), ou envoyez-nous la référence.' },
              { q: 'Quel type d’identifiants me sera donné ?', a: 'Xtream Codes ou lien M3U selon l’application ; un portail avec adresse MAC pour une box MAG. Le choix est expliqué dans les [guides d’installation par appareil](/installation/).' },
              { q: 'Puis-je regarder en 4K ?', a: 'Oui, quand la chaîne ou le film est proposé en 4K et que votre écran et votre connexion le permettent. Les détails sont sur la page d’[IPTV 4K et guide des programmes](/fonctionnalites/).' },
            ],
          },
          { t: 'h2', x: 'Panne et remboursement' },
          {
            t: 'faq',
            items: [
              { q: 'Que faire si une chaîne ne marche plus ?', a: 'Ouvrez trois autres chaînes. Si elles lisent, signalez la première à l’assistance. Sinon, ouvrez la page [quand l’IPTV ne fonctionne plus](/assistance/).' },
              { q: 'Comment fonctionne le remboursement ?', a: 'Un problème technique qui persiste après l’aide de l’assistance ouvre droit à un remboursement sous 5 jours. Les cas et la démarche sont expliqués dans les [conditions du remboursement sous 5 jours](/remboursement/).' },
              { q: 'Peut-on revendre l’abonnement ?', a: 'Pas avec un abonnement particulier. Les revendeurs ont leurs propres [forfaits de crédits pour revendeur](/revendeur/).' },
            ],
          },
        ],
      },
    ],
    cta: {
      title: 'Votre question n’est pas là ?',
      text: 'Votre question ne figure pas dans ces questions fréquentes sur l’IPTV ? Écrivez-nous sur WhatsApp : la réponse part avec le lien utile.',
      waText: 'Bonjour Osiris IPTV, j’ai une question : ',
      waLabel: 'Poser ma question',
    },
  },

  'a-propos': {
    meta: 'about',
    h1: 'À propos d’Osiris IPTV : qui répond et pourquoi un seul abonnement',
    lead: 'Osiris IPTV vend un abonnement IPTV pensé pour les foyers qui paient plusieurs abonnements TV et streaming à la fois. Cette page dit comment nous travaillons, qui répond aux messages et ce que nous promettons.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'À propos', href: '/a-propos/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Ce que nous faisons' },
          { t: 'p', x: 'Nous vendons [un seul abonnement IPTV](/), en trois durées et trois nombres d’écrans, avec 40 000+ chaînes et 200 000+ films et séries. Notre idée est simple : un foyer qui additionne ses abonnements paie souvent plus qu’il ne pense, et voit les dates de renouvellement s’accumuler.' },
          { t: 'h2', x: 'Qui répond aux messages' },
          { t: 'p', x: 'L’équipe d’assistance répond sur WhatsApp, à toute heure. Il n’y a ni numéro surtaxé ni formulaire de ticket : le premier message suffit. Les [conseils sur l’abonnement IPTV](/blog/) du blog sont écrits par cette équipe et signés ainsi, sans nom inventé.' },
          { t: 'h2', x: 'Le nom du site' },
          { t: 'p', x: 'Le nom s’écrit Osiris IPTV. Dans les moteurs de recherche, il se tape aussi OsirisIPTV ou osirisiptv, et toutes ces graphies ouvrent le même site.' },
          { t: 'h2', x: 'Ce que nous promettons' },
          {
            t: 'ul',
            items: [
              'Des prix affichés en euros, sans option cachée.',
              'Un essai gratuit avant tout paiement : [le détail de l’essai IPTV gratuit](/essai-gratuit/).',
              'Un remboursement sous 5 jours si un problème technique persiste.',
              'Des réponses claires : ce qui est inclus se trouve dans [ce que contient chaque formule](/fonctionnalites/).',
            ],
          },
          { t: 'note', x: 'Les noms et logos de services cités sur ce site, comme ceux de plateformes de streaming, appartiennent à leurs propriétaires. Osiris IPTV n’a aucun lien avec ces marques et les cite seulement pour illustrer des catégories de dépenses.' },
        ],
      },
    ],
    cta: {
      title: 'Nous écrire',
      text: 'Une question avant de commander ? Passez par la [page de contact](/contact/) ou écrivez directement.',
      waText: 'Bonjour Osiris IPTV, j’ai une question avant de commander : ',
      waLabel: 'Écrire sur WhatsApp',
    },
  },

  contact: {
    meta: 'contact',
    h1: 'Contacter Osiris IPTV sur WhatsApp, à toute heure',
    lead: 'Le moyen le plus rapide de joindre Osiris IPTV est un message WhatsApp, à toute heure. Nous n’avons ni ligne téléphonique ni formulaire de ticket. Cette page indique quoi mettre dans le premier message selon votre sujet, pour que la première réponse soit la bonne.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Contact', href: '/contact/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Quoi écrire, selon le sujet' },
          {
            t: 'table', caption: 'Liste pour le premier message',
            head: ['Sujet', 'À nous envoyer', 'Pourquoi'],
            rows: [
              ['Essai gratuit', 'Appareil et modèle, nombre d’écrans', 'Nous choisissons le bon type d’identifiants'],
              ['Choix de formule', 'Nombre de téléviseurs, lesquels lisent ensemble, durée', 'Nous confirmons les écrans nécessaires'],
              ['Panne', 'Appareil, application, ce que vous voyez, heure, photo', 'Nous vérifions côté serveur'],
              ['Remboursement', 'Le problème, les étapes essayées, la date de commande', 'La fenêtre de 5 jours couvre les pannes techniques'],
              ['Crédits revendeur', 'Taille du forfait, nombre de clients', 'Nous confirmons prix et livraison'],
            ],
          },
          { t: 'h2', x: 'Où trouver la réponse sans attendre' },
          { t: 'p', x: 'Pour comprendre l’offre avant d’écrire, lisez [l’abonnement IPTV en bref](/). Beaucoup de questions ont une réponse écrite : les [réponses aux questions fréquentes sur l’IPTV](/faq/) pour les prix et les écrans, la page [quand l’IPTV ne fonctionne plus](/assistance/) pour les erreurs. Pour une commande, passez par la [grille de prix](/tarifs/).' },
          { t: 'p', x: 'Nous répondons dans l’ordre d’arrivée des messages. Pour accélérer, regroupez tout dans un seul message plutôt que d’en envoyer cinq.' },
        ],
      },
    ],
    cta: {
      title: 'Ouvrir la conversation',
      text: 'Le bouton ouvre WhatsApp avec un message prêt à compléter.',
      waText: 'Bonjour Osiris IPTV, ',
      waLabel: 'Écrire sur WhatsApp',
    },
  },

  conditions: {
    meta: 'terms',
    h1: 'Conditions de vente',
    lead: 'Ces conditions décrivent ce que couvre un abonnement Osiris IPTV et ce que nous attendons de vous. En commandant, vous les acceptez.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Conditions de vente', href: '/conditions/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Le service' },
          { t: 'p', x: 'Osiris IPTV vend un abonnement à un service IPTV pour la durée et le nombre d’écrans choisis. Les fonctions sont celles de la page sur [ce que contient chaque formule](/fonctionnalites/). Le contenu des chaînes est fourni tel que diffusé à la source et peut changer.' },
          { t: 'h2', x: 'Écrans et usage' },
          { t: 'p', x: 'Une formule couvre le nombre d’écrans indiqué sur sa carte, lisant au même moment. Vos identifiants sont pour votre foyer : ne les publiez pas et ne les revendez pas sans compte revendeur.' },
          { t: 'h2', x: 'Paiement et livraison' },
          { t: 'p', x: 'La commande et le paiement se font selon les modalités convenues avec l’assistance sur WhatsApp. Les identifiants sont envoyés après confirmation du paiement. Les prix sont ceux de la [grille de prix](/tarifs/) au moment de la commande.' },
          { t: 'h2', x: 'Remboursement' },
          { t: 'p', x: 'Une fenêtre de 5 jours s’applique aux problèmes techniques que nous ne parvenons pas à résoudre. Les [conditions du remboursement](/remboursement/) expliquent la démarche.' },
          { t: 'h2', x: 'Modifications et suspension' },
          { t: 'p', x: 'Nous pouvons modifier ces conditions ; la date de dernière revue figure sur cette page. Nous pouvons suspendre des identifiants utilisés en infraction avec ces conditions, par exemple partagés publiquement.' },
          { t: 'h2', x: 'Nous joindre' },
          { t: 'p', x: 'Pour toute question sur ces conditions, écrivez à l’assistance par la [page de contact](/contact/). Dernière revue : 21 décembre 2026.' },
        ],
      },
    ],
  },

  confidentialite: {
    meta: 'privacy',
    h1: 'Politique de confidentialité',
    lead: 'Osiris IPTV collecte le moins de données possible. Cette page dit lesquelles, pourquoi, combien de temps elles sont gardées et comment les faire effacer.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Confidentialité', href: '/confidentialite/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Ce que nous collectons' },
          { t: 'p', x: 'Quand vous nous écrivez sur WhatsApp, nous voyons votre numéro et le contenu de vos messages. Pour une commande, nous gardons la formule choisie, la date et les identifiants que nous vous avons envoyés. Le site lui-même n’a pas de compte client ni de formulaire.' },
          { t: 'h2', x: 'Le calculateur' },
          { t: 'p', x: 'Les montants que vous saisissez dans le calculateur d’abonnements restent dans votre navigateur. Ils ne sont envoyés que si vous appuyez sur le bouton WhatsApp, et seulement dans le message que vous voyez avant l’envoi.' },
          { t: 'h2', x: 'Pourquoi' },
          { t: 'p', x: 'Ces données servent à répondre, à livrer votre abonnement et à traiter un remboursement ou une panne. Nous ne les vendons pas.' },
          { t: 'h2', x: 'Durée de conservation et effacement' },
          { t: 'p', x: 'Nous gardons les messages le temps du service puis une durée raisonnable après son terme. Pour demander l’effacement, écrivez-nous depuis la [page de contact](/contact/).' },
          { t: 'h2', x: 'Mesure d’audience' },
          { t: 'p', x: 'Ce site n’utilise pas de cookie publicitaire. Si une mesure d’audience est ajoutée plus tard, cette page sera mise à jour avant son activation.' },
        ],
      },
    ],
  },

  remboursement: {
    meta: 'refund',
    h1: 'Remboursement sous 5 jours',
    lead: 'Si un problème technique persiste malgré l’aide de l’assistance, vous êtes remboursé dans les 5 jours qui suivent la commande. Voici ce qui est couvert, comment faire la demande et ce qui ne l’est pas.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Remboursement', href: '/remboursement/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Ce qui est couvert' },
          { t: 'p', x: 'Un problème technique, côté service ou appareil, que l’assistance ne parvient pas à résoudre dans les 5 jours suivant la commande : chaînes qui ne chargent pas, identifiants qui ne marchent pas, coupures répétées sur un réseau correct.' },
          { t: 'h2', x: 'Comment faire la demande' },
          {
            t: 'ol',
            items: [
              'Écrivez à l’assistance par WhatsApp et décrivez le problème avec une photo de l’écran.',
              'Suivez les remèdes proposés : ils permettent souvent de régler la panne.',
              'Si rien ne change dans les 5 jours, dites-le : nous traitons le remboursement.',
            ],
          },
          { t: 'h2', x: 'Ce qui n’est pas couvert' },
          { t: 'p', x: 'Un changement d’avis sans problème technique, un appareil non compatible signalé avant l’achat dans les [appareils compatibles](/appareils/), ou le prix d’un lecteur payant acheté séparément. C’est pourquoi nous conseillons l’[essai gratuit](/essai-gratuit/) avant la commande.' },
          { t: 'p', x: 'Pour les questions de paiement, voyez les [conditions de vente](/conditions/).' },
        ],
      },
    ],
  },

  'informations-editeur': {
    meta: 'publisher',
    h1: 'Informations éditeur',
    lead: 'Cette page donne les informations sur l’éditeur du site Osiris IPTV, le moyen de le joindre et la marche à suivre pour signaler une erreur ou un contenu à corriger.',
    crumbs: [{ label: 'Accueil', href: '/' }, { label: 'Informations éditeur', href: '/informations-editeur/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Éditeur du site' },
          { t: 'p', x: 'Le site osirisiptv.vip est édité par Osiris IPTV, qui vend un abonnement IPTV. Le moyen de contact unique est la messagerie WhatsApp, accessible depuis la [page de contact](/contact/).' },
          { t: 'h2', x: 'Signaler un contenu ou une erreur' },
          { t: 'p', x: 'Si vous constatez une erreur sur une page, ou si vous détenez des droits sur un élément cité, écrivez-nous en indiquant l’adresse de la page et la nature de la demande. Nous examinons chaque signalement et corrigeons ou retirons ce qui doit l’être.' },
          { t: 'h2', x: 'Marques citées' },
          { t: 'p', x: 'Les noms et logos de marques et de chaînes apparaissent sur ce site pour illustrer des catégories de services. Ils appartiennent à leurs propriétaires, et Osiris IPTV n’a aucun lien avec eux.' },
        ],
      },
    ],
  },
};

function wa_reseller() {
  return 'Bonjour Osiris IPTV, je voudrais le tarif revendeur. Forfait qui m’intéresse (120 à 600 crédits) : ';
}
