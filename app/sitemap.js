import { getCustomCollections } from "../lib/categories";
import { getPublicPhotos } from "../lib/photoRepository";
import { getAllMariagePhotos } from "../lib/mariagePhotos";
import { getAllJournalArticles } from "../lib/journal";
import { sitePages, toAbsoluteUrl } from "../lib/siteConfig";
import { getCategories } from "../lib/siteSettings";

// Images déclarées dans le sitemap : les photos publiées de chaque page, au maximum 10 par page.
const PAGE_IMAGE_CATEGORIES = {
  "/signature": "Fashion Week & Celebrities",
  "/evenements": "Events",
  "/mariage": "Fashion Wedding",
  "/entreprises": "Studio",
};
const IMAGES_PER_PAGE = 10;

function imageUrls(photos) {
  const urls = photos
    .map((photo) => photo?.src)
    .filter((src) => typeof src === "string" && src)
    .map((src) => (/^https?:\/\//.test(src) ? src : toAbsoluteUrl(src)));
  return [...new Set(urls)].slice(0, IMAGES_PER_PAGE);
}

export default async function sitemap() {
  const currentDate = new Date();
  const collections = getCustomCollections(await getCategories());

  const pages = [
    ...sitePages,
    ...collections.map((collection) => ({
      href: `/collections/${collection.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
    ...(await getAllJournalArticles()).map((article) => ({
      href: `/journal/${article.slug}`,
      changeFrequency: "yearly",
      priority: 0.6,
      images: [article.cover?.src, ...(article.photos || []).map((photo) => photo.src)].filter(Boolean).slice(0, IMAGES_PER_PAGE),
    })),
  ];

  // L'accueil montre les photos du diaporama ; chaque univers, les photos de sa catégorie.
  const [homePhotos, categoryPhotos] = await Promise.all([
    getPublicPhotos({ limit: 60 }).catch(() => []),
    Promise.all(
      Object.entries(PAGE_IMAGE_CATEGORIES).map(async ([href, category]) => [
        href,
        await getPublicPhotos({ category, limit: IMAGES_PER_PAGE * 2 }).catch(() => []),
      ])
    ),
  ]);
  const imagesByPage = new Map(categoryPhotos.map(([href, photos]) => [href, imageUrls(photos)]));
  imagesByPage.set("/", imageUrls(homePhotos.filter((photo) => photo.roles?.includes("hero"))));
  // Page Mariage : d'abord la sélection de Jerry (jusqu'à 30 photos), puis celles de la catégorie.
  const weddingSelection = getAllMariagePhotos().map((photo) => toAbsoluteUrl(photo.src));
  imagesByPage.set("/mariage", [...new Set([...weddingSelection, ...(imagesByPage.get("/mariage") || [])])].slice(0, 30));

  return pages.map((page) => {
    const images = page.images || imagesByPage.get(page.href) || [];
    return {
      url: toAbsoluteUrl(page.href),
      lastModified: currentDate,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      ...(images.length ? { images } : {}),
    };
  });
}
