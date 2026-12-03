// Rendu des logos de la bande « Ils nous ont fait confiance », identique sur le site et dans l'administration.
// Filtres écrits en style direct (et non en classes) pour que les navigateurs de tablette plus anciens les appliquent.
// - Logo blanc (sur fond transparent) : passé en gris foncé, sinon invisible sur le fond clair.
// - Logo sombre ou en couleur (souvent sur fond blanc) : passé en gris, le fond blanc disparaît.
export function logoStyle(client) {
  return client?.light
    ? { opacity: 0.55, WebkitFilter: "brightness(0)", filter: "brightness(0)" }
    : { opacity: 0.7, WebkitFilter: "grayscale(1)", filter: "grayscale(1)", mixBlendMode: "multiply" };
}

// Même bande sur le fond noir de l'accueil :
// - logo blanc : affiché tel quel ;
// - logo sombre ou en couleur : inversé en clair, et « screen » efface son éventuel fond (devenu noir).
export function logoStyleOnDark(client) {
  return client?.light
    ? undefined
    : { WebkitFilter: "grayscale(1) invert(1)", filter: "grayscale(1) invert(1)", mixBlendMode: "screen" };
}

// Hauteur (en pixels, sur ordinateur) d'un logo ajouté dans l'administration : à surface à peu près égale,
// un logo très large est moins haut qu'un logo carré. Bornée entre 40 et 88 px.
export function logoHeightFromSize(client) {
  const ratio = client?.width && client?.height ? client.width / client.height : 2;
  return Math.round(Math.min(88, Math.max(40, Math.sqrt(7000 / ratio))));
}
