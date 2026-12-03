import PageIntro from "../../components/ui/PageIntro";
import { Fragment } from "react";
import Universe, { UniverseNav } from "../../components/ui/Universe";
import PullQuote from "../../components/ui/PullQuote";
import DoublePage from "../../components/ui/DoublePage";
import ArticleEnd from "../../components/ui/ArticleEnd";
import ContactBlock from "../../components/ui/ContactBlock";
import DarkChapter from "../../components/ui/DarkChapter";
import FeatureStory from "../../components/ui/FeatureStory";
import OfferCards from "../../components/ui/OfferCards";
import Steps from "../../components/ui/Steps";
import Faq from "../../components/ui/Faq";
import Reveal from "../../components/ui/Reveal";
import JsonLd from "../../components/JsonLd";
import { loadUniversForPage } from "../../lib/loadUnivers";
import { getUniversPhoto } from "../../data/univers";
import { getIntroPhotos, SIGNATURE_FEATURE_ID } from "../../lib/introPhotos";
import { getVitrine } from "../../lib/vitrineContent";
import { loadPageCopy } from "../../lib/offersContent";
import {
  imageObjectJsonLd,
  serviceOffersJsonLd,
} from "../../lib/structuredData";
import { buildPageMetadata } from "../../lib/seo";
import { METADATA_COPY } from "../../lib/i18n";
import { getServerLang } from "../../lib/serverLang";

export async function generateMetadata() {
  const lang = await getServerLang();
  const copy = METADATA_COPY.signature[lang] || METADATA_COPY.signature.fr;

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    path: "/signature",
    lang,
  });
}

// Formulaire de devis, rubrique « Contenu de marque / shooting » (mode, éditorial, campagne).
const quoteHref = "/contact?type=contenu";

export default async function SignaturePage() {
  const [lang, vitrine] = await Promise.all([getServerLang(), getVitrine()]);
  // Textes de la page ; formules, étapes, questions et « À la une » : modifiables dans l'administration (Tarifs & FAQ).
  const copy = await loadPageCopy("signature", lang);
  const univers = await loadUniversForPage("signature", lang);
  // Double page : vue aérienne du Grand Prix de Monaco, retirée de son univers pour ne pas apparaître deux fois.
  const doublePage = getUniversPhoto("15HW6cU7mSmgJ4kpCIZxZsK3zpCkcpVWn", lang);
  const introPhoto =
    (await getIntroPhotos())["/signature"] || univers[0]?.images?.[0] || null;

  // « À la une » : photo choisie dans l'administration (Vitrine du site), sinon Olivia Yacé pour Africa Now.
  const chosenFeature = vitrine.pages?.["signature:une"];
  const featurePhoto = chosenFeature
    ? { src: chosenFeature.src, alt: chosenFeature.alt }
    : univers
        .flatMap((item) => item.images)
        .find((image) => image.id === SIGNATURE_FEATURE_ID) ||
      getUniversPhoto(SIGNATURE_FEATURE_ID, lang);

  const jsonLd = [
    serviceOffersJsonLd({
      name: copy.title,
      serviceType: "Photographie de mode",
      description: `${copy.lead} ${copy.bridge}`,
      path: "/signature",
      offers: copy.offers,
      lang,
    }),
    imageObjectJsonLd({ src: introPhoto?.src, alt: introPhoto?.alt }),
  ];

  return (
    <div className="page-shell space-y-16 md:space-y-24">
      <JsonLd data={jsonLd} />

      {/* Partie claire : son propre fond clair, pour rester lisible quand le fond de la page passe au noir. */}
      <div className="space-y-16 bg-paper md:space-y-24">
        {/* 1. Couverture : deux boutons, le devis et les séries. */}
        <PageIntro
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
          bridge={copy.bridge}
          cta={{
            href: quoteHref,
            label: copy.ctaLabel,
            event: "devis_signature",
          }}
          secondary={{ href: "#series", label: copy.seriesLabel }}
          image={introPhoto}
        />

        {/* 2. Bandeau de noms */}
        <p className="mx-auto max-w-7xl px-4 text-[11px] font-bold uppercase leading-relaxed tracking-[0.28em] text-ink/45 md:px-8">
          {copy.coverTitles}
        </p>

        {/* 3. À la une */}
        <FeatureStory feature={copy.feature} photo={featurePhoto} />
      </div>

      {/* 4. Séries. La barre d'ancres et tous les univers partagent ce bloc : sur téléphone, la barre reste collée
          jusqu'au dernier univers, y compris dans la partie sombre. */}
      <div id="series" className="scroll-mt-24">
        <UniverseNav items={univers} />
        <div className="mt-12 space-y-20 bg-paper md:mt-16 md:space-y-28">
          {univers.slice(0, 2).map((item, index) => (
            <Universe
              key={item.slug}
              univers={item}
              number={index + 1}
              priority={index === 0}
            />
          ))}
        </div>

        {/* Passage en mode sombre : la citation, les derniers univers, puis les informations pratiques. */}
        <DarkChapter className="mt-16 md:mt-24">
          <div className="space-y-20 md:space-y-28">
            {/* 5. Citation de Jerry */}
            <PullQuote text={copy.quote} />
            {univers.slice(2).map((item, index) => (
              <Fragment key={item.slug}>
                <Universe
                  univers={item}
                  number={index + 3}
                  excludeIds={
                    item.slug === "sport" && doublePage ? [doublePage.id] : []
                  }
                />
                {index === 0 ? <DoublePage photo={doublePage} /> : null}
              </Fragment>
            ))}
          </div>

          {/* 6. Travailler avec moi : les formules pour la mode. */}
          <section
            className="mx-auto max-w-7xl space-y-8 px-4 md:px-8"
            aria-labelledby="travailler-avec-moi"
          >
            <Reveal>
              <h2
                id="travailler-avec-moi"
                className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl"
              >
                {copy.offerTitle}
              </h2>
            </Reveal>
            <OfferCards offers={copy.offers} />
            {copy.offersNote ? (
              <p className="text-base leading-relaxed text-ink/70">
                {copy.offersNote}
              </p>
            ) : null}
          </section>

          {/* 7. Comment ça se passe */}
          <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">
                {copy.processTitle}
              </h2>
            </Reveal>
            <Steps steps={copy.steps} />
          </section>

          {/* 8. Questions fréquentes (avec données structurées FAQPage) */}
          <Faq items={copy.faq} title={copy.faqTitle} />

          {/* 9. Appel final, avec les liens vers Événements et Mariage. */}
          <ContactBlock
            title={copy.contactTitle}
            text={copy.contactText}
            label={copy.contactLabel}
            href={quoteHref}
            event="devis_signature_final"
            links={copy.otherLinks}
          />

          <ArticleEnd />
        </DarkChapter>
      </div>
    </div>
  );
}
