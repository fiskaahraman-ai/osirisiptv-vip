import Img from '@/components/Img';
import PricingCards from '@/components/PricingCards';
import Calculator from '@/components/Calculator';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Table } from '@/components/Blocks';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, service, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.pricing);

const crumbs = [{ label: 'Accueil', href: '/' }, { label: 'Tarifs', href: '/tarifs/' }];

const perMonthRows = [
  ['3 mois', '10,00', '17,99', '29,99'],
  ['6 mois', '7,50', '13,50', '22,50'],
  ['12 mois', '5,00', '9,00', '15,00'],
];

export default function PricingPage() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/tarifs/', title: meta.pricing.title, description: meta.pricing.description }),
    breadcrumb(crumbs),
    service(),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="Prix de l’abonnement IPTV : 3, 6 ou 12 mois, pour 1, 2 ou 3 écrans"
        lead="Chez Osiris IPTV, le prix de l’abonnement IPTV commence à 29,99 € pour 3 mois sur un écran et descend à 5,00 € par mois sur 12 mois. Toutes les formules ont les mêmes 40 000+ chaînes et 200 000+ films et séries en 4K ; seuls la durée et le nombre d’écrans changent. Les prix sont en euros."
      />
      <Section>
        <figure className="os-top-photo">
          <Img name="tuile-2" alt="Salle de cinéma aux fauteuils rouges, repère pour comparer le prix de l’abonnement IPTV" sizes="(max-width: 640px) 120px, 160px" />
        </figure>
        <SectionHead title="Combien d’écrans lisent en même temps chez vous ?" intro="Changez le nombre d’écrans au-dessus des cartes et les prix se mettent à jour. Deux écrans coûtent 1,6 fois le prix d’un écran ; trois écrans coûtent deux fois le prix d’un écran." />
        <PricingCards idPrefix="formules" />
      </Section>
      <Section alt id="calculateur">
        <SectionHead title="Calculateur d’abonnements : comparez avec votre total actuel" intro="Saisissez ce que vous payez chaque mois dans chaque catégorie. Le total sur 12 mois s’affiche à côté du prix d’une année chez nous, sans invention : les chiffres sont les vôtres." />
        <Calculator idPrefix="tarifs-calc" />
      </Section>
      <Section>
        <div className="os-prose os-narrow">
          <h2>Le prix de l’abonnement IPTV ramené au mois</h2>
          <p>Les mêmes prix ramenés au mois, pour comparer les durées et les nombres d’écrans sans calculette.</p>
          <Table caption="Équivalent mensuel, en euros par mois" head={['Formule', '1 écran', '2 écrans', '3 écrans']} rows={perMonthRows} />
          <h2>Avant de commander</h2>
          <ul className="os-list">
            <li>{rich('Vous ne savez pas encore si le contenu vous convient ? [Demander un essai gratuit](/essai-gratuit/) sur WhatsApp, sans payer.')}</li>
            <li>{rich('Comptez les écrans qui lisent ensemble, pas les téléviseurs que vous possédez : [les frais cachés d’un abonnement IPTV à vérifier avant de payer](/blog/frais-caches-abonnement-iptv/).')}</li>
            <li>{rich('Voyez ce que votre pile d’abonnements coûte sur un an dans [le coût de vos abonnements streaming sur un an](/blog/cout-abonnements-streaming-par-an/).')}</li>
            <li>{rich('Vérifiez que votre téléviseur est pris en charge dans les [appareils compatibles](/appareils/), puis installez avec les [guides pour installer IPTV par appareil](/installation/).')}</li>
            <li>{rich('Sachez ce que vous obtenez : [ce que contient chaque formule](/fonctionnalites/) et la [liste des chaînes IPTV](/chaines/).')}</li>
          </ul>
          <h2>Remboursement</h2>
          <p>{rich('Chaque formule bénéficie d’un remboursement sous 5 jours si un problème technique persiste après l’aide de l’assistance. Les [conditions du remboursement](/remboursement/) expliquent la démarche, et les [questions fréquentes](/faq/) répondent sur le paiement et les écrans.')}</p>
          <p>{rich('Vous vendez à vos propres clients ? Voyez les [forfaits de crédits pour revendeur](/revendeur/). Retour à [Osiris IPTV](/).')}</p>
        </div>
      </Section>
      <CtaBand
        title="Prêt à commander ?"
        text="Le bouton de commande d’une formule ouvre WhatsApp avec votre choix déjà écrit : le prix de l’abonnement IPTV affiché sur la carte est celui de la commande. L’assistance répond à toute heure."
        waText="Bonjour Osiris IPTV, j’ai une question sur les formules : "
        waLabel="Poser une question avant de commander"
        href="/essai-gratuit/"
        hrefLabel="Essayer d’abord"
      />
    </>
  );
}
