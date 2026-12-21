// Repère propre au site : un anneau doré (un « O ») et un point turquoise, tracé en SVG en ligne.
export function LogoMark({ size = 36 }) {
  return (
    <svg className="os-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#22121A" stroke="#D8B878" strokeOpacity="0.35" strokeWidth="2" />
      <circle cx="32" cy="32" r="15" fill="none" stroke="#D8B878" strokeWidth="7" />
      <circle cx="46" cy="18" r="5" fill="#2FA59A" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="os-logo">
      <LogoMark />
      <span className="os-logo-word">Osiris <span>IPTV</span></span>
    </span>
  );
}
