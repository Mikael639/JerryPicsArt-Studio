import { getPublicPhotos } from "./photoRepository";
import { getVitrine } from "./vitrineContent";
import { siteAsset } from "./publicAssets";
import { getMariagePhotos } from "./mariagePhotos";
import { getUniversPhoto } from "../data/univers";

// En-tête de la page Événements : le concert de Fally Ipupa (univers), tant qu'aucune autre n'est choisie.
export const EVENEMENTS_COVER_ID = "1OtubjvA2ECnHOVJhAzHN6zIayOR-doYS";
// Signature, « À la une » par défaut : Olivia Yacé sur un toit de Paris, campagne Africa Now (Galeries Lafayette).
export const SIGNATURE_FEATURE_ID = "1BVQcfOb8JgE_Ngnl7H2clcoLvzqwNrX0";

// En-tête de la page Entreprises & lieux : la photo Decathlon (cahier de Jerry), rangée sur Cloudflare R2 et pas dans
// la photothèque. Utilisée par la page et montrée dans l'administration tant qu'aucune autre n'est choisie.
export const ENTREPRISES_COVER_SRC = siteAsset("entreprises/photographe-evenement-entreprise-paris-decathlon-50-ans.webp");

// Photo mise en avant pour chaque page (en-tête de page et aperçu du menu), repérée par un morceau de son nom de fichier.
const INTRO_PHOTOS = {
  "/signature": { match: "imane-ayissi-hcw-260126-jpa-45", alt: "Défilé Imane Ayissi, Semaine de la Haute Couture, Paris" },
  "/evenements": {
    match: "fin-de-passage",
    alt: "Détail d'une robe blanche brodée de paillettes, Fashion Week de Paris",
    // En haut de la page, le concert de Fally Ipupa ; la robe brodée reste l'aperçu du menu.
    intro: () => {
      const photo = getUniversPhoto(EVENEMENTS_COVER_ID);
      return photo ? { src: photo.src, alt: photo.alt, objectPosition: "center center" } : null;
    },
  },
  "/mariage": {
    match: "etreinte-en-mouvement",
    alt: "Silhouette d'une mariée devant une fenêtre, en noir et blanc",
    // Dans le menu, une autre photo est affichée.
    menu: { match: "detail-bijoux", alt: "Détail d'une robe de mariée, mains et alliance" },
    // En haut de la page, la photo d'ouverture choisie par Jerry (data/mariagePhotos.mjs).
    intro: () => {
      const photo = getMariagePhotos("couverture")[0];
      return photo ? { src: photo.src, alt: photo.alt, objectPosition: "50% 32%" } : null;
    },
  },
  "/entreprises": {
    match: "shooting-little-africa-jpa-40",
    alt: "Portrait dans une boutique, contenu de marque",
    // En haut de la page, la photo Decathlon ; le portrait reste l'aperçu du menu.
    intro: { src: ENTREPRISES_COVER_SRC, alt: "Événement d'entreprise Decathlon", objectPosition: "50% 45%" },
  },
};

// Retourne { "/signature": { src, alt, objectPosition }, ... } ; une page sans photo trouvée est simplement absente.
// `forMenu` renvoie la photo prévue pour l'aperçu du menu quand elle diffère de celle de la page.
// Une photo choisie dans l'administration (Vitrine du site › Pages du site) remplace la sélection automatique ;
// `ignoreChoices` donne la sélection automatique seule (pour l'afficher dans l'administration).
export async function getIntroPhotos({ forMenu = false, ignoreChoices = false } = {}) {
  try {
    const [photos, vitrine] = await Promise.all([
      getPublicPhotos({ limit: 500 }),
      ignoreChoices ? { pages: {} } : getVitrine(),
    ]);
    const result = {};
    for (const [href, entry] of Object.entries(INTRO_PHOTOS)) {
      const chosen = vitrine.pages[`${href.slice(1)}:${forMenu ? "menu" : "intro"}`];
      if (chosen) {
        result[href] = { src: chosen.src, alt: chosen.alt || entry.alt, objectPosition: "center center", width: chosen.width, height: chosen.height };
        continue;
      }
      if (!forMenu && entry.intro) {
        const intro = typeof entry.intro === "function" ? entry.intro() : entry.intro;
        if (intro?.src) result[href] = intro;
        continue;
      }
      const { match, alt } = forMenu && entry.menu ? entry.menu : entry;
      const photo = photos.find((item) => item.src.toLowerCase().includes(match));
      if (photo) result[href] = { src: photo.src, alt, objectPosition: photo.objectPosition || "center center" };
    }
    return result;
  } catch {
    return {};
  }
}
