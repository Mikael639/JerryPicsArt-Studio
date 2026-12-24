import { MAINTENANCE_COPY } from "../lib/maintenance";
import { siteConfig } from "../lib/siteConfig";

// Page d'attente montrée aux visiteurs pendant la maintenance : l'e-mail reste accessible pour ne perdre aucune demande.
export default function MaintenanceScreen({ lang }) {
  const copy = MAINTENANCE_COPY[lang] || MAINTENANCE_COPY.fr;

  return (
    <main className="flex min-h-svh flex-col items-center justify-center p-6 text-center">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_70%_30%,rgba(188,125,79,0.12),transparent_42%)]" />
      <p className="text-[11px] uppercase tracking-[0.4em] text-ink/60">{siteConfig.name}</p>
      <h1 className="mt-6 font-serif text-5xl md:text-7xl">{copy.title}</h1>
      <p className="mt-8 max-w-md text-base leading-relaxed text-ink/65 md:text-lg">{copy.text}</p>
      <div className="mt-10 h-px w-24 bg-line/20" />
      <p className="mt-8 text-base text-ink/65">{copy.contact}</p>
      <a
        href={`mailto:${siteConfig.email}`}
        className="mt-4 inline-block rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-paper transition-colors hover:bg-accent"
      >
        {siteConfig.email}
      </a>
    </main>
  );
}
