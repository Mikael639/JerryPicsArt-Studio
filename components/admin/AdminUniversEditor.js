"use client";

import Image from "next/image";
import { useState } from "react";
import {
  addUniversPhotosAction,
  moveUniversPhotoAction,
  removeUniversPhotoAction,
  replaceUniversPhotoAction,
  updateUniversAction,
} from "../../app/admin/photos/actions";
import { compressImageFile } from "../../lib/imageCompression";

const PAGE_LABELS = {
  signature: "Signature",
  evenements: "Événements",
  entreprises: "Entreprises & lieux",
};

function inputClass() {
  return "w-full rounded-xl border border-line/25 bg-paper px-3 py-2 text-sm outline-none focus:border-accent";
}

function UniversCard({ univers, mode, targets = [], onSaved, onListReplaced, onStatus, onError }) {
  const [titre, setTitre] = useState(univers.titre);
  const [credits, setCredits] = useState(univers.credits);
  const [contexte, setContexte] = useState(univers.contexte);
  const [images, setImages] = useState(univers.images);
  const [cover, setCover] = useState(univers.cover);
  const [isSaving, setIsSaving] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [replacingId, setReplacingId] = useState("");

  const visibleCount = images.filter((image) => !image.hidden).length;

  function moveImage(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    setImages((current) => {
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function toggleHidden(id) {
    setImages((current) => current.map((image) => (image.id === id ? { ...image, hidden: !image.hidden } : image)));
  }

  function updateAlt(id, value) {
    setImages((current) => current.map((image) => (image.id === id ? { ...image, alt: value } : image)));
  }

  // Envoi direct de nouvelles photos : elles s'ajoutent à la suite, sans toucher aux modifications en cours.
  async function upload(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;

    setIsUploading(true);
    onError("");
    onStatus("");

    // Chaque photo est allégée dans le navigateur (2 400 px) puis envoyée seule : le serveur refuse les envois de plus de 4 Mo.
    let result = null;
    for (const [index, original] of files.entries()) {
      onStatus(`Envoi de la photo ${index + 1} sur ${files.length}...`);
      try {
        const { file } = await compressImageFile(original, { maxEdge: 2400, quality: 0.86 });
        const formData = new FormData();
        formData.append("slug", univers.slug);
        formData.append("files", file);
        result = await addUniversPhotosAction(formData);
      } catch {
        result = { ok: false, message: `La photo « ${original.name} » est trop lourde ou la connexion a été coupée.` };
      }
      if (!result.ok) break;
    }
    setIsUploading(false);

    if (!result.ok) {
      onError(result.message || "Impossible d'ajouter les photos.");
      return;
    }

    onStatus(result.message || "Photos ajoutées.");
    const updated = Array.isArray(result.data) ? result.data.find((item) => item.slug === univers.slug) : null;
    if (updated) {
      setImages((current) => [...current, ...updated.images.filter((image) => !current.some((item) => item.id === image.id))]);
      onSaved(updated, { silent: true });
    }
  }

  // Remplace l'image d'une photo (ajoutée ou importée du Drive) : même place dans l'univers, même texte alternatif.
  async function replace(id, event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setReplacingId(id);
    onError("");
    onStatus("");

    let result;
    try {
      const { file: small } = await compressImageFile(file, { maxEdge: 2400, quality: 0.86 });
      const formData = new FormData();
      formData.append("slug", univers.slug);
      formData.append("photoId", id);
      formData.append("file", small);
      result = await replaceUniversPhotoAction(formData);
    } catch {
      result = { ok: false, message: "Cette photo est trop lourde ou la connexion a été coupée." };
    }
    setReplacingId("");

    if (!result.ok) {
      onError(result.message || "Impossible de remplacer cette photo.");
      return;
    }

    onStatus(result.message || "Photo remplacée.");
    const updated = Array.isArray(result.data) ? result.data.find((item) => item.slug === univers.slug) : null;
    const fresh = updated?.images.find((image) => image.id === id);
    if (fresh) setImages((current) => current.map((image) => (image.id === id ? { ...image, src: fresh.src } : image)));
    if (updated) onSaved(updated, { silent: true });
  }

  async function removePhoto(image) {
    const message = image.added
      ? "Supprimer définitivement cette photo ?"
      : "Retirer cette photo du site ? Son original reste dans votre Drive.";
    if (!window.confirm(message)) return;
    const id = image.id;
    onError("");
    const result = await removeUniversPhotoAction(univers.slug, id);
    if (!result.ok) {
      onError(result.message || "Impossible de supprimer la photo.");
      return;
    }
    setImages((current) => current.filter((image) => image.id !== id));
    if (cover === id) setCover(images.find((image) => image.id !== id && !image.hidden)?.id || "");
    onStatus(result.message || "Photo supprimée.");
    const updated = Array.isArray(result.data) ? result.data.find((item) => item.slug === univers.slug) : null;
    if (updated) onSaved(updated, { silent: true });
  }

  // Déplace la photo vers un autre univers (même page ou autre page). Les autres réglages de cet univers
  // non enregistrés sont conservés tant que la carte reste ouverte.
  async function movePhoto(image, toSlug) {
    if (!toSlug) return;
    const destination = targets.find((item) => item.slug === toSlug);
    if (!window.confirm(`Déplacer cette photo vers « ${destination?.label || toSlug} » ?`)) return;
    onError("");
    const result = await moveUniversPhotoAction(univers.slug, image.id, toSlug);
    if (!result.ok) {
      onError(result.message || "Impossible de déplacer la photo.");
      return;
    }
    onStatus(`Photo déplacée vers « ${destination?.label || toSlug} ».`);
    if (Array.isArray(result.data)) onListReplaced?.(result.data);
  }

  async function save() {
    setIsSaving(true);
    onError("");
    onStatus("");

    const result = await updateUniversAction(univers.slug, {
      titre,
      credits,
      contexte,
      order: images.map((image) => image.id),
      hidden: images.filter((image) => image.hidden).map((image) => image.id),
      cover,
      alt: Object.fromEntries(images.map((image) => [image.id, image.alt])),
    });

    setIsSaving(false);

    if (!result.ok) {
      onError(result.message || "Impossible d'enregistrer.");
      return;
    }

    onStatus(result.message || "Enregistré.");
    const updated = Array.isArray(result.data) ? result.data.find((item) => item.slug === univers.slug) : null;
    if (updated) onSaved(updated);
  }

  return (
    <details
      className="group rounded-2xl border border-line/15 bg-paper/50 open:bg-white"
      open={isOpen}
      onToggle={(event) => setIsOpen(event.target.open)}
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 p-4">
        <div className="relative h-16 w-13 shrink-0 overflow-hidden rounded-lg bg-ink/10">
          {images.find((image) => image.id === cover) ? (
            <Image
              src={images.find((image) => image.id === cover).src}
              alt=""
              fill
              sizes="52px"
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-serif text-lg leading-tight">{titre}</p>
          {mode === "photos" ? (
            <p className="mt-0.5 text-xs text-ink/50">
              {visibleCount}/{images.length} photo(s) visible(s)
            </p>
          ) : null}
        </div>
        <span className="text-xs text-ink/40 transition group-open:rotate-180">▾</span>
      </summary>

      <div className="space-y-5 border-t border-line/10 p-4 pt-5">
        {mode === "texts" ? (
        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.18em] text-ink/50">Titre</span>
            <input value={titre} maxLength={100} onChange={(event) => setTitre(event.target.value)} className={inputClass()} />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.18em] text-ink/50">Crédits</span>
            <input value={credits} maxLength={160} onChange={(event) => setCredits(event.target.value)} className={inputClass()} />
          </label>
          <label className="space-y-1.5 md:col-span-2">
            <span className="text-xs uppercase tracking-[0.18em] text-ink/50">Phrase de contexte</span>
            <textarea
              rows={2}
              maxLength={320}
              value={contexte}
              onChange={(event) => setContexte(event.target.value)}
              className={inputClass()}
            />
          </label>
        </div>
        ) : (
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.18em] text-ink/50">
            Photos, dans l&rsquo;ordre d&rsquo;affichage · une photo masquée reste ici mais n&rsquo;apparaît plus sur le site. La
            couverture se choisit dans Pages du site &gt; Accueil &gt; Couvertures des univers
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, index) => (
              <div
                key={image.id}
                className={`space-y-2 rounded-xl border p-2.5 ${image.hidden ? "border-line/15 bg-ink/4 opacity-60" : "border-line/20 bg-white"}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-ink/10">
                  <Image src={image.src} alt="" fill sizes="220px" className="object-cover" />
                </div>
                <textarea
                  rows={2}
                  maxLength={160}
                  value={image.alt}
                  onChange={(event) => updateAlt(image.id, event.target.value)}
                  placeholder="Texte alternatif"
                  className="w-full rounded-lg border border-line/20 bg-paper px-2 py-1.5 text-xs outline-none focus:border-accent"
                />
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveImage(index, -1)}
                    disabled={index === 0}
                    className="rounded-full border border-line/25 px-2.5 py-1 text-[11px] hover:border-ink disabled:opacity-30"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImage(index, 1)}
                    disabled={index === images.length - 1}
                    className="rounded-full border border-line/25 px-2.5 py-1 text-[11px] hover:border-ink disabled:opacity-30"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleHidden(image.id)}
                    className="rounded-full border border-line/25 px-2.5 py-1 text-[11px] hover:border-ink"
                  >
                    {image.hidden ? "Afficher" : "Masquer"}
                  </button>
                  <label className="cursor-pointer rounded-full border border-line/25 px-2.5 py-1 text-[11px] hover:border-ink">
                    {replacingId === image.id ? "Envoi..." : "Remplacer"}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={Boolean(replacingId)}
                      onChange={(event) => replace(image.id, event)}
                      className="sr-only"
                    />
                  </label>
                  {targets.length ? (
                    <select
                      value=""
                      onChange={(event) => movePhoto(image, event.target.value)}
                      aria-label="Déplacer cette photo vers un autre univers"
                      className="max-w-[9.5rem] rounded-full border border-line/25 bg-transparent px-2 py-1 text-[11px] hover:border-ink"
                    >
                      <option value="">Déplacer vers…</option>
                      {targets
                        .filter((item) => item.slug !== univers.slug)
                        .map((item) => (
                          <option key={item.slug} value={item.slug}>
                            {item.label}
                          </option>
                        ))}
                    </select>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => removePhoto(image)}
                    className="rounded-full border border-red-200 px-2.5 py-1 text-[11px] text-red-700 hover:bg-red-50"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/10 pt-4">
          {mode === "photos" ? (
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-paper">
            {isUploading ? "Envoi en cours..." : "Ajouter des photos"}
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={isUploading}
              onChange={upload}
              className="sr-only"
            />
          </label>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={save}
            disabled={isSaving}
            className="rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-widest text-paper transition hover:bg-accent disabled:opacity-50"
          >
            {isSaving ? "Enregistrement..." : "Enregistrer cet univers"}
          </button>
        </div>
      </div>
    </details>
  );
}

// Univers de Signature, Événements et Entreprises & lieux : textes, ordre des photos, photos
// masquées, couverture et textes alternatifs. Les photos elles-mêmes s'ajoutent via
// scripts/import-univers.mjs (voir data/univers.js) ; cet écran ne fait que les organiser.
// page : n'afficher que les univers de cette page (« Pages du site ») ; « Déplacer vers… » propose toujours tous les univers.
export default function AdminUniversEditor({ initialUniversList = [], mode = "photos", page, onStatus, onError, onListChange }) {
  const [universList, setUniversList] = useState(initialUniversList);
  // Après un déplacement, deux univers changent : toutes les cartes sont recréées avec la liste à jour.
  const [version, setVersion] = useState(0);
  const targets = universList.map((item) => ({ slug: item.slug, label: `${PAGE_LABELS[item.page] || item.page} · ${item.titre}` }));

  function handleListReplaced(next) {
    setUniversList(next);
    setVersion((value) => value + 1);
    onListChange?.(next);
  }

  const grouped = ["signature", "evenements", "entreprises"]
    .map((page) => ({ page, items: universList.filter((item) => item.page === page) }))
    .filter((group) => group.items.length);

  function handleSaved(updated) {
    const next = universList.map((item) => (item.slug === updated.slug ? updated : item));
    setUniversList(next);
    onListChange?.(next);
  }

  if (universList.length === 0) {
    return (
      <div className="space-y-4 rounded-2xl border border-line/20 bg-white/65 p-5 md:p-6">
        <h2 className="font-serif text-3xl">Univers</h2>
        <p className="text-sm text-ink/60">Aucun univers trouvé.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border border-line/20 bg-white/65 p-5 md:p-6 ${page ? "hidden" : ""}`}>
        <h2 className="font-serif text-3xl">Univers</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
          Les univers affichés sur Signature, Événements et Entreprises & lieux. Réordonnez les photos, masquez-en
          une sans la supprimer, choisissez la couverture, corrigez un texte alternatif ou déplacez une photo vers un autre
          univers (« Déplacer vers… »). Un univers sans photo n&rsquo;apparaît plus sur le site. Pour ajouter de nouvelles
          photos, utilisez « Ajouter des photos » dans l&rsquo;univers voulu (sélection multiple, redimensionnement automatique) :
          pensez ensuite à corriger leur texte alternatif.
        </p>
      </div>

      {grouped
        .filter((group) => !page || group.page === page)
        .map((group) => (
        <div key={group.page} className="space-y-3">
          <p className={`text-xs font-bold uppercase tracking-[0.22em] text-ink/45 ${page ? "hidden" : ""}`}>{PAGE_LABELS[group.page]}</p>
          <div className="space-y-3">
            {group.items.map((univers) => (
              <UniversCard
                key={`${univers.slug}-${version}`}
                univers={univers}
                mode={mode}
                targets={targets}
                onSaved={handleSaved}
                onListReplaced={handleListReplaced}
                onStatus={onStatus}
                onError={onError}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
