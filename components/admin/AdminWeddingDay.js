"use client";

import { useMemo, useState } from "react";
import { setWeddingChapterAction, setWeddingHiddenAction, setWeddingTextsAction } from "../../app/admin/photos/actions";
import { PAGES_COPY } from "../../lib/i18n";
import { MARIAGE_CHAPITRES } from "../../data/mariageJournee";
import { getMariagePhotos } from "../../lib/mariagePhotos";
import Picker, { buttonClass, Thumb } from "./AdminPhotoPicker";

// Journée de mariage (page Mariage) : les photos de chaque moment, de 9 h à 22 h. Sans modification, le site garde
// la sélection de Jerry (data/mariagePhotos.mjs) et, à défaut, les anciennes photos (data/mariageJournee.js) ;
// une étape enregistrée ici les remplace. Ces « photos d'origine » doivent être exactement celles du site : sinon,
// enregistrer une étape ferait revenir les anciennes photos.

const CHAPTERS = [
  { key: "preparatifs", heure: "9 h", titre: "Les préparatifs" },
  { key: "ceremonie", heure: "14 h", titre: "La cérémonie" },
  { key: "traditions", heure: "Vos traditions", titre: "La dot et la cérémonie coutumière" },
  { key: "portrait", heure: "16 h", titre: "Le portrait" },
  { key: "cocktail", heure: "18 h", titre: "Le cocktail" },
  { key: "soiree", heure: "22 h", titre: "La soirée" },
];

// Taille réelle de l'image (pour bien disposer les photos sur la page) ; sans réponse, le site utilise une taille par défaut.
export function measure(src) {
  return new Promise((resolve) => {
    const image = new window.Image();
    const timer = window.setTimeout(() => resolve({}), 5000);
    image.onload = () => {
      window.clearTimeout(timer);
      resolve({ width: image.naturalWidth, height: image.naturalHeight });
    };
    image.onerror = () => {
      window.clearTimeout(timer);
      resolve({});
    };
    image.src = src;
  });
}

const TEXT_FIELDS = [
  { key: "heure", label: "Heure ou moment", max: 40 },
  { key: "titre", label: "Titre", max: 120 },
  { key: "phrase", label: "Phrase", max: 600, rows: 3 },
];
const LANGS = [
  { key: "fr", label: "Français" },
  { key: "en", label: "Anglais" },
];

// Textes d'origine (lib/i18n.js) d'une étape, dans les deux langues.
function originalTexts(index) {
  return Object.fromEntries(
    LANGS.map(({ key }) => {
      const source = PAGES_COPY.mariage[key]?.chapters?.[index] || {};
      return [key, { heure: source.heure || "", titre: source.titre || "", phrase: source.phrase || "" }];
    })
  );
}

// Heure, titre et phrase d'une étape. Un champ vidé reprend le texte d'origine du site.
function ChapterTexts({ chapter, index, saved, onSaved, onStatus, onError }) {
  const original = useMemo(() => originalTexts(index), [index]);
  const [draft, setDraft] = useState(() =>
    Object.fromEntries(LANGS.map(({ key }) => [key, { ...original[key], ...(saved?.[key] || {}) }]))
  );
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);

  function update(lang, field, value) {
    setDraft((current) => ({ ...current, [lang]: { ...current[lang], [field]: value } }));
    setDirty(true);
  }

  async function save() {
    setBusy(true);
    onError?.("");
    // Seuls les textes différents de l'origine sont enregistrés : le reste suit le texte du site.
    const changed = Object.fromEntries(
      LANGS.map(({ key }) => [
        key,
        Object.fromEntries(
          TEXT_FIELDS.map(({ key: field }) => [field, draft[key][field].trim()]).filter(
            ([field, value]) => value && value !== original[key][field]
          )
        ),
      ])
    );
    const result = await setWeddingTextsAction(chapter.key, changed);
    setBusy(false);
    if (!result.ok) {
      onError?.(result.message || "Impossible d'enregistrer ces textes.");
      return;
    }
    onSaved(result.data);
    onStatus?.(result.message);
    setDirty(false);
  }

  return (
    <details className="rounded-xl border border-line/15 bg-paper/60 p-3">
      <summary className="cursor-pointer text-sm font-bold">Textes de l&apos;étape (heure, titre, phrase)</summary>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {LANGS.map((lang) => (
          <fieldset key={lang.key} className="space-y-2">
            <legend className="text-xs uppercase tracking-[0.18em] text-ink/50">{lang.label}</legend>
            {TEXT_FIELDS.map((field) => (
              <label key={field.key} className="block space-y-1">
                <span className="text-xs text-ink/60">{field.label}</span>
                <textarea
                  rows={field.rows || 1}
                  maxLength={field.max}
                  value={draft[lang.key][field.key]}
                  placeholder={original[lang.key][field.key]}
                  onChange={(event) => update(lang.key, field.key, event.target.value)}
                  className="w-full rounded-lg border border-line/25 bg-white px-3 py-2 text-sm outline-none focus:border-accent"
                />
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <button
        type="button"
        disabled={busy || !dirty}
        onClick={save}
        className="mt-3 rounded-full bg-ink px-5 py-2 text-sm text-paper transition hover:bg-accent disabled:opacity-40"
      >
        {busy ? "Enregistrement..." : "Enregistrer les textes"}
      </button>
    </details>
  );
}

function Chapter({ chapter, index, defaults, saved, savedTexts, hidden, withVisibility, photos, universList, onSaved, onStatus, onError }) {
  const initial = saved?.length ? saved : defaults;
  const [draft, setDraft] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [picking, setPicking] = useState(false);

  function change(next) {
    setDraft(next);
    setDirty(true);
  }

  function move(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= draft.length) return;
    const next = [...draft];
    [next[index], next[target]] = [next[target], next[index]];
    change(next);
  }

  async function add(photo) {
    const size = await measure(photo.src);
    change([...draft, { ...photo, ...size }]);
  }

  async function persist(list) {
    setBusy(true);
    onError?.("");
    const result = await setWeddingChapterAction(chapter.key, list);
    setBusy(false);

    if (!result.ok) {
      onError?.(result.message || "Impossible d'enregistrer ces photos.");
      return false;
    }
    onSaved(result.data);
    onStatus?.(result.message);
    return true;
  }

  async function save() {
    if (!draft.length) {
      onError?.("Gardez au moins une photo, ou revenez aux photos d'origine.");
      return;
    }
    if (await persist(draft)) setDirty(false);
  }

  async function toggleHidden() {
    setBusy(true);
    onError?.("");
    const result = await setWeddingHiddenAction(chapter.key, !hidden);
    setBusy(false);
    if (!result.ok) {
      onError?.(result.message || "Impossible de changer l'affichage de cette étape.");
      return;
    }
    onSaved(result.data);
    onStatus?.(result.message);
  }

  async function reset() {
    if (await persist([])) {
      setDraft(defaults);
      setDirty(false);
    }
  }

  return (
    <li className={`space-y-3 rounded-2xl border p-3 sm:p-4 ${hidden ? "border-dashed border-line/30 bg-ink/[0.03]" : "border-line/20 bg-white/65"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-serif text-lg leading-tight">
          <span className="italic text-accent">{savedTexts?.fr?.heure || chapter.heure}</span> ·{" "}
          {savedTexts?.fr?.titre || chapter.titre}
        </p>
        <p className="text-xs text-ink/55">
          {draft.length} photo{draft.length > 1 ? "s" : ""} · {saved?.length ? "choisies par vous" : "photos d'origine"}
        </p>
      </div>

      {/* Afficher / masquer l'étape sur le site : ses photos et ses textes restent enregistrés ici. */}
      {withVisibility ? (
      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          className="h-4 w-4 accent-ink"
          checked={!hidden}
          disabled={busy}
          onChange={toggleHidden}
        />
        <span>
          Afficher cette étape sur le site
          {hidden ? <span className="ml-2 rounded-full bg-ink/10 px-2 py-0.5 text-xs text-ink/70">Masquée</span> : null}
        </span>
      </label>
      ) : null}

      {draft.length ? (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {draft.map((photo, index) => (
            <li key={`${photo.src}-${index}`} className="space-y-1.5">
              <div className="aspect-[4/5] overflow-hidden rounded-lg bg-ink/5">
                <Thumb src={photo.src} label="" />
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label="Avancer cette photo"
                  className="flex-1 rounded-full border border-line/25 py-1 text-xs hover:border-ink disabled:opacity-30"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === draft.length - 1}
                  aria-label="Reculer cette photo"
                  className="flex-1 rounded-full border border-line/25 py-1 text-xs hover:border-ink disabled:opacity-30"
                >
                  →
                </button>
                <button
                  type="button"
                  onClick={() => change(draft.filter((_, position) => position !== index))}
                  aria-label="Retirer cette photo"
                  className="flex-1 rounded-full border border-red-200 py-1 text-xs text-red-700 hover:bg-red-50"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-ink/55">Aucune photo pour cette étape.</p>
      )}

      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} disabled={busy} onClick={() => setPicking(true)}>
          Ajouter des photos
        </button>
        <button
          type="button"
          disabled={busy || !dirty}
          onClick={save}
          className="rounded-full bg-ink px-5 py-2 text-sm text-paper transition hover:bg-accent disabled:opacity-40"
        >
          {busy ? "Enregistrement..." : "Enregistrer l'étape"}
        </button>
        {saved?.length || dirty ? (
          <button type="button" className={buttonClass} disabled={busy} onClick={reset}>
            Photos d&apos;origine
          </button>
        ) : null}
      </div>

      <ChapterTexts
        key={JSON.stringify(savedTexts || null)}
        chapter={chapter}
        index={index}
        saved={savedTexts}
        onSaved={onSaved}
        onStatus={onStatus}
        onError={onError}
      />

      {picking ? (
        <Picker
          target={{ label: `${chapter.heure} · ${chapter.titre}` }}
          photos={photos}
          universList={universList}
          onPick={add}
          onClose={() => setPicking(false)}
          closeLabel="Terminé"
        />
      ) : null}
    </li>
  );
}

// only : étapes à montrer (par défaut toutes) ; withVisibility : interrupteur « Afficher cette étape sur le site ».
export default function AdminWeddingDay({
  only,
  withVisibility = true,
  photos,
  universList,
  vitrine,
  onVitrineChange,
  onStatus,
  onError,
}) {
  // Photos d'origine de chaque étape, dans le même ordre de priorité que la page Mariage : la sélection de Jerry
  // (data/mariagePhotos.mjs), sinon les anciennes photos de data/mariageJournee.js encore présentes dans la photothèque.
  const defaults = useMemo(() => {
    const byId = new Map(photos.map((photo) => [photo.id, photo]));
    return Object.fromEntries(
      CHAPTERS.map(({ key }) => {
        const selection = getMariagePhotos(key, "fr");
        if (selection.length) {
          return [key, selection.map((photo) => ({ src: photo.src, alt: photo.alt, width: photo.width, height: photo.height }))];
        }
        return [
          key,
          (MARIAGE_CHAPITRES[key] || [])
            .filter((item) => byId.has(item.id))
            .map((item) => ({ src: byId.get(item.id).src, alt: item.alt, width: item.width, height: item.height })),
        ];
      })
    );
  }, [photos]);

  return (
    <ul className="space-y-3">
      {CHAPTERS.map((chapter, index) => (only && !only.includes(chapter.key) ? null : (
        <Chapter
          // La clé change quand l'enregistrement change (retour aux photos d'origine, autre appareil) : brouillon remis à jour.
          key={`${chapter.key}-${JSON.stringify(vitrine.wedding?.[chapter.key] || null)}`}
          chapter={chapter}
          index={index}
          defaults={defaults[chapter.key]}
          saved={vitrine.wedding?.[chapter.key]}
          savedTexts={vitrine.weddingTexts?.[chapter.key]}
          hidden={(vitrine.weddingHidden || []).includes(chapter.key)}
          withVisibility={withVisibility}
          photos={photos}
          universList={universList}
          onSaved={onVitrineChange}
          onStatus={onStatus}
          onError={onError}
        />
      )))}
    </ul>
  );
}
