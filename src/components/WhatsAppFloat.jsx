'use client';
import { useEffect, useState } from 'react';
import { IconChat, IconClose } from './Icons';
import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('os-tip-closed')) return;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const closeTip = () => {
    setTip(false);
    sessionStorage.setItem('os-tip-closed', '1');
  };

  return (
    <div className="os-float">
      {tip && (
        <div className="os-float-tip" role="status">
          <p>Une question sur l’installation ou l’essai ? Écrivez-nous sur WhatsApp, à toute heure.</p>
          <button type="button" onClick={closeTip} aria-label="Fermer ce message"><IconClose width={18} height={18} /></button>
        </div>
      )}
      <a className="os-float-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Écrire à Osiris IPTV sur WhatsApp">
        <IconChat width={28} height={28} />
      </a>
    </div>
  );
}
