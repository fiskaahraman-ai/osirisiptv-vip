import Link from '@/components/Link';

export const metadata = { title: 'Page introuvable | Osiris IPTV', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="os-sec">
      <div className="os-wrap os-narrow">
        <h1>Cette page n’existe pas</h1>
        <p className="os-lead">L’adresse a peut-être changé ou contient une faute de frappe. Voici les points de départ habituels.</p>
        <p><Link className="os-btn" href="/">Retour à Osiris IPTV</Link> <Link className="os-btn os-btn--ghost" href="/tarifs/">Voir la grille de prix</Link></p>
      </div>
    </section>
  );
}
