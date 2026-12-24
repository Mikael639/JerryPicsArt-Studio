"use client";

import { useState } from "react";
import { uploadAboutPhotoAction } from "../../app/admin/photos/actions";
import { compressImageFile } from "../../lib/imageCompression";

// Photo de la page : envoi (stockée sur Cloudflare R2), remplacement et texte alternatif (lecteurs d'écran, Google).
// Sans description, aucune clé « alt » n'est enregistrée : les pages gardent alors leur description par défaut.
function withAlt(src, alt) {
  return alt ? { src, alt } : { src };
}

function AboutPhoto({ label, hint, value, onChange, onStatus, onError }) {
  const [isUploading, setIsUploading] = useState(false);
  const photo = typeof value === "string" ? { src: value, alt: "" } : value || {};

  async function pick(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setIsUploading(true);
    onError?.("");
    try {
      const { file: small } = await compressImageFile(file, { maxEdge: 2400, quality: 0.88 });
      const data = new FormData();
      data.append("file", small);
      const result = await uploadAboutPhotoAction(data);
      if (!result.ok) return onError?.(result.message);
      onChange(withAlt(result.data.src, photo.alt));
      onStatus?.(result.message);
    } catch {
      onError?.("Impossible d'envoyer cette photo.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-medium text-ink/70">{label}</p>
        <p className="text-xs text-ink/50">{hint}</p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {photo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.src} alt="" className="h-40 w-auto rounded-lg border border-line/20 object-cover" />
        ) : null}
        <label className="cursor-pointer rounded-full border border-line/25 px-3 py-1.5 text-xs hover:border-ink">
          {isUploading ? "Envoi..." : photo.src ? "Changer la photo" : "Ajouter une photo"}
          <input type="file" accept="image/*" className="hidden" disabled={isUploading} onChange={pick} />
        </label>
      </div>
      <label className="block space-y-1">
        <span className="text-xs font-medium text-ink/50">Description de la photo (pour les lecteurs d&apos;écran)</span>
        <input
          type="text"
          value={photo.alt || ""}
          onChange={(event) => onChange(withAlt(photo.src, event.target.value))}
          className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
        />
      </label>
    </div>
  );
}

export default function AdminAboutEditor({ aboutCopy, onSave, isSaving, onStatus, onError }) {
  const [localCopy, setLocalCopy] = useState(aboutCopy);

  const handleChange = (key, value) => {
    setLocalCopy((prev) => ({ ...prev, [key]: value }));
  };

  const handleParagraphChange = (index, value) => {
    const newParagraphs = [...localCopy.storyParagraphs];
    newParagraphs[index] = value;
    handleChange("storyParagraphs", newParagraphs);
  };

  const addParagraph = () => {
    handleChange("storyParagraphs", [...localCopy.storyParagraphs, ""]);
  };

  const removeParagraph = (index) => {
    const newParagraphs = localCopy.storyParagraphs.filter((_, i) => i !== index);
    handleChange("storyParagraphs", newParagraphs);
  };

  const handleValueChange = (index, field, value) => {
    const newValues = [...localCopy.values];
    newValues[index] = { ...newValues[index], [field]: value };
    handleChange("values", newValues);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(localCopy);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 rounded-2xl border border-line/20 bg-white/65 p-6">
      <div className="border-b border-line/10 pb-4">
        <h2 className="font-serif text-3xl">Page À propos</h2>
        <p className="mt-2 text-sm text-ink/65">Gérez votre biographie, vos valeurs et votre parcours.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 md:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40">Introduction</h3>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-ink/50">Titre principal</span>
            <input
              type="text"
              value={localCopy.headline}
              onChange={(e) => handleChange("headline", e.target.value)}
              className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-ink/50">Sous-titre</span>
            <textarea
              rows={3}
              value={localCopy.subheadline}
              onChange={(e) => handleChange("subheadline", e.target.value)}
              className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
            />
          </label>
        </div>

        <div className="space-y-4 md:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40">Parcours & histoire</h3>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-ink/50">Titre de la section parcours</span>
            <input
              type="text"
              value={localCopy.storyTitle}
              onChange={(e) => handleChange("storyTitle", e.target.value)}
              className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
            />
          </label>
          <div className="space-y-3">
            <span className="text-xs font-medium text-ink/50">Paragraphes de l&apos;histoire</span>
            {localCopy.storyParagraphs.map((para, index) => (
              <div key={index} className="flex gap-2">
                <textarea
                  rows={3}
                  value={para}
                  onChange={(e) => handleParagraphChange(index, e.target.value)}
                  className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => removeParagraph(index)}
                  className="h-10 w-10 shrink-0 rounded-full border border-line/20 text-red-500 hover:bg-red-50"
                  title="Supprimer ce paragraphe"
                >
                  &times;
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addParagraph}
              className="rounded-full border border-line/25 px-4 py-2 text-xs font-medium hover:border-ink"
            >
              + Ajouter un paragraphe
            </button>
          </div>
        </div>

        <div className="space-y-4 md:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40">Valeurs (3 piliers)</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {localCopy.values.map((val, index) => (
              <div key={index} className="space-y-3 rounded-xl border border-line/10 bg-paper/50 p-4">
                <label className="block space-y-1">
                  <span className="text-[10px] font-bold uppercase text-ink/40">Libellé {index + 1}</span>
                  <input
                    type="text"
                    value={val.label}
                    onChange={(e) => handleValueChange(index, "label", e.target.value)}
                    className="w-full rounded-lg border border-line/20 bg-paper px-3 py-1 text-sm outline-none focus:border-accent"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] font-bold uppercase text-ink/40">Description</span>
                  <textarea
                    rows={4}
                    value={val.text}
                    onChange={(e) => handleValueChange(index, "text", e.target.value)}
                    className="w-full rounded-lg border border-line/20 bg-paper px-3 py-1 text-sm outline-none focus:border-accent"
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40">Manifeste</h3>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-ink/50">Titre manifeste</span>
            <input
              type="text"
              value={localCopy.manifestoTitle}
              onChange={(e) => handleChange("manifestoTitle", e.target.value)}
              className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-ink/50">Texte manifeste</span>
            <textarea
              rows={4}
              value={localCopy.manifestoText}
              onChange={(e) => handleChange("manifestoText", e.target.value)}
              className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
            />
          </label>
        </div>

        <div className="space-y-5 md:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40">Photos de Jerry</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <AboutPhoto
              label="Portrait du haut de page"
              hint="Grande photo en haut de la page À propos, reprise sur l'accueil. Une photo verticale, de préférence en haute qualité."
              value={localCopy.portraitPhoto}
              onChange={(photo) => handleChange("portraitPhoto", photo)}
              onStatus={onStatus}
              onError={onError}
            />
            <AboutPhoto
              label="Photo à côté du parcours"
              hint="Affichée à côté de « Mon parcours » et sur la page Mariage (section « Le photographe »)."
              value={localCopy.profilePhoto}
              onChange={(photo) => handleChange("profilePhoto", photo)}
              onStatus={onStatus}
              onError={onError}
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40">Conviction (Encadré photo)</h3>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-ink/50">Titre conviction</span>
            <input
              type="text"
              value={localCopy.convictionTitle}
              onChange={(e) => handleChange("convictionTitle", e.target.value)}
              className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-ink/50">Texte conviction</span>
            <textarea
              rows={4}
              value={localCopy.convictionText}
              onChange={(e) => handleChange("convictionText", e.target.value)}
              className="w-full rounded-xl border border-line/25 bg-paper px-4 py-2 outline-none focus:border-accent"
            />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
        <a href="/a-propos" target="_blank" rel="noreferrer" className="rounded-full border border-line/25 px-5 py-2.5 text-sm hover:border-ink">
          Voir la page À propos
        </a>
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-full bg-ink px-8 py-3 text-sm font-bold uppercase tracking-widest text-paper transition-all hover:bg-accent disabled:opacity-50"
        >
          {isSaving ? "Enregistrement..." : "Enregistrer la page À propos"}
        </button>
      </div>
    </form>
  );
}
