import PageIntro from "../../components/ui/PageIntro";
import ClientsBand from "../../components/ui/ClientsBand";
import Universe, { UniverseNav } from "../../components/ui/Universe";
import PullQuote from "../../components/ui/PullQuote";
import ArticleEnd from "../../components/ui/ArticleEnd";
import OfferCards from "../../components/ui/OfferCards";
import Faq from "../../components/ui/Faq";
import Steps from "../../components/ui/Steps";
import ContactBlock from "../../components/ui/ContactBlock";
import DarkChapter from "../../components/ui/DarkChapter";
import Reveal from "../../components/ui/Reveal";
import JournalCards from "../../components/ui/JournalCards";
import JsonLd from "../../components/JsonLd";
import { loadUniversForPage } from "../../lib/loadUnivers";
import { getUniversPhoto } from "../../data/univers";
import { EVENEMENTS_COVER_ID } from "../../lib/introPhotos";
import { getVitrine } from "../../lib/vitrineContent";
import { getCaseStudyCards } from "../../lib/journal";
import { getClients } from "../../lib/siteContent";
import { imageObjectJsonLd, serviceOffersJsonLd } from "../../lib/structuredData";
import { buildPageMetadata } from "../../lib/seo";
import { METADATA_COPY } from "../../lib/i18n";
import { loadPageCopy } from "../../lib/offersContent";
import { getServerLang } from "../../lib/serverLang";

// Couverture par défaut : le concert de Fally Ipupa au Stade de France (flammes sur scène), portfolio « Scènes ».
const COVER_PHOTO_ID = EVENEMENTS_COVER_ID;

export async function generateMetadata() {
  const lang = await getServerLang();
  const copy = METADATA_COPY.evenements[lang] || METADATA_COPY.evenements.fr;

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    path: "/evenements",
    lang,
    image: getUniversPhoto(COVER_PHOTO_ID)?.src,
  });
}

const quoteHref = "/contact?type=evenement";

export default async function EvenementsPage() {
  const [lang, clients, vitrine] = await Promise.all([getServerLang(), getClients(), getVitrine()]);
  const copy = await loadPageCopy("evenements", lang);
  const univers = await loadUniversForPage("evenements", lang);

  // Une photo choisie dans l'administration (Vitrine du site) reste prioritaire sur le concert de Fally Ipupa.
  const chosen = vitrine.pages?.["evenements:intro"];
  const fally =
    univers.flatMap((item) => item.images).find((image) => image.id === COVER_PHOTO_ID) || getUniversPhoto(COVER_PHOTO_ID, lang);
  const cover = chosen
    ? { src: chosen.src, alt: chosen.alt || fally?.alt || "", objectPosition: "center center", width: chosen.width, height: chosen.height }
    : fally
      ? { src: fally.src, alt: fally.alt, objectPosition: "center center" }
      : univers[0]?.images?.[0] || null;

  const jsonLd = [
    serviceOffersJsonLd({
      name: copy.title,
      serviceType: "Photographie d'événement",
      description: `${copy.lead} ${copy.bridge}`,
      path: "/evenements",
      offers: copy.offers,
      lang,
    }),
    imageObjectJsonLd({ src: cover?.src, alt: cover?.alt }),
  ];

  return (
    <div className="page-shell space-y-16 md:space-y-24">
      <JsonLd data={jsonLd} />

      {/* Partie claire : son propre fond clair, pour rester lisible quand le fond de la page passe au noir. */}
      <div className="space-y-16 bg-paper md:space-y-24">
        {/* 1. Couverture : deux boutons, le devis et les réalisations. */}
        <PageIntro
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
          bridge={copy.bridge}
          cta={{ href: quoteHref, label: copy.ctaLabel, event: "devis_evenement" }}
          secondary={{ href: "#realisations", label: copy.worksLabel }}
          image={cover}
        />

        {/* 2. Logos clients */}
        <ClientsBand title={copy.clientsTitle} items={clients} />

        {/* 3. Pour qui : trois colonnes à la place des anciennes pastilles « Événements couverts ». */}
        <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8" aria-labelledby="pour-qui">
          <Reveal>
            <h2 id="pour-qui" className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">
              {copy.audienceTitle}
            </h2>
          </Reveal>
          <ul className="grid gap-5 md:grid-cols-3">
            {copy.audiences.map((item, index) => (
              <Reveal as="li" key={item.titre} delay={index * 0.08} className="rounded-card border border-line/15 bg-white/60 p-7 md:p-8">
                <h3 className="font-serif text-2xl tracking-tight md:text-3xl">{item.titre}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink/70">{item.texte}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>

      {/* 4. Portfolios. La barre d'ancres et tous les univers partagent ce bloc : sur téléphone, la barre reste
          collée jusqu'au dernier univers, y compris dans la partie sombre. */}
      <div id="realisations" className="scroll-mt-24">
        <UniverseNav items={univers} />
        <div className="mt-12 space-y-20 bg-paper md:mt-16 md:space-y-28">
          {univers.slice(0, 2).map((item, index) => (
            <Universe key={item.slug} univers={item} number={index + 1} priority={index === 0} />
          ))}
        </div>

        {/* Passage en mode sombre au milieu de la page : la citation, le dernier univers, puis les informations pratiques. */}
        <DarkChapter className="mt-16 md:mt-24">
          <div className="space-y-20 md:space-y-28">
            {/* 5. Citation de Jerry */}
            <PullQuote text={copy.quote} />
            {univers.slice(2).map((item, index) => (
              <Universe key={item.slug} univers={item} number={index + 3} />
            ))}
          </div>

          {/* 6. Études de cas */}
          <JournalCards
            articles={await getCaseStudyCards("evenements")}
            eyebrow={copy.casesEyebrow}
            title={copy.casesTitle}
            readLabel={copy.casesRead}
            headingId="etudes-de-cas"
            columns={2}
          />

          {/* 7. Comment ça se passe */}
          <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">{copy.processTitle}</h2>
            </Reveal>
            <Steps steps={copy.steps} />
          </section>

          {/* 8. Tarifs : les mêmes formules que la page Entreprises. */}
          <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">{copy.offerTitle}</h2>
            </Reveal>
            <OfferCards offers={copy.offers} featuredFirstOnMobile />
            <p className="text-base leading-relaxed text-ink/70">{copy.pricingNote}</p>
          </section>

          {/* 9. Questions fréquentes (avec données structurées FAQPage) */}
          <Faq items={copy.faq} title={copy.faqTitle} />

          {/* 10. Parlons de votre événement : en toute fin de page. */}
          <ContactBlock
            title={copy.contactTitle}
            text={copy.contactText}
            label={copy.contactLabel}
            href={quoteHref}
            event="devis_evenement_final"
          />

          <ArticleEnd />
        </DarkChapter>
      </div>
    </div>
  );
}
