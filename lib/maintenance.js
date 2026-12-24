import { siteConfig } from "./siteConfig";

// Page d'attente du mode maintenance (bouton « Maintenance » de l'administration).
export const MAINTENANCE_COPY = {
  fr: {
    title: "Bientôt de retour.",
    text: "Le site est en cours de mise à jour. Il revient très vite.",
    contact: "Un projet, une date à vérifier ? Écrivez-moi :",
  },
  en: {
    title: "Back soon.",
    text: "The website is being updated. It will be back very soon.",
    contact: "A project, a date to check? Write to me:",
  },
};

const CRAWLER_PATTERN = /bot\b|crawl|spider|slurp|bingpreview|google-inspectiontool|mediapartners-google|facebookexternalhit|perplexity/i;

export function isCrawler(userAgent) {
  return CRAWLER_PATTERN.test(userAgent || "");
}

// Lecture directe du réglage, sans cache (le proxy n'a pas accès au cache de Next). En cas de doute : site ouvert.
export async function readMaintenanceFlag() {
  const base = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!base || !key) return false;

  try {
    const response = await fetch(`${base}/rest/v1/site_settings?select=value&key=eq.maintenance_mode&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) return false;
    const rows = await response.json();
    return rows?.[0]?.value === true;
  } catch {
    return false;
  }
}

// Réponse pour les robots : même message que la page d'attente, avec le statut 503 « coupure temporaire ».
// Google garde alors les pages déjà enregistrées et repasse plus tard.
export function maintenanceResponse() {
  const { title, text, contact } = MAINTENANCE_COPY.fr;
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${siteConfig.name}</title></head><body><h1>${title}</h1><p>${text}</p><p>${contact} <a href="mailto:${siteConfig.email}">${siteConfig.email}</a></p></body></html>`;

  return new Response(html, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Retry-After": "3600", "Cache-Control": "no-store" },
  });
}
