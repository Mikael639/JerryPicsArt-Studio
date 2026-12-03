"use client";

import { useEffect, useState } from "react";
import { ADMIN_HELP } from "./adminHelpContent";

// Aide de la section ouverte dans l'administration, masquée par défaut :
// - en haut de la section, une ligne « À quoi sert … ? » qui déplie l'explication ;
// - un bouton « ? » flottant (au-dessus de la flèche « remonter »), toujours accessible en faisant défiler,
//   qui ouvre la même explication dans une fenêtre (en bas de l'écran sur téléphone).

function HelpBody({ help }) {
  return (
    <dl className="space-y-2.5 leading-relaxed">
      <div>
        <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">À quoi ça sert</dt>
        <dd>{help.what}</dd>
      </div>
      {help.where?.length ? (
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">Où ça apparaît sur le site</dt>
          <dd className="flex flex-wrap gap-x-3 gap-y-1">
            {help.where.map((place) => (
              <a
                key={place.href + place.label}
                href={place.href}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                {place.label} ↗
              </a>
            ))}
          </dd>
        </div>
      ) : null}
      {help.tip ? (
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">Bon à savoir</dt>
          <dd>{help.tip}</dd>
        </div>
      ) : null}
    </dl>
  );
}

export default function AdminHelp({ id }) {
  const help = ADMIN_HELP[id];
  const [inlineOpen, setInlineOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Changement de section : l'aide se replie.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInlineOpen(false);
    setSheetOpen(false);
  }, [id]);

  // Fenêtre ouverte : Échap la ferme.
  useEffect(() => {
    if (!sheetOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  if (!help) return null;

  return (
    <>
      <div className="text-sm text-ink/75">
        <button
          type="button"
          onClick={() => setInlineOpen((open) => !open)}
          aria-expanded={inlineOpen}
          className="inline-flex items-center gap-2 rounded-full px-1 py-1 text-ink/65 transition hover:text-ink"
        >
          <span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-paper">
            ?
          </span>
          <span className="underline decoration-ink/25 underline-offset-4">À quoi sert « {help.title} » ?</span>
        </button>
        {inlineOpen ? (
          <div className="mt-2 rounded-2xl border border-accent/25 bg-accent/5 px-4 py-3">
            <HelpBody help={help} />
          </div>
        ) : null}
      </div>

      {/* Bouton flottant : au-dessus de la flèche « remonter » (en bas à droite). */}
      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        aria-label={`Aide : à quoi sert « ${help.title} » ?`}
        className="fixed bottom-20 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-ink font-serif text-xl text-paper shadow-[0_18px_52px_rgba(12,10,8,0.25)] transition hover:bg-accent md:bottom-24 md:right-8"
      >
        ?
      </button>

      {sheetOpen ? (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/40 md:items-center" onClick={() => setSheetOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`À quoi sert « ${help.title} » ?`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[80vh] w-full overflow-y-auto rounded-t-3xl bg-paper p-6 text-sm text-ink/80 shadow-2xl md:max-w-lg md:rounded-3xl"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <p className="font-serif text-2xl leading-tight text-ink">À quoi sert « {help.title} » ?</p>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Fermer l'aide"
                className="rounded-full border border-line/25 px-3 py-1 text-xs hover:border-ink"
              >
                Fermer
              </button>
            </div>
            <HelpBody help={help} />
          </div>
        </div>
      ) : null}
    </>
  );
}
