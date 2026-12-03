import { existsSync } from "node:fs";
import path from "node:path";
import HomePageExperience from "../components/home/HomePageExperience";
import { loadUniversCovers } from "../lib/loadUnivers";
import { getPhotoObjectPosition } from "../lib/photoPresentation";
import { getPublicPhotos } from "../lib/photoRepository";
import JsonLd from "../components/JsonLd";
import { imageObjectJsonLd } from "../lib/structuredData";
import { buildPageMetadata } from "../lib/seo";
import { getClients, getStats, getTestimonials, localizeTestimonials } from "../lib/siteContent";
import { getLayout } from "../lib/layoutContent";
import { getVitrine } from "../lib/vitrineContent";
import { getAboutCopy, getHomeCopy } from "../lib/siteSettings";
import { getMariagePhotos } from "../lib/mariagePhotos";
import { pickHomeArticles } from "../lib/journal";
import { HOME_PAGE_COPY } from "../lib/i18n";
import { METADATA_COPY } from "../lib/i18n";
import { siteAsset } from "../lib/publicAssets";
import { getServerLang } from "../lib/serverLang";

export async function generateMetadata() {
  const lang = await getServerLang();
  const copy = METADATA_COPY.home[lang] || METADATA_COPY.home.fr;

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    path: "/",
    lang,
  });
}

// Portrait de Jerry pour la section « À propos » : celui de la page À propos (modifiable dans l'administration).
async function getAboutPortrait(lang) {
  const { portraitPhoto } = await getAboutCopy();
  const alt = (HOME_PAGE_COPY[lang] || HOME_PAGE_COPY.fr).aboutPortraitAlt;
  if (!portraitPhoto) return null;
  return typeof portraitPhoto === "string" ? { src: portraitPhoto, alt } : { alt, ...portraitPhoto };
}

const fallbackByCategory = {
  Events: siteAsset("mariage/mariage-ceremonie-laique-baiser-sous-un-saule.webp"),
  "Fashion Week & Celebrities": siteAsset("mariage/mariage-ceremonie-laique-baiser-sous-un-saule.webp"),
  Studio: siteAsset("mariage/mariage-ceremonie-laique-baiser-sous-un-saule.webp"),
  "Fashion Wedding": siteAsset("mariage/mariage-ceremonie-laique-baiser-sous-un-saule.webp"),
  Portfolio: siteAsset("mariage/mariage-ceremonie-laique-baiser-sous-un-saule.webp"),
};

const defaultFallbackPhoto = {
  id: "fallback-photo",
  src: siteAsset("mariage/mariage-ceremonie-laique-baiser-sous-un-saule.webp"),
  alt: "Photographie JerryPicsArt",
  title: "Sélection JerryPicsArt",
  category: "Portfolio",
  roles: [],
  objectPosition: "center center",
};

function getFirstPhotoByRole(list, role) {
  for (const photo of list) {
    if (photo.roles?.includes(role)) return photo;
  }

  return null;
}

function hasRenderableSource(src) {
  if (!src || typeof src !== "string") return false;
  if (/^https?:\/\//.test(src)) return true;
  if (!src.startsWith("/")) return false;

  const relativePath = src.replace(/^\/+/, "").split("/").join(path.sep);
  return existsSync(path.join(process.cwd(), "public", relativePath));
}

function getFallbackSrc(category) {
  return fallbackByCategory[category] || defaultFallbackPhoto.src;
}

function normalizePhoto(photo) {
  const category = photo?.category || "Portfolio";
  const title = photo?.title || "Sélection JerryPicsArt";
  const src = hasRenderableSource(photo?.src) ? photo.src : getFallbackSrc(category);

  return {
    id: photo?.id || `${category}-${title}-${src}`,
    src,
    alt: photo?.alt || title || defaultFallbackPhoto.alt,
    title,
    category,
    roles: Array.isArray(photo?.roles) ? photo.roles : [],
    objectPosition: getPhotoObjectPosition({ ...photo, title }),
    mobileObjectPosition: photo?.mobileObjectPosition || "",
  };
}

function pickDoorPhoto(photos, category, excludeIds) {
  const candidates = photos.filter((photo) => photo.category === category && !excludeIds.has(photo.id));
  const featured = candidates.find((photo) => photo.roles?.includes("featured"));
  return featured || candidates[0] || null;
}

export default async function HomePage() {
  let sourcePhotos = [];

  try {
    sourcePhotos = await getPublicPhotos({ limit: 500 });
  } catch {
    sourcePhotos = [];
  }

  const [stats, testimonials, lang, layout, vitrine, clients] = await Promise.all([
    getStats(),
    getTestimonials(),
    getServerLang(),
    getLayout(),
    getVitrine(),
    getClients(),
  ]);
  const photos = (sourcePhotos.length ? sourcePhotos : [defaultFallbackPhoto]).map(normalizePhoto);

  const heroPool = photos.filter((photo) => photo.category === "Fashion Week & Celebrities");
  const heroPhoto = normalizePhoto(
    getFirstPhotoByRole(heroPool, "hero") || getFirstPhotoByRole(photos, "hero") || heroPool[0] || defaultFallbackPhoto
  );
  // La photo d'ouverture n'est pas reprise sur les cartes ; chaque carte prend d'abord une photo « mise en avant ».
  const usedIds = new Set([heroPhoto.id]);
  const doorPhotos = {
    evenements: pickDoorPhoto(photos, "Events", usedIds),
    mariage: pickDoorPhoto(photos, "Fashion Wedding", usedIds),
    signature: pickDoorPhoto(photos, "Fashion Week & Celebrities", usedIds),
    entreprises: pickDoorPhoto(photos, "Studio", usedIds),
  };
  // Photo de la carte Mariage choisie par Jerry (data/mariagePhotos.mjs) : elle remplace la sélection automatique.
  const weddingCard = getMariagePhotos("accueil", lang)[0];
  if (weddingCard) {
    doorPhotos.mariage = { id: weddingCard.id, src: weddingCard.src, alt: weddingCard.alt, objectPosition: "center center" };
  }
  // Photo choisie dans l'administration (Vitrine du site) : elle remplace la sélection automatique.
  for (const [door, chosen] of Object.entries(vitrine.doors)) {
    doorPhotos[door] = { id: `vitrine-${door}`, src: chosen.src, alt: chosen.alt || doorPhotos[door]?.alt || "", objectPosition: "center center" };
  }


  return (
    <>
      {/* Photo d'ouverture : auteur et droits indiqués. Le reste (entreprise, fondateur) vient de la mise en page commune. */}
      <JsonLd data={imageObjectJsonLd({ src: heroPhoto?.src, alt: heroPhoto?.alt, name: heroPhoto?.title })} />
      <HomePageExperience
        heroPhoto={heroPhoto}
        doorPhotos={doorPhotos}
        doorsLayout={layout.doors}
        universCovers={await loadUniversCovers(lang)}
        // Seules les photos du diaporama d'ouverture partent au navigateur (pas les centaines du catalogue).
        cinematicPool={photos.filter((photo) => photo.roles?.includes("hero"))}
        stats={stats}
        clients={clients}
        testimonials={localizeTestimonials(testimonials, lang, { short: true })}
        siteText={await getHomeCopy()}
        aboutPortrait={await getAboutPortrait(lang)}
        journalArticles={await pickHomeArticles()}
      />
    </>
  );
}
