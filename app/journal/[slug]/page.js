import { notFound } from "next/navigation";
import PageIntro from "../../../components/ui/PageIntro";
import PhotoGrid from "../../../components/ui/PhotoGrid";
import PullQuote from "../../../components/ui/PullQuote";
import ContactBlock from "../../../components/ui/ContactBlock";
import DarkChapter from "../../../components/ui/DarkChapter";
import Reveal from "../../../components/ui/Reveal";
import JsonLd from "../../../components/JsonLd";
import { getAllJournalArticles, getJournalArticle } from "../../../lib/journal";
import { buildPageMetadata } from "../../../lib/seo";
import { getServerLang } from "../../../lib/serverLang";
import { getSiteUrl, siteConfig, toAbsoluteUrl } from "../../../lib/siteConfig";
import { imageObjectJsonLd } from "../../../lib/structuredData";

// Une page par article du Journal (base de données, sinon data/journal.js). Un article ajouté dans la base après la
// mise en ligne est aussi servi (dynamicParams) ; une adresse inconnue renvoie la page 404.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllJournalArticles()).map((article) => ({ slug: article.slug }));
}

const COPY = {
  fr: {
    eyebrow: {
      mariage: "Le Journal · Mariage",
      evenement: "Le Journal · Événement",
      marque: "Le Journal · Marque",
      institution: "Le Journal · Institution",
    },
    photos: "Les images",
    figures: "Chiffres clés",
    contactLabel: {
      mariage: "Vérifier ma date",
      evenement: "Demander un devis",
      marque: "Demander un devis",
      institution: "Réserver un appel de 15 minutes",
    },
    contactTitle: {
      mariage: "Votre date est-elle disponible ?",
      evenement: "Parlons de votre projet",
      marque: "Parlons de votre projet",
      institution: "Parlons de vos événements",
    },
    contactText: "Indiquez quelques lignes sur votre projet. Réponse sous 24 à 48 h.",
    contactHref: {
      mariage: "/contact?type=mariage",
      evenement: "/contact?type=evenement",
      marque: "/contact?type=contenu",
      institution: "/contact?type=entreprise",
    },
  },
  en: {
    eyebrow: {
      mariage: "The Journal · Wedding",
      evenement: "The Journal · Event",
      marque: "The Journal · Brand",
      institution: "The Journal · Institution",
    },
    photos: "The images",
    figures: "Key figures",
    contactLabel: {
      mariage: "Check my date",
      evenement: "Request a quote",
      marque: "Request a quote",
      institution: "Book a 15-minute call",
    },
    contactTitle: {
      mariage: "Is your date available?",
      evenement: "Let's talk about your project",
      marque: "Let's talk about your project",
      institution: "Let's talk about your events",
    },
    contactText: "Share a few lines about your project. Reply within 24 to 48h.",
    contactHref: {
      mariage: "/contact?type=mariage",
      evenement: "/contact?type=evenement",
      marque: "/contact?type=contenu",
      institution: "/contact?type=entreprise",
    },
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lang = await getServerLang();
  const article = await getJournalArticle(slug, lang);
  if (!article) return {};

  return buildPageMetadata({
    title: `${article.title} | ${siteConfig.name}`,
    description: article.description,
    path: `/journal/${article.slug}`,
    image: article.cover?.src,
    lang,
  });
}

export default async function JournalArticlePage({ params }) {
  const { slug } = await params;
  const lang = await getServerLang();
  const article = await getJournalArticle(slug, lang);
  if (!article) notFound();

  const copy = COPY[lang] || COPY.fr;
  const category = copy.eyebrow[article.category] ? article.category : "evenement";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      ...(article.date ? { datePublished: article.date } : {}),
      inLanguage: lang === "en" ? "en-US" : "fr-FR",
      mainEntityOfPage: toAbsoluteUrl(`/journal/${article.slug}`),
      image: article.cover?.src ? [article.cover.src] : undefined,
      author: { "@type": "Person", "@id": `${getSiteUrl()}/#founder`, name: siteConfig.publicName },
      publisher: { "@id": `${getSiteUrl()}/#studio` },
    },
    imageObjectJsonLd({ src: article.cover?.src, alt: article.cover?.alt, name: article.title }),
  ];

  return (
    <div className="page-shell space-y-16 md:space-y-24">
      <JsonLd data={jsonLd} />
      <PageIntro
        eyebrow={copy.eyebrow[category]}
        title={article.title}
        lead={article.context}
        image={article.cover ? { src: article.cover.src, alt: article.cover.alt } : undefined}
      />

      {article.paragraphs.length ? (
        <section className="mx-auto max-w-3xl space-y-6 px-4 md:px-8">
          {article.paragraphs.map((paragraph, index) => (
            <Reveal key={index}>
              <p className="text-lg leading-relaxed text-ink/80 md:text-[21px] md:leading-[1.6]">{paragraph}</p>
            </Reveal>
          ))}
        </section>
      ) : null}

      {article.sections.length ? (
        <section className="mx-auto max-w-3xl space-y-10 px-4 md:px-8">
          {article.sections.map((section, index) => (
            <Reveal key={index} className="space-y-3">
              {section.heading ? <h2 className="font-serif text-2xl tracking-tight md:text-3xl">{section.heading}</h2> : null}
              <p className="text-lg leading-relaxed text-ink/80 md:text-[21px] md:leading-[1.6]">{section.text}</p>
            </Reveal>
          ))}
        </section>
      ) : null}

      {article.figures ? (
        <section className="mx-auto max-w-5xl px-4 md:px-8" aria-label={copy.figures}>
          <Reveal className="border-y border-line/15 py-8 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-ink/45">{copy.figures}</p>
            <p className="mt-4 font-serif text-2xl leading-snug tracking-[-0.01em] md:text-4xl">{article.figures}</p>
          </Reveal>
        </section>
      ) : null}

      {/* Fin de page en mode sombre, comme les pages Entreprises, Événements et Mariage : citation, photos, contact. */}
      <DarkChapter>
        {article.quote ? <PullQuote text={article.quote.text} author={article.quote.author} /> : null}

        {article.photos.length ? (
          <section className="mx-auto max-w-7xl px-4 md:px-8" aria-label={copy.photos}>
            <PhotoGrid images={article.photos} limit={Math.max(9, article.photos.length)} />
          </section>
        ) : null}

        <ContactBlock
          title={copy.contactTitle[category]}
          text={copy.contactText}
          label={copy.contactLabel[category]}
          href={copy.contactHref[category]}
          event="devis_journal"
        />
      </DarkChapter>
    </div>
  );
}
