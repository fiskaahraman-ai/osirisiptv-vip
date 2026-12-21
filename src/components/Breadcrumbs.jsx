import Link from '@/components/Link';

export default function Breadcrumbs({ crumbs }) {
  return (
    <nav className="os-crumbs" aria-label="Fil d’Ariane">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.href}>
            {i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
