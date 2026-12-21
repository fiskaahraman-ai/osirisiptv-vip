import { notFound } from 'next/navigation';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Steps, Table } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { guides, guideBySlug } from '@/data/guides';
import { guideMeta } from '@/data/meta';

import { buildMetadata, organization, website, webpage, breadcrumb, howTo, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: g.slug }));

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideBySlug(device);
  if (!g) return {};
  return buildMetadata({ path: `/installation/${g.slug}/`, ...guideMeta[g.key] });
}

const dateLabel = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideBySlug(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [{ label: 'Accueil', href: '/' }, { label: 'Installation', href: '/installation/' }, { label: g.device, href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, ...guideMeta[g.key] }),
    breadcrumb(crumbs),
    howTo({
      name: g.h1,
      description: plain(g.lead),
      steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })),
    }),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={{ iso: g.updated, label: dateLabel(g.updated) }} />
      <Section narrow>
        <h2>Ce qu’il faut avoir sous la main</h2>
        <ul className="os-list">{g.need.map((n, i) => <li key={i}>{rich(n)}</li>)}</ul>
      </Section>
      <Section alt narrow>
        <h2>Les étapes, avec le nom des menus</h2>
        <Steps items={g.steps} />
      </Section>
      <Section narrow>
        <h2>Si une étape bloque</h2>
        <p>Repérez le numéro de l’étape où vous êtes arrêté. Chaque ligne donne le symptôme et le remède qui marche le plus souvent.</p>
        <Table head={['Étape', 'Ce que vous voyez', 'Que faire']} rows={g.fails} caption={`Remèdes pour ${g.device}`} />
        <h2>Pour aller plus loin</h2>
        <p>{rich(g.related)}</p>
      </Section>
      <CtaBand
        title={`Un coup de main pour ${g.device} ?`}
        text="Envoyez-nous le modèle et l’étape atteinte. Nous répondons sur WhatsApp à toute heure."
        waText={`Bonjour Osiris IPTV, j’ai besoin d’aide pour installer l’IPTV sur ${g.device}. Je suis bloqué à l’étape : `}
        waLabel="Demander de l’aide"
      />
    </>
  );
}
