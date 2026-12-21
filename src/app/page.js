import Link from '@/components/Link';
import Img, { preloadHero } from '@/components/Img';
import PricingCards from '@/components/PricingCards';
import Calculator from '@/components/Calculator';
import JsonLd from '@/components/JsonLd';
import { Section, SectionHead, CtaBand, Reel } from '@/components/Shell';
import { Cards, Faq, Steps, Table } from '@/components/Blocks';
import { IconChat, IconCheck } from '@/components/Icons';
import { imageAlt } from '@/data/images';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { waLink, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, service, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'Combien coûte Osiris IPTV, et quel est le prix mensuel le plus bas ?', a: 'La formule d’entrée coûte 29,99 € pour 3 mois sur un écran. Le mois le moins cher revient à 5,00 € : c’est la formule 12 mois à 59,99 €. Toutes les durées et tous les nombres d’écrans sont sur la [grille de prix](/tarifs/).' },
  { q: 'Puis-je essayer avant de payer ?', a: 'Oui, un essai gratuit est possible sur demande par WhatsApp. Indiquez votre appareil et vous recevez des identifiants de test. La page sur [l’essai IPTV gratuit en détail](/essai-gratuit/) dit quoi vérifier pendant le test.' },
  { q: 'Combien d’écrans peuvent regarder en même temps ?', a: 'Un, deux ou trois, selon la formule choisie. On compte les écrans qui lisent ensemble, pas les appareils où l’application est installée. Le calcul est expliqué dans les [tarifs selon le nombre d’écrans](/tarifs/).' },
  { q: 'Faut-il écrire Osiris IPTV, OsirisIPTV ou osirisiptv ?', a: 'Nous écrivons Osiris IPTV. Les graphies OsirisIPTV et osirisiptv se trouvent aussi dans les recherches et mènent toutes au même site.' },
  { q: 'Que faire si le service s’arrête sur mon appareil ?', a: 'Écrivez à l’assistance sur WhatsApp, à toute heure. Un remboursement sous 5 jours couvre les problèmes techniques qui persistent. Les causes les plus fréquentes passent en premier dans l’aide.' },
];

const steps = [
  { title: 'Faire le total', body: 'Tapez dans le calculateur ce que vous payez chaque mois pour la télévision et le streaming. Vous voyez le chiffre sur 12 mois à côté de 59,99 €.' },
  { title: 'Demander l’essai', body: 'Écrivez-nous votre appareil sur WhatsApp. Vous recevez des identifiants pour regarder sur votre propre écran, sans rien payer. [Demander un essai gratuit](wa:trial) prend une minute.' },
  { title: 'Choisir la durée et les écrans', body: 'Trois mois pour tester la formule en famille, douze mois pour le prix mensuel le plus bas. Deux écrans coûtent 1,6 fois le prix d’un écran, trois écrans deux fois.' },
  { title: 'Installer sur chaque appareil', body: 'Vérifiez la liste des [appareils compatibles IPTV](/appareils/) avant de commander, puis suivez le guide du vôtre : un quart d’heure par téléviseur en général.' },
];

const replaces = [
  ['Box ou bouquet de chaînes payantes', 'Des chaînes en direct, classées par groupes, avec un guide des programmes', 'La date de fin d’engagement de votre opérateur avant de résilier'],
  ['Abonnement sport', 'Des chaînes de sport en direct dans leur propre groupe', 'La compétition que vous suivez : testez-la pendant l’essai, un jour de match'],
  ['Plateforme de films et séries', '200 000+ films et séries à la demande, sans programme imposé', 'Les productions exclusives d’une plateforme restent sur cette plateforme'],
  ['Plusieurs écrans dans la maison', 'Une formule à 1, 2 ou 3 écrans simultanés, une seule date de renouvellement', 'Le nombre d’écrans qui lisent vraiment en même temps le soir'],
];

const postCards = {
  'cout-abonnements-streaming-par-an': { title: 'Le vrai total de vos abonnements', body: 'Une feuille de calcul sur 12 mois, avec vos montants, pour savoir ce que la pile coûte vraiment.', link: 'Calculer le coût sur un an' },
  'resilier-abonnement-tv-sans-rien-perdre': { title: 'Résilier sans rien perdre', body: 'Les dates, les enregistrements, les favoris et l’ordre des étapes pour changer sans trou dans les programmes.', link: 'Résilier un abonnement TV' },
  'frais-caches-abonnement-iptv': { title: 'Les frais qui ne se voient pas', body: 'Lecteur payant, renouvellement, écrans en plus : la liste de ce qu’il faut demander avant de payer.', link: 'Repérer les frais cachés d’un abonnement IPTV' },
};

export default function Home() {
  preloadHero('foyer');
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/', title: meta.home.title, description: meta.home.description }),
    service(),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />

      <section className="os-hero">
        <div className="os-hero-img">
          <Img name="foyer" alt={imageAlt.foyer} sizes="100vw" priority />
        </div>
        <div className="os-wrap os-hero-inner">
          <div className="os-hero-copy">
            <h1>Un seul abonnement IPTV à la place de la pile de factures : <span className="os-nowrap">Osiris IPTV</span></h1>
            <p className="os-hero-lead">
              Osiris IPTV est un abonnement IPTV unique : 40 000+ chaînes en direct et 200 000+ films et séries en 4K pour 59,99 € par an, soit 5,00 € par mois.
              Additionnez d’abord ce que vous payez aujourd’hui avec <a href="#calculateur">le calculateur d’abonnements</a>, ou ouvrez les <Link href="/tarifs/">tarifs de 3 à 12 mois</Link>.
            </p>
            <div className="os-hero-actions">
              <a className="os-btn" href="#calculateur">Calculer mon total</a>
              <a className="os-btn os-btn--light" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">
                <IconChat width={20} height={20} /> Essayer gratuitement
              </a>
            </div>
            <ul className="os-facts">
              <li>Jusqu’à la 4K</li>
              <li>1, 2 ou 3 écrans</li>
              <li>Assistance WhatsApp 24 h/24</li>
            </ul>
          </div>
        </div>
      </section>

      <Section id="calculateur" alt>
        <SectionHead
          title="Calculateur d’abonnements : additionnez ce que vous payez aujourd’hui"
          intro="Une ligne par type de dépense. Le total sur 12 mois s’affiche tout de suite, à côté du prix d’une année chez Osiris IPTV."
        />
        <Calculator compact idPrefix="home-calc" />
        <p className="os-after-cards">{rich('Plus de catégories, et le détail de chaque formule, dans le [calculateur complet des abonnements](/tarifs/).')}</p>
      </Section>

      <Section>
        <SectionHead
          title="Abonnement IPTV : 29,99 €, 44,99 € ou 59,99 € selon la durée"
          intro="Mêmes chaînes, mêmes films et séries dans chaque formule. Vous choisissez la durée et le nombre d’écrans qui lisent en même temps."
        />
        <PricingCards idPrefix="home-formules" />
        <p className="os-plan-foot">
          {rich('Chaque formule inclut le [remboursement sous 5 jours](/remboursement/) si un problème technique persiste. Le détail complet est dans [ce que contient chaque formule](/fonctionnalites/).')}
        </p>
      </Section>

      <Section alt>
        <SectionHead
          title="Ce qu’un abonnement IPTV remplace, et ce qu’il ne remplace pas"
          intro="Le regroupement n’a de sens que s’il couvre vos usages. Voici où il tient, et où il faut vérifier avant de résilier quoi que ce soit."
        />
        <Table
          caption="Type de dépense, ce que vous trouvez, ce qu’il faut vérifier"
          head={['Votre dépense', 'Chez Osiris IPTV', 'À vérifier avant de résilier']}
          rows={replaces}
        />
        <p>{rich('Pour compter le coût réel sur un an, lisez [le coût des abonnements streaming sur un an](/blog/cout-abonnements-streaming-par-an/). Pour changer sans trou dans les programmes, suivez [comment résilier un abonnement TV dans le bon ordre](/blog/resilier-abonnement-tv-sans-rien-perdre/).')}</p>
      </Section>

      <Section>
        <SectionHead
          title="Ce que toute la maison peut regarder"
          intro="40 000+ chaînes en six groupes, et 200 000+ films et séries à la demande. La page des chaînes explique chaque groupe et le fonctionnement du guide."
        />
        <Cards
          cols={3}
          items={[
            { icon: 'ball', title: 'Sport', body: 'Chaînes de sport en direct et retransmissions du jour, en Full HD et en 4K quand le flux le propose.' },
            { icon: 'film', title: 'Films et séries', body: 'Des chaînes de cinéma toute la journée et une bibliothèque à la demande à lancer quand vous voulez.' },
            { icon: 'kids', title: 'Jeunesse', body: 'Un groupe à part, pour envoyer un enfant vers une seule liste.' },
            { icon: 'news', title: 'Actualités', body: 'Chaînes d’information françaises et internationales pour le matin et le soir.' },
            { icon: 'globe', title: 'International', body: 'Des chaînes en de nombreuses langues, utiles aux foyers qui regardent en plusieurs langues.' },
            { icon: 'tv', title: 'Guide des programmes', body: 'Une grille des programmes pour la télévision en direct, chargée après le premier lancement.' },
          ]}
        />
        <p className="os-after-cards">
          {rich('Pour le détail, la [liste des chaînes IPTV](/chaines/) décrit chaque groupe, et le tableau d’[IPTV 4K et guide des programmes](/fonctionnalites/) donne les fonctions ligne par ligne.')}
        </p>
      </Section>

      <Section alt>
        <SectionHead
          title="Une soirée, un seul abonnement"
          intro="Le film sur le grand écran, le match sur la tablette de la cuisine, un épisode dans le train sur le téléphone : le même identifiant sert partout, dans la limite des écrans de votre formule."
        />
        <Reel />
      </Section>

      <Section>
        <SectionHead
          title="De l’essai à la première chaîne, en quatre étapes"
          intro="Comptez un quart d’heure par téléviseur une fois les identifiants reçus."
        />
        <Steps items={steps} />
        <p className="os-after-cards">
          {rich('Tous les systèmes sont décrits dans les [guides pour installer IPTV par appareil](/installation/), avec le nom exact des menus.')}
        </p>
      </Section>

      <Section alt>
        <div className="os-split">
          <div>
            <h2>Pourquoi les foyers regroupent leurs abonnements</h2>
            <ul className="os-checks">
              {[
                'Une seule date de renouvellement au lieu de cinq.',
                'Un tarif par écran : un foyer d’une personne paie pour un écran.',
                'Le même identifiant sur chaque téléviseur, téléphone et tablette de la maison.',
                'Identifiants Xtream Codes et lien M3U : presque tous les lecteurs fonctionnent.',
                'Une assistance par WhatsApp à toute heure, avec une vraie personne au bout.',
              ].map((t) => (
                <li key={t}><IconCheck width={20} height={20} />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Questions fréquentes</h2>
            <Faq items={faq} />
            <p className="os-after-cards">{rich('Retrouvez toutes les réponses dans les [questions fréquentes sur l’IPTV](/faq/), ou consultez la page [quand l’IPTV ne fonctionne plus](/assistance/).')}</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="Trois lectures de l’équipe d’assistance" intro="Des guides de fond pour décider calmement, chacun avec un tableau à remplir avec vos propres chiffres." />
        <div className="os-cards os-cards--3">
          {posts.map((p) => (
            <article key={p.slug} className="os-card">
              <h3>{postCards[p.slug].title}</h3>
              <p>{postCards[p.slug].body}</p>
              <Link className="os-card-link" href={`/blog/${p.slug}/`}>{postCards[p.slug].link}</Link>
            </article>
          ))}
        </div>
        <p className="os-after-cards">{rich('Les trois guides sont réunis dans les [conseils du blog sur l’abonnement IPTV](/blog/).')}</p>
      </Section>

      <CtaBand
        title="Essayez sur votre propre canapé"
        text="Demandez l’essai gratuit sur WhatsApp : votre abonnement IPTV se juge sur votre propre écran, pas sur une brochure. Découvrez aussi [l’équipe d’assistance Osiris IPTV](/a-propos/) et les [forfaits de crédits pour revendeur IPTV](/revendeur/). Pour une panne, voyez la [page de contact](/contact/)."
        waText={wa.trial}
        waLabel="Essayer gratuitement"
      />
    </>
  );
}
