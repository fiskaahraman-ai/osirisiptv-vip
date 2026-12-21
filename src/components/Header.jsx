'use client';
import Link from '@/components/Link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { IconMenu, IconClose } from './Icons';
import { nav } from '@/config/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`os-header${open ? ' menu-open' : ''}`}>
      <div className="os-wrap os-header-row">
        <Link href="/" className="os-logo-link" aria-label="Osiris IPTV, accueil" onClick={close}>
          <Logo />
        </Link>
        <nav className="os-nav" aria-label="Navigation principale">
          {nav.main.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <div className="os-header-cta">
          <Link href="/essai-gratuit/" className="os-btn os-btn--sm">Essayer gratuitement</Link>
        </div>
        <button
          type="button"
          className="os-burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      <div id="mobile-menu" className={`os-drawer${open ? ' is-open' : ''}`}>
        <nav aria-label="Navigation mobile">
          <Link href="/" onClick={close}>Accueil</Link>
          {nav.main.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
          {nav.more.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
