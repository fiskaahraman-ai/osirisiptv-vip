// Registre des images. Les sources sont dans assets/source (photos Pexels, usage commercial gratuit, copiées puis ré-encodées).
// scripts/images.mjs écrit public/img/<nom>-<largeur>.webp et src/data/image-manifest.json à partir de cette liste.
export const images = [
  // Bandeau d'accueil. Bureau : photo coupée à x=2050, prolongée à droite par un fondu vers le fond bordeaux (le texte occupe la droite).
  // Mobile : recadrage 3:2 de la photo entière, affiché au-dessus du texte.
  {
    name: 'foyer', source: 'foyer.jpg', hero: true, avifQuality: 50, quality: 70,
    desktop: { cut: { left: 0, top: 0, width: 2050, height: 1600 }, extendRight: 1250, fadeLen: 520, widths: [1280, 1600, 1920, 2400, 3000] },
    phone: { cut: { left: 0, top: 0, width: 2400, height: 1600 }, widths: [480, 640, 828, 1080] },
  },
  { name: 'tuile-1', source: 'tuile1.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'tuile-2', source: 'tuile2.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'tuile-3', source: 'tuile3.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'tuile-4', source: 'tuile4.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'tuile-5', source: 'tuile5.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'tuile-6', source: 'tuile6.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'tuile-7', source: 'tuile7.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'tuile-8', source: 'tuile8.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
];

export const imageAlt = {
  foyer: 'Un couple vu de dos, sur un canapé moutarde, regarde son abonnement IPTV sur un grand écran dans un salon en briques',
  'tuile-1': 'Ballon de football posé près du but sur un terrain éclairé la nuit',
  'tuile-2': 'Salle de cinéma vide aux fauteuils rouges face à un grand écran',
  'tuile-3': 'Détail d\u2019un vieux projecteur de cinéma avec sa bobine de pellicule',
  'tuile-4': 'Rue de ville luisante de pluie le soir sous les enseignes lumineuses',
  'tuile-5': 'Sommet rocheux éclairé par le soleil couchant au-dessus d\u2019une pente herbeuse',
  'tuile-6': 'Projecteur de cinéma ancien et ses deux bobines posé devant un mur de pierre',
  'tuile-7': 'Spectateur de dos, bras levés, devant une scène aux projecteurs bleus',
  'tuile-8': 'Stade éclairé de nuit par de hauts mâts de projecteurs',
};
