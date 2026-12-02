import { notFound } from "next/navigation";
import PageIntro from "../../../components/ui/PageIntro";
import PhotoGrid from "../../../components/ui/PhotoGrid";
import PullQuote from "../../../components/ui/PullQuote";
import ContactBlock from "../../../components/ui/ContactBlock";
import Reveal from "../../../components/ui/Reveal";
import JsonLd from "../../../components/JsonLd";
import { getAllJournalArticles, getJournalArticle } from "../../../lib/journal";
import { buildPageMetadata } from "../../../lib/seo";
import { getServerLang } from "../../../lib/serverLang";
import { getSiteUrl, siteConfig, toAbsoluteUrl } from "../../../lib/siteConfig";
import { imageObjectJsonLd } from "../../../lib/structuredData";

// Une page par article du Journal (data/journal.js). Tant qu'il n'y a pas d'article, aucune page n'existe.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllJournalArticles().map((article) => ({ slug: article.slug }));
}

const COPY = {
  fr: {
    eyebrow: { mariage: "Le Journal · Mariage", evenement: "Le Journal · Événement", marque: "Le Journal · Marque" },
    photos: "Les images",
    contactLabel: { mariage: "Vérifier ma date", evenement: "Demander un devis", marque: "Demander un devis" },
    contactTitle: { mariage: "Votre date est-elle disponible ?", evenement: "Parlons de votre projet", marque: "Parlons de votre projet" },
    contactText: "Indiquez quelques lignes sur votre projet. Réponse sous 24 à 48 h.",
    contactHref: { mariage: "/contact?type=mariage", evenement: "/contact?type=evenement", marque: "/contact?type=contenu" },
  },
  en: {
    eyebrow: { mariage: "The Journal · Wedding", evenement: "The Journal · Event", marque: "The Journal · Brand" },
    photos: "The images",
    contactLabel: { mariage: "Check my date", evenement: "Request a quote", marque: "Request a quote" },
    contactTitle: { mariage: "Is your date available?", evenement: "Let's talk about your project", marque: "Let's talk about your project" },
    contactText: "Share a few lines about your project. Reply within 24 to 48h.",
    contactHref: { mariage: "/contact?type=mariage", evenement: "/contact?type=evenement", marque: "/contact?type=contenu" },
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lang = await getServerLang();
  const article = getJournalArticle(slug, lang);
  if (!article) return {};

  return buildPageMetadata({
    title: `${article.title} | ${siteConfig.name}`,
    description: article.context,
    path: `/journal/${article.slug}`,
    image: article.cover?.src,
    lang,
  });
}

export default async function JournalArticlePage({ params }) {
  const { slug } = await params;
  const lang = await getServerLang();
  const article = getJournalArticle(slug, lang);
  if (!article) notFound();

  const copy = COPY[lang] || COPY.fr;
  const category = copy.eyebrow[article.category] ? article.category : "evenement";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.context,
      ...(article.date ? { datePublished: article.date } : {}),
      inLanguage: lang === "en" ? "en-US" : "fr-FR",
      mainEntityOfPage: toAbsoluteUrl(`/journal/${article.slug}`),
      image: article.cover?.src ? [article.cover.src] : undefined,
      author: { "@id": `${getSiteUrl()}/#founder` },
      publisher: { "@id": `${getSiteUrl()}/#studio` },
    },
    imageObjectJsonLd({ src: article.cover?.src, alt: article.cover?.alt, name: article.title }),
  ];

  return (
    <div className="page-shell space-y-16 pb-20 md:space-y-24">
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

      {article.quote ? <PullQuote text={article.quote.text} author={article.quote.author} /> : null}

      {article.photos.length ? (
        <section className="mx-auto max-w-7xl px-4 md:px-8" aria-label={copy.photos}>
          <PhotoGrid images={article.photos} limit={9} />
        </section>
      ) : null}

      <ContactBlock
        title={copy.contactTitle[category]}
        text={copy.contactText}
        label={copy.contactLabel[category]}
        href={copy.contactHref[category]}
        event="devis_journal"
      />
    </div>
  );
}
