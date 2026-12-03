// Rendu des logos de la bande « Ils nous ont fait confiance », identique sur le site et dans l'administration.
// Filtres écrits en style direct (et non en classes) pour que les navigateurs de tablette plus anciens les appliquent.
// - Logo blanc (sur fond transparent) : passé en gris foncé, sinon invisible sur le fond clair.
// - Logo sombre ou en couleur (souvent sur fond blanc) : passé en gris, le fond blanc disparaît.
export function logoStyle(client) {
  return client?.light
    ? { opacity: 0.55, WebkitFilter: "brightness(0)", filter: "brightness(0)" }
    : { opacity: 0.7, WebkitFilter: "grayscale(1)", filter: "grayscale(1)", mixBlendMode: "multiply" };
}
