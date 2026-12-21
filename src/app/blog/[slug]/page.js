import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, blogPosting, graph } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Accueil', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: p.h1.split(':')[0], href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, title: p.title, description: p.description }, 'WebPage'),
    breadcrumb(crumbs),
    blogPosting(p, path),
  );
  return (
    <>
      <JsonLd data={data} />
      <div className="os-pagehead">
        <div className="os-wrap os-narrow">
          <nav className="os-crumbs" aria-label="Fil d’Ariane">
            <ol>
              <li><Link href="/">Accueil</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><span aria-current="page">Article</span></li>
            </ol>
          </nav>
          <h1>{p.h1}</h1>
          <p className="os-lead">{p.lead}</p>
          <p className="os-post-meta">
            <span>Par l’<Link href="/a-propos/">équipe d’assistance</Link></span>
            <span>Publié le <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
            <span>Mis à jour le <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="os-post-body os-prose os-narrow">
          <Blocks blocks={p.blocks} />
        </div>
      </Section>
      <CtaBand
        title="Vérifiez par vous-même"
        text="Demandez l’essai gratuit sur WhatsApp et appliquez les contrôles de ce guide sur votre propre écran."
        waText="Bonjour Osiris IPTV, je voudrais un essai gratuit. Mon appareil est : "
        waLabel="Essayer gratuitement"
        href="/blog/"
        hrefLabel="Voir les autres guides"
      />
    </>
  );
}
