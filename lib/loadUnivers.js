import { getUniversList, localizeUniversAlts, PAGE_PATHS, withUniversOverrides } from "../data/univers";
import { applyOrder, getLayout } from "./layoutContent";
import { getUniversOverrides } from "./universContent";
import { getVitrine } from "./vitrineContent";

// Univers d'une page, modifications de l'administration appliquées (textes, ordre, photos
// masquées, couverture, textes alternatifs). Retourne [] si Supabase est indisponible :
// les univers s'affichent alors tels qu'importés du Drive (data/univers.js).
export async function loadUniversForPage(page, lang = "fr") {
  let overrides = {};
  try {
    overrides = await getUniversOverrides();
  } catch {
    overrides = {};
  }

  const layout = await getLayout();
  const univers = withUniversOverrides(getUniversList(), overrides)
    .filter((item) => item.page === page && item.images.length)
    .map((item) => localizeUniversAlts(item, lang));

  return applyOrder(univers, layout.univers[page], (item) => item.slug);
}

// Accueil : une couverture par univers, modifications de l'administration appliquées.
export async function loadUniversCovers(lang = "fr") {
  let overrides = {};
  try {
    overrides = await getUniversOverrides();
  } catch {
    overrides = {};
  }

  const vitrine = await getVitrine();

  return withUniversOverrides(getUniversList(), overrides)
    .map((univers) => localizeUniversAlts(univers, lang))
    .filter((univers) => univers.couverture)
    .map((univers) => ({
      slug: univers.slug,
      href: `${PAGE_PATHS[univers.page]}#${univers.slug}`,
      titre: univers.titre,
      // Photo choisie dans l'administration (Vitrine du site), sinon la couverture de l'univers.
      cover: vitrine.covers[univers.slug]
        ? { src: vitrine.covers[univers.slug].src, alt: vitrine.covers[univers.slug].alt || univers.couverture.alt }
        : univers.couverture,
    }));
}
