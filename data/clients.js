import { siteAsset } from "../lib/publicAssets";

// Bande « Ils nous ont fait confiance » (Entreprises & lieux). Modifiable depuis l'administration (Logos clients).
// `logo` vide = le nom s'affiche en texte, jamais un logo redessiné.
export const clients = [
  { name: "Kering Eyewear", logo: siteAsset("partners/kering-eyewear.png"), width: 689, height: 299 },
  { name: "Espace Grand Paris", logo: siteAsset("partners/espace-grand-paris.png"), width: 247, height: 172 },
  { name: "UNESCO", logo: siteAsset("partners/unesco.png"), width: 900, height: 191 },
  { name: "Taptap Send", logo: siteAsset("partners/taptap-send.png"), width: 191, height: 169 },
  { name: "Sofitel Le Scribe", logo: siteAsset("partners/le-scribe.png"), width: 332, height: 124 },
  { name: "Galeries Lafayette", logo: siteAsset("partners/galeries-lafayette.png"), width: 900, height: 472 },
  { name: "Printemps", logo: siteAsset("partners/printemps.png"), width: 342, height: 49 },
  { name: "Les Flammes", logo: siteAsset("partners/les-flammes.png"), width: 486, height: 220 },
  { name: "Rolling Stone Africa", logo: siteAsset("partners/rolling-stone-africa.png"), width: 900, height: 179 },
  { name: "NWE", logo: siteAsset("partners/nwe.png"), width: 524, height: 545 },
  { name: "Decathlon", logo: siteAsset("partners/decathlon.png"), width: 1011, height: 152 },
  { name: "Valéo", logo: siteAsset("partners/valeo.png"), width: 950, height: 412 },
];
