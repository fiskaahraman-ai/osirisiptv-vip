import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);

const crumbs = [{ label: 'Accueil', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const teaser = {
  'cout-abonnements-streaming-par-an': 'Une méthode en quinze minutes pour additionner vos abonnements, le tableau à remplir et trois cas de lecture du résultat.',
  'resilier-abonnement-tv-sans-rien-perdre': 'Dans quel ordre tester, noter les dates, sauvegarder puis résilier, avec la liste de ce que l’on perd en changeant.',
  'frais-caches-abonnement-iptv': 'Sept postes à vérifier avant de payer, du lecteur d’application au remboursement, et quatre questions à poser par écrit.',
};
const link = {
  'cout-abonnements-streaming-par-an': 'Lire le calcul du coût annuel',
  'resilier-abonnement-tv-sans-rien-perdre': 'Lire le guide de la résiliation',
  'frais-caches-abonnement-iptv': 'Lire la liste des frais à vérifier',
};

export default function BlogIndex() {
  const data = graph(organization(), website(), webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description }, 'CollectionPage'), breadcrumb(crumbs));
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="Conseils sur l’abonnement IPTV, écrits par l’équipe d’assistance"
        lead="Nos conseils sur l’abonnement IPTV tiennent en trois guides de fond, qui répondent aux questions que les foyers posent avant de changer d’abonnement : combien coûte la pile d’abonnements TV, comment résilier sans trou dans les programmes, et quels frais vérifier avant de payer un abonnement IPTV. Chacun contient un tableau à remplir avec vos propres chiffres."
      />
      <Section>
        <div className="os-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="os-card">
              <h2 className="os-post-title">{p.h1}</h2>
              <p>{teaser[p.slug]}</p>
              <p className="os-post-meta">
                <span>Par l’équipe d’assistance</span>
                <span>Publié le <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
                <span>Mis à jour le <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
              </p>
              <Link className="os-card-link" href={`/blog/${p.slug}/`}>{link[p.slug]}</Link>
            </article>
          ))}
        </div>
        <p className="os-after-cards">Ces conseils sur l’abonnement IPTV se complètent : l’inventaire dit combien vous payez, la résiliation dit comment changer, et la liste des frais dit quoi demander. Lisez-les dans cet ordre.</p>
      </Section>
      <CtaBand
        title="Des conseils sur l’abonnement IPTV qui manquent ?"
        text="Écrivez-nous sur WhatsApp si des conseils sur l’abonnement IPTV manquent à ces guides, ou ouvrez les étapes d’installation de votre appareil."
        waText="Bonjour Osiris IPTV, j’ai une question : "
        waLabel="Écrire à l’assistance"
        href="/installation/"
        hrefLabel="Ouvrir les étapes d’installation"
      />
    </>
  );
}
