"use client";

import { useEffect, useState } from "react";
import { ADMIN_HELP } from "./adminHelpContent";

// Encadré « À quoi sert cette section ? » en haut de chaque section de l'administration.
// Ouvert la première fois ; une fois refermé, il reste fermé pour cette section (mémorisé dans ce navigateur).
const STORAGE_KEY = "admin-help-closed";

function readClosed() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeClosed(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Navigation privée ou stockage bloqué : l'encadré se rouvrira simplement à la prochaine visite.
  }
}

export default function AdminHelp({ id }) {
  const help = ADMIN_HELP[id];
  const [open, setOpen] = useState(true);

  // Lu après l'affichage : le serveur ne connaît pas ce que le navigateur a mémorisé.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(!readClosed().includes(id));
  }, [id]);

  if (!help) return null;

  function handleToggle(event) {
    const nextOpen = event.currentTarget.open;
    if (nextOpen === open) return;
    setOpen(nextOpen);
    const others = readClosed().filter((item) => item !== id);
    writeClosed(nextOpen ? others : [...others, id]);
  }

  return (
    <details
      open={open}
      onToggle={handleToggle}
      className="group rounded-2xl border border-accent/25 bg-accent/5 px-4 py-3 text-sm text-ink/75"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-ink">
        <span>
          <span aria-hidden="true" className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[11px] text-paper">
            ?
          </span>
          À quoi sert « {help.title} » ?
        </span>
        <span className="text-xs font-normal text-ink/50">
          <span className="group-open:hidden">Afficher l&apos;aide</span>
          <span className="hidden group-open:inline">Masquer l&apos;aide</span>
        </span>
      </summary>
      <dl className="mt-3 space-y-2.5 leading-relaxed">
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
    </details>
  );
}
