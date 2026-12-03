// Aide affichée en haut de chaque section de l'administration (composant AdminHelp).
// Pour chaque section : à quoi elle sert, où le résultat apparaît sur le site, et un conseil.
// where : liens vers les pages du site concernées (ouverts dans un nouvel onglet).

export const ADMIN_HELP = {
  overview: {
    title: "Vue d'ensemble",
    what: "Le tableau de bord : le nombre de photos, les demandes de devis en attente et un accès direct à chaque partie du site.",
    where: [],
    tip: "Pour changer une photo ou un texte d'une page, passez par « Pages du site ». Les cartes ci-dessous mènent aux photos de chaque section.",
  },
  pages: {
    title: "Pages du site",
    what: "Tout ce qui concerne une page du site, rangé au même endroit : ses photos, ses textes, ses tarifs. Choisissez la page en haut, puis ouvrez le bloc voulu.",
    where: [
      { label: "Accueil", href: "/" },
      { label: "Signature", href: "/signature" },
      { label: "Événements", href: "/evenements" },
      { label: "Mariage", href: "/mariage" },
      { label: "Entreprises & lieux", href: "/entreprises" },
      { label: "À propos", href: "/a-propos" },
    ],
    tip: "Changer une photo ici ne la supprime nulle part : elle reste dans la Photothèque. Les blocs sont dans l'ordre où ils apparaissent sur la page. « Voir la page sur le site » ouvre la page dans un nouvel onglet pour vérifier.",
  },
  photos: {
    title: "Photothèque",
    what: "Toutes vos photos, classées par page du site. Vous pouvez les modifier (titre, description, série), les masquer, les publier ou changer leur ordre en les faisant glisser.",
    where: [
      { label: "Signature", href: "/signature" },
      { label: "Événements", href: "/evenements" },
      { label: "Mariage", href: "/mariage" },
      { label: "Entreprises & lieux", href: "/entreprises" },
    ],
    tip: "« Masquer » retire une photo du site sans la supprimer : vous pouvez la réafficher à tout moment. Une photo en « Brouillon » n'est visible que par vous.",
  },
  "photos:hero": {
    title: "Diaporama de l'accueil",
    what: "Les photos qui défilent en grand tout en haut de la page d'accueil.",
    where: [{ label: "Accueil", href: "/" }],
    tip: "Jusqu'à 10 photos. Choisissez des photos en format paysage et très fortes : c'est la première chose que voit un visiteur.",
  },
  "photos:univers": {
    title: "Photos des univers",
    what: "Les blocs de photos des pages Signature, Événements et Entreprises & lieux (par exemple « Éditorial » ou « Dîners & soirées privées »). Réordonnez, masquez, remplacez une photo ou déplacez-la vers un autre univers.",
    where: [
      { label: "Signature", href: "/signature#series" },
      { label: "Événements", href: "/evenements" },
      { label: "Entreprises & lieux", href: "/entreprises" },
    ],
    tip: "« Déplacer vers… » envoie la photo dans un autre univers. Un univers qui n'a plus de photo disparaît du site, et réapparaît dès qu'on lui en redonne une.",
  },
  "photos:drafts": {
    title: "Brouillons",
    what: "Les photos importées mais pas encore publiées. Elles ne sont visibles que dans l'administration.",
    where: [],
    tip: "Vérifiez le titre et la description avant de cliquer sur « Publier ».",
  },
  upload: {
    title: "Ajouter des photos",
    what: "Pour mettre en ligne de nouvelles photos depuis votre ordinateur, ou les importer depuis Google Drive.",
    where: [],
    tip: "Choisissez la série et la page avant d'envoyer. Si « Publier » n'est pas coché, les photos arrivent en brouillon : elles ne seront visibles qu'après publication.",
  },
  messages: {
    title: "Demandes de devis",
    what: "Les messages envoyés par le formulaire de contact du site. Marquez leur avancement pour vous y retrouver (à traiter, répondre vite, répondu, archivé).",
    where: [{ label: "Formulaire de contact", href: "/contact" }],
    tip: "Une pastille rouge sur l'onglet indique le nombre de demandes encore à traiter.",
  },
  reviews: {
    title: "Témoignages & avis",
    what: "Les témoignages de vos clients (texte, nom et photo) et l'envoi d'invitations à laisser un avis sur Trustpilot.",
    where: [
      { label: "Accueil (« Ils racontent »)", href: "/" },
      { label: "Mariage", href: "/mariage" },
    ],
    tip: "La photo d'un témoignage s'affiche à côté de son texte sur Mariage, et en petit rond sur l'accueil. Ne publiez un témoignage ou une photo de client qu'avec son accord.",
  },
  journal: {
    title: "Journal",
    what: "Vos récits de projets : le contexte, ce que vous avez fait, les photos et le mot du client.",
    where: [
      { label: "Accueil (« Les histoires derrière les images »)", href: "/" },
      { label: "Événements", href: "/evenements" },
      { label: "Entreprises & lieux", href: "/entreprises" },
      { label: "Journal", href: "/journal" },
    ],
    tip: "Un récit n'apparaît sur le site que s'il a une photo de couverture et un titre.",
  },
  series: {
    title: "Textes des séries",
    what: "Une phrase de contexte sous le titre de chaque série (le lieu, l'ambiance, la maison).",
    where: [{ label: "Pages des séries", href: "/collections" }],
    tip: "Laissez vide pour ne rien afficher sous une série.",
  },
  themes: {
    title: "Catégories & guide",
    what: "Les catégories du portfolio et la liste des pages du site.",
    where: [{ label: "Portfolio", href: "/collections" }],
    tip: "Les quatre catégories d'origine alimentent Signature, Événements, Mariage et Entreprises. Supprimer une catégorie ajoutée n'efface pas ses photos.",
  },
};
