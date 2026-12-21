import Link from '@/components/Link';
import Logo from './Logo';
import { nav, site } from '@/config/site';

export default function Footer() {
  return (
    <footer className="os-footer">
      <div className="os-wrap os-footer-grid">
        <div className="os-footer-brand">
          <Link href="/" className="os-logo-link" aria-label="Osiris IPTV, accueil"><Logo /></Link>
          <p>{site.tagline}. Formules de 1 à 3 écrans, assistance sur WhatsApp à toute heure.</p>
        </div>
        <nav aria-label="Explorer" className="os-footer-col">
          <p className="os-footer-title">Explorer</p>
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/appareils/">Appareils compatibles</Link>
        </nav>
        <nav aria-label="Entreprise" className="os-footer-col">
          <p className="os-footer-title">Autour du service</p>
          {nav.more.slice(1).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Informations" className="os-footer-col">
          <p className="os-footer-title">Informations</p>
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="os-wrap os-footer-base">
        <p>&copy; {new Date().getFullYear()} Osiris IPTV. Tous droits réservés. Les marques citées appartiennent à leurs propriétaires, sans lien avec Osiris IPTV.</p>
      </div>
    </footer>
  );
}
