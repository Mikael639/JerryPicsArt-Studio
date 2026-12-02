import { MARIAGE_PHOTOS } from "../data/mariagePhotos.mjs";
import sizes from "../data/mariagePhotoSizes.json";
import { siteAsset } from "./publicAssets";

// Photos de la page Mariage prêtes à l'affichage pour une section (couverture, accueil, preparatifs, ceremonie…).
// Seules les photos préparées (présentes dans mariagePhotoSizes.json) sont renvoyées ; la première est la principale.
// Texte alternatif dans la langue demandée (français si l'anglais manque).
export function getMariagePhotos(section, lang = "fr") {
  return (MARIAGE_PHOTOS[section] || [])
    .filter((photo) => sizes[photo.file])
    .map((photo) => ({
      id: `mariage-${photo.file}`,
      src: siteAsset(`mariage/${photo.file}.webp`),
      width: sizes[photo.file].width,
      height: sizes[photo.file].height,
      alt: photo.alt[lang] || photo.alt.fr,
    }));
}

// Toutes les photos préparées de la page (pour le sitemap des images).
export function getAllMariagePhotos() {
  return Object.keys(MARIAGE_PHOTOS).flatMap((section) => getMariagePhotos(section));
}
