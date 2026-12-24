"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { buildSeries, sortSeries } from "../../data/series";
import AdminUniversEditor from "./AdminUniversEditor";
import AdminSelect from "./AdminSelect";

function roleLabel(role) {
  if (role === "hero") return "Diaporama accueil";
  if (role === "featured") return "Mise en avant";
  return role;
}

const mobilePositionOptions = [
  { label: "Auto / centre", value: "" },
  { label: "Visage plus haut", value: "center 28%" },
  { label: "Sujet au centre", value: "center center" },
  { label: "Sujet plus bas", value: "center 72%" },
  { label: "Sujet à gauche", value: "35% center" },
  { label: "Sujet à droite", value: "65% center" },
];

const universeTabs = [
  { id: "all", label: "Toutes" },
  { id: "hero", label: "Diaporama accueil" },
  { id: "Fashion Week & Celebrities", label: "Signature · Fashion Week" },
  { id: "Events", label: "Événements" },
  { id: "Fashion Wedding", label: "Mariage" },
  { id: "Studio", label: "Studio & Entreprises" },
  { id: "univers", label: "Photos des univers" },
  { id: "drafts", label: "Brouillons" },
];

// Tailles de grille. À partir de 10 colonnes (« dense »), on n'affiche que des vignettes : un clic ouvre la fiche.
// Les colonnes annoncées valent pour un ordinateur ; sur téléphone et tablette il y en a moins, pour rester lisible.
const gridSizes = {
  comfortable: { label: "Confortable (3 col.)", pageSize: 24, className: "grid gap-5 md:grid-cols-2 xl:grid-cols-3" },
  compact: {
    label: "Compacte (5 col.)",
    pageSize: 40,
    className: "grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
  },
  cols10: { label: "Vignettes (10 col.)", pageSize: 100, dense: true, className: "grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-10" },
  cols15: { label: "Petites (15 col.)", pageSize: 150, dense: true, className: "grid grid-cols-5 gap-1.5 sm:grid-cols-8 lg:grid-cols-15" },
  cols20: { label: "Mini (20 col.)", pageSize: 200, dense: true, className: "grid grid-cols-6 gap-1 sm:grid-cols-10 lg:grid-cols-20" },
};

export default function AdminPhotosTable({
  busyId,
  categories,
  deletePhoto,
  photos,
  heroPhotoCount,
  maxHeroPhotoCount,
  onHeroLimit,
  roleOptions,
  updatePhoto,
  onReorder,
  selectedUniverse = "all",
  setSelectedUniverse,
  universList = [],
  onUniversListChange,
  onStatus,
  onError,
}) {
  const [editingId, setEditingId] = useState("");
  const [draggedId, setDraggedId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [publishFilter, setPublishFilter] = useState("all");
  const [selectedSerie, setSelectedSerie] = useState("all");
  const [gridDensity, setGridDensity] = useState("comfortable"); // une clé de gridSizes
  const [currentPage, setCurrentPage] = useState(1);

  // Associe chaque photo à sa série officielle (calculée via buildSeries du site)
  const { serieByPhotoId, officialSeries } = useMemo(() => {
    const built = sortSeries(buildSeries(photos, { minImages: 3 }));
    const byPhotoId = new Map();

    for (const serie of built) {
      for (const img of serie.images) {
        byPhotoId.set(img.id, { slug: serie.slug, titre: serie.titre, univers: serie.univers });
      }
    }

    return { serieByPhotoId: byPhotoId, officialSeries: built };
  }, [photos]);

  // Compteurs par onglet de catégorie
  const universeCounts = useMemo(() => {
    const counts = {
      all: photos.length,
      hero: 0,
      drafts: 0,
      "Fashion Week & Celebrities": 0,
      Events: 0,
      "Fashion Wedding": 0,
      Studio: 0,
      univers: universList.reduce((total, univers) => total + univers.images.length, 0),
    };

    for (const photo of photos) {
      if ((photo.roles || []).includes("hero")) counts.hero += 1;
      if (!photo.isPublished) counts.drafts += 1;
      if (counts[photo.category] !== undefined) counts[photo.category] += 1;
    }

    return counts;
  }, [photos, universList]);

  // Photos de l'onglet actif
  const photosInUniverse = useMemo(() => {
    return photos.filter((photo) => {
      if (selectedUniverse === "all") return true;
      if (selectedUniverse === "hero") return (photo.roles || []).includes("hero");
      if (selectedUniverse === "drafts") return !photo.isPublished;
      return photo.category === selectedUniverse;
    });
  }, [photos, selectedUniverse]);

  // Séries officielles disponibles dans l'onglet actif (pour le menu déroulant propre)
  const seriesOptions = useMemo(() => {
    const counts = new Map();
    for (const photo of photosInUniverse) {
      const info = serieByPhotoId.get(photo.id);
      if (!info) continue;
      counts.set(info.slug, (counts.get(info.slug) || 0) + 1);
    }

    return officialSeries
      .filter((s) => counts.has(s.slug))
      .map((s) => ({
        slug: s.slug,
        titre: s.titre,
        count: counts.get(s.slug) || 0,
      }));
  }, [officialSeries, photosInUniverse, serieByPhotoId]);

  // Filtrage final
  const filteredPhotos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return photosInUniverse.filter((photo) => {
      const serieInfo = serieByPhotoId.get(photo.id);
      if (selectedSerie !== "all" && serieInfo?.slug !== selectedSerie) return false;
      if (publishFilter === "published" && !photo.isPublished) return false;
      if (publishFilter === "draft" && photo.isPublished) return false;
      if (!query) return true;

      const haystack = [
        photo.title,
        photo.alt,
        photo.category,
        serieInfo?.titre,
        ...(photo.roles || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [photosInUniverse, publishFilter, searchQuery, selectedSerie, serieByPhotoId]);

  const { pageSize, dense: isDense = false, className: gridClassName } = gridSizes[gridDensity];
  const totalPages = Math.max(1, Math.ceil(filteredPhotos.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPhotos = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredPhotos.slice(start, start + pageSize);
  }, [filteredPhotos, pageSize, safePage]);

  function handleSelectUniverse(universeId) {
    setSelectedUniverse(universeId);
    setSelectedSerie("all");
    setCurrentPage(1);
  }

  function toggleRole(photo, role) {
    const currentRoles = photo.roles || [];
    const isAddingHero = role === "hero" && !currentRoles.includes("hero");
    if (isAddingHero && heroPhotoCount >= maxHeroPhotoCount) {
      onHeroLimit?.();
      return;
    }

    const nextRoles = currentRoles.includes(role)
      ? currentRoles.filter((item) => item !== role)
      : [...currentRoles, role];
    updatePhoto(photo.id, { roles: nextRoles });
  }

  function handleDrop(targetId) {
    if (!draggedId || draggedId === targetId) return;

    const nextPhotos = [...filteredPhotos];
    const fromIndex = nextPhotos.findIndex((photo) => photo.id === draggedId);
    const toIndex = nextPhotos.findIndex((photo) => photo.id === targetId);
    if (fromIndex < 0 || toIndex < 0) return;

    const [movedPhoto] = nextPhotos.splice(fromIndex, 1);
    nextPhotos.splice(toIndex, 0, movedPhoto);
    setDraggedId("");
    onReorder(nextPhotos.map((photo, index) => ({ id: photo.id, sortOrder: index + 1 })));
  }

  const isCompact = gridDensity !== "comfortable";

  return (
    <section className="space-y-4">
      {/* BARRE D'ONGLETS PAR CATÉGORIE / PAGE */}
      {/* Téléphone : une liste déroulante (8 onglets ne tiennent pas sur une ligne). */}
      <AdminSelect
        className="md:hidden"
        label="Afficher"
        value={selectedUniverse}
        onChange={handleSelectUniverse}
        options={universeTabs.map((tab) => ({
          value: tab.id,
          label: tab.label,
          count: tab.id === "hero" ? `${universeCounts[tab.id] ?? 0}/${maxHeroPhotoCount}` : universeCounts[tab.id] ?? 0,
        }))}
      />

      <div className="hidden flex-wrap items-center gap-1.5 rounded-2xl border border-line/20 bg-white/65 p-2 md:flex">
        {universeTabs.map((tab) => {
          const active = selectedUniverse === tab.id;
          const count = universeCounts[tab.id] ?? 0;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectUniverse(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm transition ${
                active ? "bg-ink text-paper" : "text-ink/65 hover:bg-white hover:text-ink"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  active ? "bg-white/20 text-paper" : "bg-ink/8 text-ink/60"
                }`}
              >
                {tab.id === "hero" ? `${count}/${maxHeroPhotoCount}` : count}
              </span>
            </button>
          );
        })}
      </div>

      {selectedUniverse === "univers" ? (
        <AdminUniversEditor
          initialUniversList={universList}
          onListChange={onUniversListChange}
          onStatus={onStatus}
          onError={onError}
        />
      ) : (
        <>
      {/* BARRE DE FILTRES ALIGNÉE EN 4 COLONNES PROPRES */}
      <div className="grid gap-4 rounded-2xl border border-line/20 bg-white/65 p-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_180px_190px]">
        <label className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/50">Recherche</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Titre, description, série..."
            className="w-full rounded-xl border border-line/20 bg-paper px-3.5 py-2 text-sm outline-none focus:border-accent focus:bg-white"
          />
        </label>

        <div>
          <AdminSelect
            label="Série / événement"
            value={selectedSerie}
            onChange={(next) => {
              setSelectedSerie(next);
              setCurrentPage(1);
            }}
            options={[
              { value: "all", label: "Toutes les séries", count: photosInUniverse.length },
              ...seriesOptions.map((serie) => ({ value: serie.slug, label: serie.titre, count: serie.count })),
            ]}
          />
        </div>

        <AdminSelect
          label="État"
          value={publishFilter}
          onChange={(next) => {
            setPublishFilter(next);
            setCurrentPage(1);
          }}
          options={[
            { value: "all", label: "Toutes", count: filteredPhotos.length },
            { value: "published", label: "Publiées" },
            { value: "draft", label: "Brouillons" },
          ]}
        />

        <AdminSelect
          label="Taille de grille"
          value={gridDensity}
          onChange={(next) => {
            setGridDensity(next);
            setCurrentPage(1);
          }}
          options={Object.entries(gridSizes).map(([value, { label }]) => ({ value, label }))}
        />
      </div>

      {selectedUniverse === "hero" && heroPhotoCount >= maxHeroPhotoCount ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Limite atteinte : le diaporama d&apos;accueil contient déjà {maxHeroPhotoCount} photos. Décochez
          « Diaporama accueil » sur une photo avant d&apos;en choisir une nouvelle.
        </div>
      ) : null}

      {/* GRILLE DE PHOTOS */}
      {filteredPhotos.length === 0 ? (
        <div className="rounded-2xl border border-line/20 bg-white/55 p-10 text-center text-sm text-ink/60">
          <p>Aucune photo ne correspond aux filtres sélectionnés.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedUniverse("all");
              setSelectedSerie("all");
              setPublishFilter("all");
              setSearchQuery("");
            }}
            className="mt-4 rounded-full border border-line/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ink hover:border-ink"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {isDense ? (
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/60">
              <span>Cliquez sur une photo pour ouvrir sa fiche.</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Diaporama accueil
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Brouillon
              </span>
            </p>
          ) : null}
          {/* Dense : la grille prend toute la largeur de l'écran, et les vignettes comblent le vide avant la fiche ouverte. */}
          <motion.div
            layout={!isDense}
            className={`${gridClassName} ${isDense ? "grid-flow-dense xl:mx-[calc(50%-50vw+2rem)]" : ""}`}
          >
            {paginatedPhotos.map((photo) => {
              const isEditing = editingId === photo.id;
              const isHeroPhoto = (photo.roles || []).includes("hero");
              const serieInfo = serieByPhotoId.get(photo.id);

              if (isDense && !isEditing) {
                const details = [photo.title || "Photo sans titre", isHeroPhoto && "Diaporama accueil", !photo.isPublished && "Brouillon"]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <button
                    key={photo.id}
                    type="button"
                    title={details}
                    aria-label={`Modifier : ${details}`}
                    onClick={() => setEditingId(photo.id)}
                    draggable
                    onDragStart={() => setDraggedId(photo.id)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => handleDrop(photo.id)}
                    className={`relative aspect-square overflow-hidden rounded-md bg-ink transition hover:ring-2 hover:ring-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      draggedId === photo.id ? "opacity-60 ring-2 ring-accent" : ""
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      draggable={false}
                      sizes="160px"
                      className={`object-cover ${photo.isPublished ? "" : "opacity-50"}`}
                    />
                    <span className="absolute left-1 top-1 flex gap-1">
                      {isHeroPhoto ? <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-1 ring-white" /> : null}
                      {!photo.isPublished ? <span className="h-2.5 w-2.5 rounded-full bg-amber-400 ring-1 ring-white" /> : null}
                    </span>
                  </button>
                );
              }

              return (
                <motion.article
                  key={photo.id}
                  layout={!isDense}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  draggable
                  onDragStart={() => setDraggedId(photo.id)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => handleDrop(photo.id)}
                  className={`overflow-hidden rounded-2xl border bg-white/75 shadow-[0_18px_70px_rgba(12,10,8,0.04)] transition ${
                    draggedId === photo.id ? "border-accent opacity-70 ring-4 ring-accent/10" : "border-line/20"
                  } ${isDense ? "col-span-full mx-auto w-full max-w-4xl md:flex md:items-start" : ""}`}
                >
                  <div
                    className={`relative bg-ink ${isCompact ? "aspect-square" : "aspect-[4/3]"} ${
                      isDense ? "md:w-80 md:shrink-0" : ""
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt || photo.title}
                      fill
                      className="object-cover"
                      sizes={isCompact ? "(max-width: 768px) 50vw, 20vw" : "(max-width: 1280px) 50vw, 33vw"}
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white">
                      {serieInfo?.titre || photo.category}
                    </div>
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/90 px-3 py-1 text-xs text-ink">
                        {photo.isPublished ? "Publiée" : "Brouillon"}
                      </span>
                      {isHeroPhoto ? (
                        <span className="rounded-full bg-ink px-3 py-1 text-xs text-paper">Accueil</span>
                      ) : null}
                    </div>
                  </div>

                  <div className={`space-y-4 p-4 ${isDense ? "min-w-0 flex-1" : ""}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-serif text-2xl leading-tight">{photo.title || "Photo sans titre"}</h3>
                        {!isCompact ? (
                          <p className="mt-1 line-clamp-2 text-sm text-ink/55">
                            {photo.alt || "Description automatique par série"}
                          </p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingId(isEditing ? "" : photo.id)}
                        className="shrink-0 rounded-full border border-line/25 px-3 py-1 text-sm hover:border-ink"
                      >
                        {isEditing ? "Fermer" : "Modifier"}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <button
                        type="button"
                        disabled={busyId === photo.id}
                        onClick={() => updatePhoto(photo.id, { isPublished: !photo.isPublished })}
                        className="relative overflow-hidden rounded-full border border-line/25 px-3 py-2 hover:border-ink disabled:opacity-50"
                      >
                        {busyId === photo.id ? <span className="absolute inset-0 animate-pulse bg-ink/5" /> : null}
                        {photo.isPublished ? "Masquer" : "Publier"}
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isEditing ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-3 overflow-hidden rounded-xl border border-line/15 bg-paper/70 p-3"
                        >
                          <label className="block space-y-1">
                            <span className="text-xs uppercase tracking-[0.18em] text-ink/45">Titre</span>
                            <input
                              defaultValue={photo.title}
                              onBlur={(event) => {
                                const nextTitle = event.target.value.trim();
                                if (nextTitle && nextTitle !== photo.title) updatePhoto(photo.id, { title: nextTitle });
                              }}
                              className="w-full rounded-lg border border-line/25 bg-white px-3 py-2"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="text-xs uppercase tracking-[0.18em] text-ink/45">Description</span>
                            <textarea
                              defaultValue={photo.alt}
                              rows={3}
                              onBlur={(event) => {
                                const nextAlt = event.target.value.trim();
                                if (nextAlt !== photo.alt) updatePhoto(photo.id, { alt: nextAlt });
                              }}
                              className="w-full rounded-lg border border-line/25 bg-white px-3 py-2"
                            />
                          </label>
                          <AdminSelect
                            inline
                            label="Thème"
                            value={photo.category}
                            onChange={(next) => updatePhoto(photo.id, { category: next })}
                            options={categories.map((category) => ({ value: category, label: category }))}
                          />

                          <div className="flex flex-wrap gap-2">
                            <p className="basis-full text-xs leading-relaxed text-ink/55">
                              Pour le diaporama de la page d&apos;accueil, cochez « Diaporama accueil ». Maximum{" "}
                              {maxHeroPhotoCount} photos.
                            </p>
                            {roleOptions.map((role) => {
                              const currentRoles = photo.roles || [];
                              const wouldExceedHeroLimit =
                                role === "hero" && !currentRoles.includes("hero") && heroPhotoCount >= maxHeroPhotoCount;

                              return (
                                <label
                                  key={role}
                                  className={`flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs ${
                                    wouldExceedHeroLimit ? "cursor-not-allowed opacity-45" : ""
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={currentRoles.includes(role)}
                                    disabled={wouldExceedHeroLimit}
                                    onChange={() => toggleRole(photo, role)}
                                  />
                                  {roleLabel(role)}
                                </label>
                              );
                            })}
                          </div>

                          {isHeroPhoto ? (
                            <div className="space-y-1">
                              <AdminSelect
                                inline
                                label="Position mobile"
                                value={photo.mobileObjectPosition || ""}
                                onChange={(next) => updatePhoto(photo.id, { mobileObjectPosition: next })}
                                options={mobilePositionOptions.map((option) => ({ value: option.value, label: option.label }))}
                              />
                              <span className="block text-xs leading-relaxed text-ink/50">
                                Ajustez le cadrage de cette photo dans le diaporama sur téléphone.
                              </span>
                            </div>
                          ) : null}

                          <div className="flex flex-wrap gap-2">
                            <a
                              href={photo.src}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-full border border-line/25 px-3 py-2 text-sm hover:border-ink"
                            >
                              Ouvrir l&apos;image
                            </a>
                            <button
                              type="button"
                              onClick={() => deletePhoto(photo.id)}
                              className="rounded-full border border-red-300 px-3 py-2 text-sm text-red-700 hover:bg-red-50"
                              disabled={busyId === photo.id}
                            >
                              Supprimer
                            </button>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          {/* BARRE DE PAGINATION */}
          {totalPages > 1 ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line/20 bg-white/65 px-5 py-3.5">
              <p className="text-xs text-ink/60">
                Page <strong>{safePage}</strong> sur <strong>{totalPages}</strong> ({filteredPhotos.length} photos)
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 220, behavior: "smooth" });
                  }}
                  className="rounded-full border border-line/20 px-3.5 py-1.5 text-xs font-semibold hover:border-ink disabled:opacity-40"
                >
                  Précédent
                </button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => {
                      setCurrentPage(pageNumber);
                      window.scrollTo({ top: 220, behavior: "smooth" });
                    }}
                    className={`h-8 w-8 rounded-full text-xs font-semibold transition ${
                      pageNumber === safePage
                        ? "bg-ink text-paper"
                        : "border border-line/15 bg-paper/70 text-ink/70 hover:border-ink"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 220, behavior: "smooth" });
                  }}
                  className="rounded-full border border-line/20 px-3.5 py-1.5 text-xs font-semibold hover:border-ink disabled:opacity-40"
                >
                  Suivant
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
        </>
      )}
    </section>
  );
}
