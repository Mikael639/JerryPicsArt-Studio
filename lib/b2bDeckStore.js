import crypto from "node:crypto";
import { B2B_DECK_FILE_URL } from "./publicAssets";
import { isR2Configured, uploadR2Object } from "./r2Storage";
import { readSetting, writeSetting } from "./siteSettings";

// Dossier B2B (PDF) remplaçable depuis l'administration, sans toucher au code.
//
// Vercel refuse les envois de plus de 4,5 Mo et un PDF ne se compresse pas dans le navigateur : le fichier passe donc
// quelques secondes par le stockage Supabase (qui accepte un envoi direct du navigateur avec une adresse signée),
// puis le serveur le recopie sur Cloudflare R2 et efface la copie temporaire.
// Le site sert toujours /dossier-b2b-jerrypicsart.pdf (app/dossier-b2b-jerrypicsart.pdf/route.js), qui renvoie
// vers le fichier en cours : les liens déjà envoyés par e-mail restent valables.

const SETTING_KEY = "b2b_deck";
const TEMP_BUCKET = "portfolio-images";
const TEMP_PREFIX = "tmp/b2b/";
const MAX_BYTES = 30 * 1024 * 1024;

function supabaseUrl() {
  return (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
}

function serviceHeaders(extra = {}) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  return { apikey: key, Authorization: `Bearer ${key}`, ...extra };
}

// Fichier en cours : celui enregistré depuis l'administration, sinon le dossier d'origine.
export async function getB2bDeck() {
  const stored = await readSetting(SETTING_KEY);
  if (stored?.url && /^https:\/\//.test(stored.url)) return stored;
  return { url: B2B_DECK_FILE_URL, size: null, updatedAt: null, original: true };
}

// Étape 1 : adresse d'envoi signée (valable 2 heures) pour que le navigateur dépose le PDF dans le stockage temporaire.
export async function createB2bDeckUploadTicket() {
  if (!supabaseUrl()) throw new Error("La base de données n'est pas configurée.");
  if (!isR2Configured()) throw new Error("Le stockage Cloudflare n'est pas configuré.");
  const path = `${TEMP_PREFIX}${crypto.randomUUID()}.pdf`;
  const response = await fetch(`${supabaseUrl()}/storage/v1/object/upload/sign/${TEMP_BUCKET}/${path}`, {
    method: "POST",
    headers: serviceHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({}),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Adresse d'envoi refusée (${response.status}).`);
  const { url } = await response.json();
  if (!url) throw new Error("Adresse d'envoi manquante.");
  return { path, uploadUrl: `${supabaseUrl()}/storage/v1${url}` };
}

async function deleteTemp(path) {
  await fetch(`${supabaseUrl()}/storage/v1/object/${TEMP_BUCKET}`, {
    method: "DELETE",
    headers: serviceHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ prefixes: [path] }),
    cache: "no-store",
  }).catch(() => {});
}

// Étape 2 : le PDF déposé est vérifié, recopié sur Cloudflare R2 sous un nouveau nom (pas d'ancienne version gardée
// en mémoire par les navigateurs), puis devient le dossier en cours. La copie temporaire est effacée dans tous les cas.
export async function publishB2bDeck(path) {
  if (typeof path !== "string" || !path.startsWith(TEMP_PREFIX) || !/^[a-z0-9/-]+\.pdf$/i.test(path)) {
    throw new Error("Fichier introuvable.");
  }
  try {
    const response = await fetch(`${supabaseUrl()}/storage/v1/object/${TEMP_BUCKET}/${path}`, {
      headers: serviceHeaders(),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Le fichier envoyé est introuvable. Recommencez l'envoi.");
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length > MAX_BYTES) throw new Error("Le PDF dépasse 30 Mo.");
    if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") throw new Error("Ce fichier n'est pas un PDF.");

    const stamp = new Date().toISOString().slice(0, 10);
    const { publicUrl } = await uploadR2Object({
      storagePath: `documents/dossier-b2b-jerrypicsart-${stamp}-${crypto.randomUUID().slice(0, 8)}.pdf`,
      buffer,
      contentType: "application/pdf",
    });
    const deck = { url: publicUrl, size: buffer.length, updatedAt: new Date().toISOString() };
    await writeSetting(SETTING_KEY, deck);
    return deck;
  } finally {
    await deleteTemp(path);
  }
}
