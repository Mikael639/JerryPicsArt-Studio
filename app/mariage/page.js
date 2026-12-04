import Image from "next/image";
import Steps from "../../components/ui/Steps";
import OfferCards from "../../components/ui/OfferCards";
import Faq from "../../components/ui/Faq";
import ContactBlock from "../../components/ui/ContactBlock";
import DarkChapter from "../../components/ui/DarkChapter";
import Reveal from "../../components/ui/Reveal";
import TrackedLink from "../../components/ui/TrackedLink";
import WeddingDay from "../../components/ui/WeddingDay";
import ArticleEnd from "../../components/ui/ArticleEnd";
import StickyDateButton from "../../components/mariage/StickyDateButton";
import CoupleQuote from "../../components/mariage/CoupleQuote";
import { getTestimonials, localizeTestimonials } from "../../lib/siteContent";
import JournalCards from "../../components/ui/JournalCards";
import JsonLd from "../../components/JsonLd";
import { imageObjectJsonLd, serviceOffersJsonLd } from "../../lib/structuredData";
import { MARIAGE_CHAPITRES } from "../../data/mariageJournee";
import { showPlaceholders } from "../../data/placeholders";
import { getPublicPhotos } from "../../lib/photoRepository";
import { getAboutCopy } from "../../lib/siteSettings";
import { getVitrine } from "../../lib/vitrineContent";
import { getMariagePhotos } from "../../lib/mariagePhotos";
import { pickWeddingArticles } from "../../lib/journal";
import { buildPageMetadata } from "../../lib/seo";
import { METADATA_COPY } from "../../lib/i18n";
import { loadPageCopy } from "../../lib/offersContent";
import { getServerLang } from "../../lib/serverLang";

export async function generateMetadata() {
  const lang = await getServerLang();
  const copy = METADATA_COPY.mariage[lang] || METADATA_COPY.mariage.fr;

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    path: "/mariage",
    lang,
  });
}

// Photo d'ouverture : couple dans un jardin, voile en mouvement (identifiant d'une photo « Fashion Wedding »).
const OPENING_PHOTO_ID = "a3c1892b-45b9-44ff-a99f-ee47b609ad03";
// Étapes affichées dans la partie sombre de la page (fin de journée).
const DARK_CHAPTERS = ["cocktail", "soiree"];
// Étapes en préparation dans l'administration (Pages du site > Mariage > Vos traditions) : jamais affichées ici.
const PREPARED_CHAPTERS = ["traditions"];

export default async function MariagePage() {
  const [photos, lang, aboutCopy, testimonials] = await Promise.all([
    getPublicPhotos({ category: "Fashion Wedding" }).catch(() => []),
    getServerLang(),
    getAboutCopy(),
    getTestimonials().catch(() => []),
  ]);
  // Témoignages des couples : base de données (administration > Avis, prestation « Mariage »).
  const weddingTestimonials = localizeTestimonials(
    testimonials.filter((item) => item.prestation === "mariage"),
    lang
  );
  const copy = await loadPageCopy("mariage", lang);

  // Les photos du récit : celles de data/mariageJournee.js encore publiées, avec leur source actuelle.
  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  // Une étape dont les photos ont été choisies dans l'administration (Vitrine du site) remplace celles d'origine.
  const vitrine = await getVitrine();
  const chapters = Object.keys(MARIAGE_CHAPITRES).map((key, index) => ({
    key,
    ...copy.chapters[index],
    // Heure, titre et phrase modifiés dans l'administration (Vitrine du site > Journée de mariage), sinon ceux d'origine.
    ...(vitrine.weddingTexts[key]?.[lang] || {}),
    // Ordre de priorité : choix fait dans l'administration, puis sélection de Jerry (data/mariagePhotos.mjs), puis photos d'origine.
    photos: vitrine.wedding[key]?.length
      ? vitrine.wedding[key].map((photo, position) => ({ id: `vitrine-${key}-${position}`, ...photo }))
      : getMariagePhotos(key, lang).length
        ? getMariagePhotos(key, lang)
        : MARIAGE_CHAPITRES[key]
            .filter((item) => byId.has(item.id))
            .map((item) => ({ ...item, src: byId.get(item.id).src })),
  }));
  // Étapes masquées dans l'administration : retirées du récit. Le cocktail et la soirée restent dans la partie sombre.
  const shownChapters = chapters.filter(
    (chapter) => !PREPARED_CHAPTERS.includes(chapter.key) && !vitrine.weddingHidden.includes(chapter.key)
  );
  const lightChapters = shownChapters.filter((chapter) => !DARK_CHAPTERS.includes(chapter.key));
  const darkChapters = shownChapters.filter((chapter) => DARK_CHAPTERS.includes(chapter.key));
  // Photo d'ouverture : celle choisie dans l'administration (Vitrine du site > Mariage · Photo d'en-tête), sinon la
  // sélection de Jerry (data/mariagePhotos.mjs).
  const chosenOpening = vitrine.pages?.["mariage:intro"];
  const selectedOpening = chosenOpening
    ? { ...chosenOpening, alt: chosenOpening.alt || "Photographie de mariage" }
    : getMariagePhotos("couverture", lang)[0] || null;
  // Photo verticale sur grand écran : montrée en entier sur fond sombre plutôt que coupée en bandeau.
  const openingIsPortrait = Boolean(chosenOpening?.width && chosenOpening.height > chosenOpening.width);
  const opening = selectedOpening || byId.get(OPENING_PHOTO_ID) || photos[0] || null;
  // Portrait de Jerry pour « Pourquoi un regard de mode » (photo de la page À propos, modifiable dans l'administration).
  const photographerPhoto = aboutCopy.profilePhoto
    ? typeof aboutCopy.profilePhoto === "string"
      ? { src: aboutCopy.profilePhoto, alt: copy.photographerPortraitAlt }
      : { alt: copy.photographerPortraitAlt, ...aboutCopy.profilePhoto }
    : null;
  const dateHref = "/contact?type=mariage";
  const jsonLd = [
    serviceOffersJsonLd({
      name: copy.title,
      serviceType: lang === "en" ? "Wedding photography" : "Photographie de mariage",
      description: copy.introLead,
      path: "/mariage",
      offers: copy.offers,
      lang,
    }),
    imageObjectJsonLd({ src: opening?.src, alt: opening?.alt, name: opening?.title }),
  ];

  return (
    <div className="page-shell space-y-16 md:space-y-24">
      <JsonLd data={jsonLd} />
      {/* Partie claire : son propre fond clair, pour rester lisible quand le fond de la page passe au noir
          (chapitre sombre plus bas, ou capture de la page entière). */}
      <div className="space-y-16 bg-paper md:space-y-24">
        {/* Ouverture : une photo, une phrase, un bouton, le tout visible sans défiler sur téléphone. */}
        <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 md:pt-10">
          <h1 className="sr-only">{copy.title}</h1>
          {opening ? (
            <div className={`relative h-[56svh] overflow-hidden rounded-[0.8rem] md:h-[72svh] ${openingIsPortrait ? "bg-ink" : "bg-ink/5"}`}>
              <Image
                src={opening.src}
                alt={selectedOpening ? selectedOpening.alt : "Mariés enlacés dans un jardin, voile en mouvement"}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                quality={75}
                className={openingIsPortrait ? "object-cover md:object-contain" : "object-cover object-[50%_32%]"}
              />
            </div>
          ) : null}
          <div className="mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-3xl font-serif text-3xl leading-[1.05] tracking-[-0.03em] md:text-5xl">{copy.lead}</p>
            <TrackedLink
              href={dateHref}
              event="verifier_ma_date"
              className="inline-block self-start rounded-full bg-ink px-8 py-4 text-[13px] font-bold uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
            >
              {copy.ctaLabel}
            </TrackedLink>
          </div>
        </section>

        {/* Introduction : le chapeau de l'article, puis trois inquiétudes courantes et leur réponse. */}
        <section className="mx-auto max-w-5xl px-4 text-center md:px-8" aria-label={copy.eyebrow}>
          <Reveal>
            <p className="font-serif text-2xl leading-[1.25] tracking-[-0.02em] md:text-4xl md:leading-[1.2]">{copy.introLead}</p>
          </Reveal>
          <ul className="mt-10 grid gap-8 text-left md:mt-14 md:grid-cols-3 md:gap-10">
            {copy.introPoints.map((point, index) => (
              <Reveal as="li" key={point.question} delay={index * 0.08} className="border-t border-line/16 pt-5">
                <p className="font-serif text-xl leading-snug">{point.question}</p>
                <p className="mt-2 text-base leading-relaxed text-ink/70">{point.reponse}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        <WeddingDay chapters={lightChapters} quote={copy.quote} priority />
      </div>

      {/* Le mode sombre commence au milieu de la page, avec le cocktail et la soirée. */}
      <DarkChapter>
        <WeddingDay chapters={darkChapters} quote={copy.quote} quoteBefore />

        {/* « Ils racontent » : témoignages validés par écrit par les couples (textes dans lib/i18n.js). */}
        <CoupleQuote items={weddingTestimonials} title={copy.testimonialsTitle} />

        <section className="mx-auto max-w-7xl px-4 md:px-8" aria-labelledby="regard-de-mode">
          <div className="grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <Reveal className="space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-ink/45">{copy.photographerEyebrow}</p>
              <h2 id="regard-de-mode" className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">
                {copy.photographerTitle}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-ink/70 md:text-lg">{copy.photographerText}</p>
              <TrackedLink
                href="/a-propos"
                className="inline-block rounded-full bg-ink px-8 py-4 text-[13px] font-bold uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
              >
                {copy.photographerCta}
              </TrackedLink>
            </Reveal>
            {photographerPhoto ? (
              <Reveal delay={0.08}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-ink/5">
                  <Image
                    src={photographerPhoto.src}
                    alt={photographerPhoto.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    quality={75}
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8">
          <Reveal className="max-w-3xl space-y-3">
            <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">{copy.experienceTitle}</h2>
            <p className="text-base leading-relaxed text-ink/65 md:text-lg">{copy.experienceLead}</p>
          </Reveal>
          <Steps
            steps={copy.steps}
            firstAction={
              <TrackedLink
                href={dateHref}
                event="verifier_ma_date_etape"
                className="inline-block rounded-full bg-ink px-6 py-3 text-[12px] font-bold uppercase tracking-[0.18em] text-paper transition-colors hover:bg-accent"
              >
                {copy.ctaLabel}
              </TrackedLink>
            }
          />
        </section>

        {/* Histoires de mariages : trois articles du Journal. Rien tant qu'il n'y en a pas. */}
        <JournalCards
          articles={await pickWeddingArticles()}
          eyebrow={copy.storiesEyebrow}
          title={copy.storiesTitle}
          readLabel={copy.storiesRead}
          headingId="histoires-de-mariages"
        />

        {showPlaceholders ? (
          <section className="mx-auto max-w-7xl px-4 md:px-8">
            <Reveal className="rounded-card border border-line/15 bg-white/50 p-6 md:p-8">
              <h2 className="font-serif text-2xl tracking-tight md:text-3xl">{copy.fullWeddingTitle}</h2>
              <p className="mt-3 text-base text-ink/70 md:text-lg">{copy.fullWeddingText}</p>
              <p className="mt-3 text-sm text-accent">
                [À FOURNIR : accord des mariés du Sofitel Le Scribe pour publier le reportage complet]
              </p>
            </Reveal>
          </section>
        ) : null}

        <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8">
          <Reveal>
            <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">{copy.packagesTitle}</h2>
          </Reveal>
          <OfferCards offers={copy.offers} featuredFirstOnMobile />
          <p className="text-sm leading-relaxed text-ink/55">{copy.offersNote}</p>
        </section>

        <Faq items={copy.faq} title={copy.faqTitle} />

        <ArticleEnd />
        <ContactBlock
          title={copy.contactTitle}
          text={copy.contactText}
          label={copy.contactLabel}
          href={dateHref}
          event="verifier_ma_date_final"
        />
      </DarkChapter>

      <StickyDateButton href={dateHref} label={copy.ctaLabel} />
    </div>
  );
}
