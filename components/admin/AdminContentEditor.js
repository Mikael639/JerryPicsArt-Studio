"use client";

import { useState } from "react";
import AdminSelect from "./AdminSelect";
import { updateSiteContentAction, uploadTestimonialPhotoAction } from "../../app/admin/photos/actions";
import { compressImageFile } from "../../lib/imageCompression";
import { PRESTATION_OPTIONS, REFERENCE_GROUPS } from "../../lib/contentOptions";

// Éditeur générique des contenus du site : avis, chiffres, références, textes des séries.
const CONFIGS = {
  testimonials: {
    title: "Témoignages : ils sont passés devant l'objectif",
    help: "Le message et la photo des personnes que vous avez photographiées. Ils s'affichent dans « Ils racontent » : sur l'accueil et, pour un mariage, sur la page Mariage à côté de leur photo. Publiez uniquement de vrais messages et des photos validés par les personnes. Ajoutez, modifiez, puis cliquez sur Enregistrer.",
    itemLabel: "Témoignage",
    addLabel: "Ajouter un témoignage",
    empty: { texte: "", auteur: "", prestation: "mariage" },
    photo: true,
    fields: [
      { key: "texte", label: "Leur message", kind: "textarea", max: 600 },
      { key: "texteCourt", label: "Version courte pour l'accueil (facultatif)", kind: "textarea", max: 300 },
      { key: "auteur", label: "Leurs noms (ex. Justice et Gastline) ou prénom et fonction", kind: "text", max: 120 },
      { key: "texteEn", label: "Message en anglais (facultatif, sinon le français est affiché)", kind: "textarea", max: 600 },
      { key: "texteCourtEn", label: "Version courte en anglais (facultatif)", kind: "textarea", max: 300 },
      { key: "auteurEn", label: "Fonction en anglais (facultatif)", kind: "text", max: 120 },
      { key: "prestation", label: "Type de prestation", kind: "select", options: PRESTATION_OPTIONS },
    ],
  },
  stats: {
    title: "Chiffres",
    help: "À propos présente tous les chiffres positifs. L’accueil reprend les trois premiers qui ont un texte court, dans l’ordre de cette liste.",
    itemLabel: "Chiffre",
    addLabel: "Ajouter un chiffre",
    empty: { prefixe: "", valeur: 0, suffixe: "+", libelle: "", precision: "", accueil: "" },
    fields: [
      { key: "prefixe", label: "Début du grand texte (ex. Depuis)", kind: "text", max: 12 },
      { key: "valeur", label: "Chiffre", kind: "number" },
      { key: "suffixe", label: "Fin du grand texte (ex. + ou pays)", kind: "text", max: 24 },
      { key: "libelle", label: "Petit texte sous le chiffre", kind: "text", max: 200 },
      { key: "accueil", label: "Texte court pour l’accueil (facultatif)", kind: "text", max: 200 },
      { key: "precision", label: "Précision (facultatif)", kind: "text", max: 80 },
    ],
  },
  references: {
    title: "Références",
    help: "Personnalités, maisons, médias et lieux affichés dans « Ils sont passés devant mon objectif ».",
    itemLabel: "Référence",
    addLabel: "Ajouter une référence",
    empty: { nom: "", groupe: "personnalites" },
    fields: [
      { key: "nom", label: "Nom", kind: "text", max: 80 },
      { key: "groupe", label: "Colonne", kind: "select", options: REFERENCE_GROUPS },
    ],
  },
  seriesNotes: {
    title: "Textes des séries",
    help: "Une phrase de contexte sous le titre de chaque série (lieu, ambiance, maison). Laissez vide pour ne rien afficher.",
    fixed: true,
    fields: [{ key: "contexte", label: "Phrase de contexte", kind: "textarea", max: 240 }],
  },
};

function inputClass() {
  return "w-full rounded-xl border border-line/25 bg-paper px-3 py-2 outline-none focus:border-accent";
}

// Photo de la personne qui témoigne (page Mariage) : ajout, remplacement, retrait.
function TestimonialPhoto({ photo, onChange, onStatus, onError }) {
  const [isUploading, setIsUploading] = useState(false);

  async function pick(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setIsUploading(true);
    onError("");
    try {
      const { file: small } = await compressImageFile(file, { maxEdge: 2400, quality: 0.86 });
      const data = new FormData();
      data.append("file", small);
      const result = await uploadTestimonialPhotoAction(data);
      if (!result.ok) return onError(result.message);
      onChange({ ...result.data, alt: photo?.alt || "" });
      onStatus(result.message);
    } catch {
      onError("Impossible d'envoyer cette photo.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="space-y-2 md:col-span-2">
      <span className="text-xs uppercase tracking-[0.18em] text-ink/50">
        Photo des personnes (page Mariage, facultatif : sans photo, l&apos;avis s&apos;affiche seul)
      </span>
      <div className="flex flex-wrap items-center gap-4">
        {photo?.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.src} alt="" className="h-28 w-auto rounded-lg border border-line/20 object-cover" />
        ) : null}
        <label className="cursor-pointer rounded-full border border-line/25 px-3 py-1.5 text-xs hover:border-ink">
          {isUploading ? "Envoi..." : photo?.src ? "Changer la photo" : "Ajouter une photo"}
          <input type="file" accept="image/*" className="hidden" disabled={isUploading} onChange={pick} />
        </label>
        {photo?.src ? (
          <button type="button" onClick={() => onChange(undefined)} className="rounded-full border border-line/25 px-3 py-1.5 text-xs hover:border-ink">
            Retirer la photo
          </button>
        ) : null}
      </div>
      {photo?.src ? (
        <input
          type="text"
          maxLength={200}
          placeholder="Description de la photo (ex. Justice et Gastline le jour de leur mariage)"
          value={photo.alt || ""}
          onChange={(event) => onChange({ ...photo, alt: event.target.value })}
          className={inputClass()}
        />
      ) : null}
    </div>
  );
}

export default function AdminContentEditor({ kind, initialItems, onStatus, onError }) {
  const config = CONFIGS[kind];
  const [items, setItems] = useState(initialItems || []);
  const [isSaving, setIsSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  function updateItem(index, key, value) {
    setItems((current) => current.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
    setIsDirty(true);
  }

  function moveItem(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setItems((current) => {
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setIsDirty(true);
  }

  function removeItem(index) {
    if (!window.confirm("Supprimer cet élément ?")) return;
    setItems((current) => current.filter((_, i) => i !== index));
    setIsDirty(true);
  }

  function addItem() {
    setItems((current) => [...current, { ...config.empty }]);
    setIsDirty(true);
  }

  async function save() {
    setIsSaving(true);
    onError("");
    onStatus("");

    const payload = config.fixed
      ? Object.fromEntries(items.filter((item) => item.contexte?.trim()).map((item) => [item.slug, { contexte: item.contexte }]))
      : items;

    const result = await updateSiteContentAction(kind, payload);
    setIsSaving(false);

    if (!result.ok) {
      onError(result.message || "Impossible d'enregistrer.");
      return;
    }

    if (!config.fixed && Array.isArray(result.data)) setItems(result.data);
    setIsDirty(false);
    onStatus(result.message || "Enregistré.");
  }

  return (
    <div className="space-y-6 rounded-2xl border border-line/20 bg-white/65 p-5 md:p-6">
      <div className="border-b border-line/10 pb-4">
        <h2 className="font-serif text-3xl">{config.title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">{config.help}</p>
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line/25 p-6 text-center text-sm text-ink/55">
          Aucun élément pour le moment.
        </p>
      ) : null}

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.slug || index} className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
            {config.fixed ? (
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-serif text-xl">{item.titre}</p>
                <p className="text-xs text-ink/50">
                  {[item.meta, `${item.count} photos`].filter(Boolean).join(" · ")}
                </p>
              </div>
            ) : (
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/45">
                {config.itemLabel} {index + 1}
              </p>
            )}

            <div className="grid gap-3 md:grid-cols-2">
              {config.fields.map((field) => (
                <label key={field.key} className={`space-y-1.5 ${field.kind === "textarea" ? "md:col-span-2" : ""}`}>
                  <span className="text-xs uppercase tracking-[0.18em] text-ink/50">{field.label}</span>
                  {field.kind === "textarea" ? (
                    <textarea
                      rows={3}
                      maxLength={field.max}
                      value={item[field.key] ?? ""}
                      onChange={(event) => updateItem(index, field.key, event.target.value)}
                      className={inputClass()}
                    />
                  ) : field.kind === "select" ? (
                    <AdminSelect
                      inline
                      value={String(item[field.key] ?? "")}
                      onChange={(next) => updateItem(index, field.key, next)}
                      options={field.options.map((option) => ({ value: String(option.value), label: option.label }))}
                    />
                  ) : (
                    <input
                      type={field.kind === "number" ? "number" : "text"}
                      min={field.kind === "number" ? 0 : undefined}
                      maxLength={field.max}
                      value={item[field.key] ?? ""}
                      onChange={(event) => updateItem(index, field.key, event.target.value)}
                      className={inputClass()}
                    />
                  )}
                </label>
              ))}
              {config.photo ? (
                <TestimonialPhoto
                  photo={item.photo}
                  onChange={(next) => updateItem(index, "photo", next)}
                  onStatus={onStatus}
                  onError={onError}
                />
              ) : null}
            </div>

            {!config.fixed ? (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => moveItem(index, -1)}
                  disabled={index === 0}
                  className="rounded-full border border-line/25 px-3 py-1.5 text-xs hover:border-ink disabled:opacity-40"
                >
                  Monter
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(index, 1)}
                  disabled={index === items.length - 1}
                  className="rounded-full border border-line/25 px-3 py-1.5 text-xs hover:border-ink disabled:opacity-40"
                >
                  Descendre
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="rounded-full border border-red-200 px-3 py-1.5 text-xs text-red-700 hover:bg-red-50"
                >
                  Supprimer
                </button>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {!config.fixed ? (
          <button
            type="button"
            onClick={addItem}
            className="rounded-full border border-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-ink hover:text-paper"
          >
            {config.addLabel}
          </button>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-3">
          {isDirty ? <span className="text-xs text-ink/55">Modifications non enregistrées</span> : null}
          <button
            type="button"
            onClick={save}
            disabled={isSaving}
            className="rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-widest text-paper transition hover:bg-accent disabled:opacity-50"
          >
            {isSaving ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </div>
    </div>
  );
}
