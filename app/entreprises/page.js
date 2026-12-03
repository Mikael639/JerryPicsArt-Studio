import PageIntro from "../../components/ui/PageIntro";
import ClientsBand from "../../components/ui/ClientsBand";
import Universe, { UniverseNav } from "../../components/ui/Universe";
import PullQuote from "../../components/ui/PullQuote";
import ArticleEnd from "../../components/ui/ArticleEnd";
import Steps from "../../components/ui/Steps";
import Reveal from "../../components/ui/Reveal";
import OfferCards from "../../components/ui/OfferCards";
import ContactBlock from "../../components/ui/ContactBlock";
import DarkChapter from "../../components/ui/DarkChapter";
import Faq from "../../components/ui/Faq";
import TrackedLink from "../../components/ui/TrackedLink";
import B2bDeckForm from "../../components/entreprises/B2bDeckForm";
import JournalCards from "../../components/ui/JournalCards";
import JsonLd from "../../components/JsonLd";
import { loadUniversForPage } from "../../lib/loadUnivers";
import { getVitrine } from "../../lib/vitrineContent";
import { getCaseStudyCards, getCaseStudyQuote } from "../../lib/journal";
import { getClients } from "../../lib/siteContent";
import { imageObjectJsonLd, serviceOffersJsonLd } from "../../lib/structuredData";
import { buildPageMetadata } from "../../lib/seo";
import { METADATA_COPY } from "../../lib/i18n";
import { loadPageCopy } from "../../lib/offersContent";
import { ENTREPRISES_COVER_SRC } from "../../lib/introPhotos";
import { getServerLang } from "../../lib/serverLang";

// Couverture par défaut : la soirée des 50 ans de Decathlon (Drive « Entreprises & lieux », EGP - Decathlon-3).
const COVER_SRC = ENTREPRISES_COVER_SRC;

export async function generateMetadata() {
  const lang = await getServerLang();
  const copy = METADATA_COPY.entreprises[lang] || METADATA_COPY.entreprises.fr;

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    path: "/entreprises",
    lang,
    image: COVER_SRC,
  });
}

const callHref = "/contact?type=entreprise";

// Liste à puces légère, partagée par les deux parcours.
function PointList({ items }) {
  return (
    <ul className="mt-5 space-y-3 text-base leading-relaxed text-ink/75 md:text-lg">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-3 h-1 w-1 shrink-0 rounded-full bg-current opacity-50" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function EntreprisesPage() {
  const [lang, clients, vitrine] = await Promise.all([getServerLang(), getClients(), getVitrine()]);
  const copy = await loadPageCopy("entreprises", lang);
  const univers = await loadUniversForPage("entreprises", lang);
  const clientQuote = await getCaseStudyQuote("entreprises", lang);
  // Une photo choisie dans l'administration (Vitrine du site) reste prioritaire sur la couverture Decathlon.
  const chosen = vitrine.pages?.["entreprises:intro"];
  const cover = chosen
    ? { src: chosen.src, alt: chosen.alt || copy.coverAlt, objectPosition: "center center", width: chosen.width, height: chosen.height }
    : { src: COVER_SRC, alt: copy.coverAlt, objectPosition: "50% 45%", width: 1600, height: 1067 };

  const jsonLd = [
    serviceOffersJsonLd({
      name: copy.title,
      serviceType: "Photographie d'événement d'entreprise",
      description: `${copy.lead} ${copy.bridge}`,
      path: "/entreprises",
      offers: copy.pricing,
      lang,
    }),
    imageObjectJsonLd({ src: cover.src, alt: cover.alt }),
  ];

  return (
    <div className="page-shell space-y-16 md:space-y-24">
      <JsonLd data={jsonLd} />

      {/* Partie claire : son propre fond clair, pour rester lisible quand le fond de la page passe au noir. */}
      <div className="space-y-16 bg-paper md:space-y-24">
        {/* 1. Couverture : accroche, deux portes d'entrée (appel de 15 minutes, dossier B2B). */}
        <PageIntro
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
          bridge={copy.bridge}
          cta={{ href: callHref, label: copy.ctaLabel, event: "appel_15_minutes" }}
          secondary={{ href: "#dossier-b2b", label: copy.b2bCta }}
          image={cover}
        />

        {/* 2. Logos clients */}
        <ClientsBand title={copy.clientsTitle} items={clients} />

        {/* 3. L'enjeu */}
        <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8" aria-labelledby="enjeu">
          <Reveal className="max-w-3xl space-y-4">
            <h2 id="enjeu" className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">
              {copy.stakesTitle}
            </h2>
            <p className="text-base leading-relaxed text-ink/70 md:text-lg">{copy.stakesText}</p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.stakes.map((item, index) => (
              <Reveal
                as="li"
                key={item.titre}
                delay={index * 0.06}
                className="rounded-inset border border-line/15 bg-white/60 px-6 py-5 text-base leading-relaxed text-ink/70"
              >
                <strong className="font-semibold text-ink">{item.titre}</strong>, {item.texte}
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="font-serif text-2xl leading-snug tracking-[-0.01em] md:text-3xl">{copy.stakesConclusion}</p>
          </Reveal>
        </section>

        {/* 4. Deux parcours */}
        <section className="mx-auto grid max-w-7xl gap-5 px-4 md:grid-cols-2 md:px-8">
          <Reveal className="rounded-card border border-line/15 bg-white/60 p-8">
            <h2 className="font-serif text-3xl tracking-tight">{copy.agenciesTitle}</h2>
            <PointList items={copy.agenciesPoints} />
          </Reveal>
          <Reveal delay={0.08} className="rounded-card border border-line/15 bg-white/60 p-8">
            <h2 className="font-serif text-3xl tracking-tight">{copy.venuesTitle}</h2>
            <PointList items={copy.venuesPoints} />
          </Reveal>
        </section>

        {/* 5. Comment ça se passe */}
        <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8">
          <Reveal>
            <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">{copy.processTitle}</h2>
          </Reveal>
          <Steps steps={copy.steps} />
        </section>
      </div>

      {/* 6. Portfolios. La barre d'ancres et tous les univers partagent ce bloc : sur téléphone, la barre reste
          collée jusqu'au dernier univers, y compris dans la partie sombre. */}
      <div>
        <UniverseNav items={univers} />
        <div className="mt-12 space-y-20 bg-paper md:mt-16 md:space-y-28">
          {univers.slice(0, 1).map((item, index) => (
            <Universe key={item.slug} univers={item} number={index + 1} priority={index === 0} />
          ))}
          <PullQuote text={copy.quote} />
        </div>

        <DarkChapter className="mt-16 md:mt-24">
          <div className="space-y-20 md:space-y-28">
            {univers.slice(1).map((item, index) => (
              <Universe key={item.slug} univers={item} number={index + 2} />
            ))}
          </div>

          {/* 7. Études de cas */}
          <JournalCards
            articles={await getCaseStudyCards("entreprises")}
            eyebrow={copy.casesEyebrow}
            title={copy.casesTitle}
            readLabel={copy.casesRead}
            headingId="etudes-de-cas"
          />

          {/* 8. Témoignage client : première citation validée des études de cas (base de données). */}
          {clientQuote ? <PullQuote text={clientQuote.text} author={clientQuote.author} /> : null}

          {/* 9. Tarifs */}
          <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">{copy.pricingTitle}</h2>
            </Reveal>
            <OfferCards offers={copy.pricing} featuredFirstOnMobile />
            <div className="space-y-3 text-base leading-relaxed text-ink/70">
              <p>{copy.pricingNote}</p>
              <p>
                {copy.brandTextPrefix}{" "}
                <a href="/contact?type=contenu" className="underline underline-offset-4 hover:text-ink">
                  {copy.brandLinkLabel}
                </a>
                .
              </p>
            </div>
          </section>

          {/* 10. Travailler dans la durée */}
          <section className="mx-auto max-w-7xl space-y-8 px-4 md:px-8" aria-labelledby="duree">
            <Reveal>
              <h2 id="duree" className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-5xl">
                {copy.longTermTitle}
              </h2>
            </Reveal>
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {copy.longTerm.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.titre}
                  delay={index * 0.06}
                  className="flex h-full flex-col rounded-card border border-line/15 bg-white/50 p-6 md:p-7"
                >
                  <h3 className="font-serif text-2xl tracking-tight">{item.titre}</h3>
                  <dl className="mt-4 flex flex-1 flex-col gap-3 text-[15px] leading-relaxed">
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/45">{copy.longTermLabels.audience}</dt>
                      <dd className="text-ink/80">{item.pourQui}</dd>
                    </div>
                    <div className="flex-1">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/45">{copy.longTermLabels.content}</dt>
                      <dd className="text-ink/80">{item.contenu}</dd>
                    </div>
                    <div className="border-t border-line/15 pt-3">
                      <dt className="sr-only">{copy.longTermLabels.price}</dt>
                      <dd className="font-serif text-xl tracking-tight text-ink">{item.prix}</dd>
                    </div>
                  </dl>
                </Reveal>
              ))}
            </ul>
            <TrackedLink
              href={callHref}
              event="appel_15_minutes"
              className="inline-block rounded-full border border-ink px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {copy.longTermCta}
            </TrackedLink>
          </section>

          {/* 11. Garanties */}
          <section className="mx-auto max-w-7xl space-y-6 px-4 md:px-8">
            <Reveal>
              <h2 className="font-serif text-3xl tracking-tight md:text-4xl">{copy.guaranteesTitle}</h2>
            </Reveal>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {copy.guarantees.map((item) => (
                <li key={item} className="rounded-inset border border-line/15 bg-white/50 px-6 py-5 text-base text-ink/80">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 12. Questions fréquentes (avec données structurées FAQPage) */}
          <Faq items={copy.faq} title={copy.faqTitle} />

          {/* 13. Dossier B2B */}
          <section id="dossier-b2b" className="mx-auto max-w-7xl scroll-mt-28 px-4 md:px-8">
            <Reveal className="grid items-center gap-8 overflow-hidden rounded-panel border border-line/15 bg-white/60 p-8 md:grid-cols-[auto_1fr] md:gap-12 md:p-12">
              <div
                aria-hidden="true"
                className="theme-default relative mx-auto flex h-48 w-36 flex-col justify-between rounded-[0.9rem] border border-line/20 bg-paper p-4 shadow-[0_24px_60px_rgba(12,10,8,0.14)] md:mx-0 md:h-56 md:w-40"
              >
                <span className="font-serif text-lg leading-tight text-ink">JerryPicsArt</span>
                <span className="space-y-1.5">
                  <span className="block h-px w-full bg-ink/20" />
                  <span className="block h-px w-4/5 bg-ink/20" />
                  <span className="block h-px w-3/5 bg-ink/20" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-accent">{copy.b2bBadge}</span>
              </div>
              <div className="space-y-6">
                <div className="space-y-3 text-center md:text-left">
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-ink/45">{copy.b2bEyebrow}</p>
                  <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">{copy.b2bTitle}</h2>
                  <p className="max-w-xl text-base leading-relaxed text-ink/70 md:mx-0 mx-auto">{copy.b2bText}</p>
                </div>
                {/* Prénom, entreprise, e-mail : le dossier part par e-mail (lien), Jerry reçoit les coordonnées. */}
                <B2bDeckForm copy={copy.b2bForm} />
              </div>
            </Reveal>
          </section>

          {/* 14. Parlons de vos événements : en toute fin de page. */}
          <ContactBlock
            title={copy.contactTitle}
            text={copy.contactText}
            label={copy.contactLabel}
            href={callHref}
            event="appel_15_minutes"
          />

          <ArticleEnd />
        </DarkChapter>
      </div>
    </div>
  );
}
