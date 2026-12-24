"use server";

import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import { cookies, headers } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCookieOptions,
  isAdminConfigured,
  validateAdminCredentials,
  verifyAdminSessionToken,
} from "../../../lib/adminAuth";
import sharp from "sharp";
import { defaultPortfolioCategory } from "../../../lib/categories";
import {
  downloadDriveFile,
  extractDriveFolderId,
  isDriveConfigured,
  isValidDriveFileId,
  listDriveImages,
} from "../../../lib/googleDrive";
import { getAdminContent } from "../../../lib/adminContent";
import { updateSiteContent } from "../../../lib/siteContent";
import { updateLayout } from "../../../lib/layoutContent";
import { setVitrinePhoto, setVitrineWedding, setVitrineWeddingHidden, setVitrineWeddingTexts } from "../../../lib/vitrineContent";
import { getUniversOverrides, moveUniversPhoto, updateUniversOverride } from "../../../lib/universContent";
import { getUniversList, redistributeUniversImages } from "../../../data/univers";
import { deleteR2Object, isR2Configured, uploadR2Object } from "../../../lib/r2Storage";
import { createB2bDeckUploadTicket, getB2bDeck, publishB2bDeck } from "../../../lib/b2bDeckStore";
import { getJournalForAdmin, saveJournal } from "../../../lib/journalAdmin";
import { getOffersForAdmin, saveOffersPage } from "../../../lib/offersContent";
import { clearLoginFailures, getLoginBlock, recordLoginFailure } from "../../../lib/loginThrottle";
import { sendTrustpilotReviewInvitation } from "../../../lib/reviewInvitation";
import crypto from "node:crypto";
import { deleteContactMessage, listContactMessages, updateContactMessageStatus } from "../../../lib/contactStore";
import {
  createAdminPhotos,
  deleteAdminPhoto,
  getAdminPhotos,
  isAdminStorageConfigured,
  MAX_BULK_UPLOAD_COUNT,
  MAX_UPLOAD_FILE_SIZE_BYTES,
  reorderAdminPhotos,
  updateAdminPhoto,
} from "../../../lib/photoRepository";
import {
  getAboutCopy,
  getCategories,
  getHomeCopy,
  getMaintenanceMode,
  updateAboutCopy,
  updateCategories,
  updateHomeCopy,
  updateMaintenanceMode,
} from "../../../lib/siteSettings";

// Dossier B2B (Textes & réglages > Dossier B2B) : étape 1, adresse d'envoi pour le navigateur ; étape 2, publication.
export async function getB2bDeckAction() {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  return createActionResult({ ok: true, message: "", data: await getB2bDeck() });
}

export async function createB2bDeckUploadAction() {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  try {
    return createActionResult({ ok: true, message: "", data: await createB2bDeckUploadTicket() });
  } catch (error) {
    console.error("B2B deck upload ticket failed", error);
    return createActionResult({ ok: false, message: "Impossible de préparer l'envoi. Réessayez dans un instant." });
  }
}

export async function publishB2bDeckAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  try {
    const deck = await publishB2bDeck(String(formData.get("path") || ""));
    updateTag("site-settings");
    return createActionResult({ ok: true, message: "Nouveau dossier B2B en ligne.", data: deck });
  } catch (error) {
    console.error("B2B deck publish failed", error);
    return createActionResult({ ok: false, message: error.message || "La publication du dossier a échoué." });
  }
}

// Tarifs et FAQ des pages Entreprises, Événements et Mariage (Textes & réglages > Tarifs & FAQ).
export async function getOffersAdminAction() {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  return createActionResult({ ok: true, message: "", data: await getOffersForAdmin() });
}

export async function saveOffersAction(page, input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  try {
    const data = await saveOffersPage(page, input);
    updateTag("site-settings");
    revalidatePath("/", "layout");
    return createActionResult({ ok: true, message: "Tarifs et questions enregistrés. Le site est à jour.", data });
  } catch (error) {
    console.error("Offers save failed", error);
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer." });
  }
}

// Journal et études de cas (onglet « Journal ») : lecture, enregistrement, envoi de photos.
export async function getJournalAdminAction() {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  return createActionResult({ ok: true, message: "", data: await getJournalForAdmin() });
}

export async function saveJournalAction(input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  try {
    const journal = await saveJournal(input);
    updateTag("site-settings");
    revalidatePath("/", "layout");
    return createActionResult({ ok: true, message: "Journal enregistré. Le site est à jour.", data: journal });
  } catch (error) {
    console.error("Journal save failed", error);
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer le Journal." });
  }
}

// Photos d'un article : WebP de 2 000 px au plus sur R2 (journal/<slug>/). Elles ne sont ajoutées à l'article
// qu'au clic sur « Enregistrer ». formData : slug, files.
export async function uploadJournalPhotosAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  if (!isR2Configured()) return createActionResult({ ok: false, message: "Le stockage R2 n'est pas encore configuré." });

  const slug = toStringValue(formData.get("slug"));
  if (!/^[a-z0-9-]{1,120}$/.test(slug)) return createActionResult({ ok: false, message: "Adresse de l'article invalide." });
  const files = formData.getAll("files").filter((value) => value && typeof value !== "string");
  if (files.length === 0) return createActionResult({ ok: false, message: "Veuillez sélectionner au moins une image." });
  if (files.some((file) => !file.type?.startsWith("image/"))) {
    return createActionResult({ ok: false, message: "Seuls les fichiers image sont acceptés." });
  }
  if (files.some((file) => file.size > MAX_UPLOAD_FILE_SIZE_BYTES)) {
    return createActionResult({ ok: false, message: "Un fichier dépasse la limite de 15 Mo." });
  }

  const photos = [];
  const failed = [];
  for (const file of files) {
    try {
      const output = await sharp(Buffer.from(await file.arrayBuffer()))
        .rotate()
        .resize(2000, 2000, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer({ resolveWithObject: true });
      const { publicUrl } = await uploadR2Object({
        storagePath: `journal/${slug}/${slug}-${crypto.randomUUID().slice(0, 8)}.webp`,
        buffer: output.data,
        contentType: "image/webp",
      });
      photos.push({ src: publicUrl, width: output.info.width, height: output.info.height, alt: { fr: "", en: "" } });
    } catch {
      failed.push(file.name || "photo");
    }
  }
  if (photos.length === 0) return createActionResult({ ok: false, message: `Impossible de traiter : ${failed.join(", ")}.` });
  return createActionResult({
    ok: true,
    message: `${photos.length} photo(s) ajoutée(s)${failed.length ? `, ${failed.length} ignorée(s)` : ""}. Écrivez leur description puis enregistrez.`,
    data: photos,
  });
}

// Photo des personnes qui témoignent (Textes & réglages > Avis clients), affichée à côté de leur avis.
export async function uploadTestimonialPhotoAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  if (!isR2Configured()) return createActionResult({ ok: false, message: "Le stockage R2 n'est pas encore configuré." });

  const file = formData.get("file");
  if (!file || typeof file === "string" || !file.type?.startsWith("image/")) {
    return createActionResult({ ok: false, message: "Veuillez choisir une image." });
  }
  if (file.size > MAX_UPLOAD_FILE_SIZE_BYTES) return createActionResult({ ok: false, message: "Le fichier dépasse la limite de 15 Mo." });

  try {
    const output = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer({ resolveWithObject: true });
    const { publicUrl } = await uploadR2Object({
      storagePath: `site/temoignages/avis-${crypto.randomUUID().slice(0, 8)}.webp`,
      buffer: output.data,
      contentType: "image/webp",
    });
    return createActionResult({
      ok: true,
      message: "Photo ajoutée. Enregistrez pour la publier.",
      data: { src: publicUrl, width: output.info.width, height: output.info.height, alt: "" },
    });
  } catch {
    return createActionResult({ ok: false, message: "Impossible de traiter cette photo." });
  }
}

// Photos de la page À propos (Pages du site > À propos) : portrait du haut de page et photo du parcours.
export async function uploadAboutPhotoAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  if (!isR2Configured()) return createActionResult({ ok: false, message: "Le stockage R2 n'est pas encore configuré." });

  const file = formData.get("file");
  if (!file || typeof file === "string" || !file.type?.startsWith("image/")) {
    return createActionResult({ ok: false, message: "Veuillez choisir une image." });
  }
  if (file.size > MAX_UPLOAD_FILE_SIZE_BYTES) return createActionResult({ ok: false, message: "Le fichier dépasse la limite de 15 Mo." });

  try {
    const output = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 86 })
      .toBuffer({ resolveWithObject: true });
    const { publicUrl } = await uploadR2Object({
      storagePath: `site/about/jerry-${crypto.randomUUID().slice(0, 8)}.webp`,
      buffer: output.data,
      contentType: "image/webp",
    });
    return createActionResult({
      ok: true,
      message: "Photo envoyée. Enregistrez la page pour la publier.",
      data: { src: publicUrl, width: output.info.width, height: output.info.height },
    });
  } catch {
    return createActionResult({ ok: false, message: "Impossible de traiter cette photo." });
  }
}

function unauthorizedResult(message = "Session expirée ou non autorisée.") {
  return createActionResult({ ok: false, message });
}

function createActionResult({ ok, message, data = null }) {
  return {
    ok,
    message,
    data,
  };
}

function revalidatePublicPhotoViews() {
  revalidateTag("public-photos");
  revalidatePath("/");
  revalidatePath("/signature");
  revalidatePath("/evenements");
  revalidatePath("/mariage");
  revalidatePath("/entreprises");
  revalidatePath("/a-propos");
  revalidatePath("/contact");
}

function revalidateAdminViews() {
  revalidatePath("/admin");
  revalidatePath("/admin/photos");
}

async function getAuthorizedCookieStore() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value || "";
  if (!verifyAdminSessionToken(token)) {
    return null;
  }

  return cookieStore;
}

function toStringValue(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function toBooleanValue(value, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.toLowerCase() === "true";
  return fallback;
}

// Adresse IP du visiteur (Vercel la renseigne dans x-forwarded-for) ; sert à la limite d'essais de connexion.
async function getClientIp() {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return requestHeaders.get("x-real-ip")?.trim() || "unknown";
}

export async function loginAdminAction(credentials) {
  if (!isAdminConfigured()) {
    return createActionResult({
      ok: false,
      message: "L'authentification admin n'est pas configurée (ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET).",
    });
  }

  const username = typeof credentials?.username === "string" ? credentials.username : "";
  const password = typeof credentials?.password === "string" ? credentials.password : "";

  // Limite d'essais : 5 échecs en 15 minutes par adresse IP (voir lib/loginThrottle.js).
  const ip = await getClientIp();
  const block = await getLoginBlock(ip);
  if (block.blocked) {
    return createActionResult({
      ok: false,
      message: `Trop de tentatives. Réessayez dans ${block.retryAfterMinutes} minute${block.retryAfterMinutes > 1 ? "s" : ""}.`,
    });
  }

  if (!validateAdminCredentials(username, password)) {
    await recordLoginFailure(ip);
    return createActionResult({ ok: false, message: "Identifiants invalides." });
  }

  await clearLoginFailures(ip);
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, createAdminSessionToken(username), getAdminCookieOptions());
  const [photos, messages, categories, homeCopy, aboutCopy, maintenanceMode, content] = await Promise.all([
    getAdminPhotos(),
    listContactMessages(),
    getCategories(),
    getHomeCopy(),
    getAboutCopy(),
    getMaintenanceMode(),
    getAdminContent(),
  ]);

  return createActionResult({
    ok: true,
    message: "Connexion à l'espace d'administration réussie.",
    data: { photos, messages, categories, homeCopy, aboutCopy, maintenanceMode, content },
  });
}

export async function logoutAdminAction() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, "", {
    ...getAdminCookieOptions(),
    maxAge: 0,
  });

  return createActionResult({ ok: true, message: "Déconnecté." });
}

export async function uploadAdminPhotosAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  if (!isAdminStorageConfigured()) {
    return createActionResult({ ok: false, message: "Le stockage Supabase / R2 n'est pas encore configuré." });
  }

  const filesFromForm = formData.getAll("files");
  const fallbackSingleFile = formData.get("file");
  const files = [...filesFromForm, fallbackSingleFile]
    .filter(Boolean)
    .filter((value) => typeof value !== "string");

  if (files.length === 0) {
    return createActionResult({ ok: false, message: "Veuillez sélectionner au moins une image." });
  }

  if (files.length > MAX_BULK_UPLOAD_COUNT) {
    return createActionResult({ ok: false, message: `Maximum ${MAX_BULK_UPLOAD_COUNT} photos par envoi.` });
  }

  const invalidFile = files.find((file) => !file.type?.startsWith("image/"));
  if (invalidFile) {
    return createActionResult({ ok: false, message: "Seuls les fichiers image sont acceptés." });
  }

  const oversizedFile = files.find((file) => file.size > MAX_UPLOAD_FILE_SIZE_BYTES);
  if (oversizedFile) {
    return createActionResult({ ok: false, message: "Un fichier dépasse la limite de 15 Mo." });
  }

  try {
    const created = await createAdminPhotos({
      files,
      title: toStringValue(formData.get("title")),
      alt: toStringValue(formData.get("alt")),
      category: toStringValue(formData.get("category"), defaultPortfolioCategory),
      roles: toStringValue(formData.get("roles"), "[]"),
      isPublished: toBooleanValue(formData.get("isPublished"), true),
      isPinned: toBooleanValue(formData.get("isPinned"), false),
    });

    revalidatePublicPhotoViews();
    revalidateAdminViews();
    const photos = await getAdminPhotos();
    return createActionResult({
      ok: true,
      message: `${created.length || files.length} photo(s) ajoutée(s).`,
      data: photos,
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'ajouter la photo." });
  }
}

export async function refreshAdminPhotosAction() {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();
  return createActionResult({ ok: true, message: "", data: await getAdminPhotos() });
}

export async function listDriveFolderAction(link) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  if (!isDriveConfigured()) {
    return createActionResult({ ok: false, message: "L'import Google Drive n'est pas encore configuré (clé GOOGLE_DRIVE_API_KEY manquante)." });
  }

  const folderId = extractDriveFolderId(link);
  if (!folderId) {
    return createActionResult({ ok: false, message: "Ce lien ne ressemble pas à un dossier Google Drive." });
  }

  try {
    const files = await listDriveImages(folderId);
    if (files.length === 0) {
      return createActionResult({ ok: false, message: "Aucune image trouvée dans ce dossier." });
    }
    return createActionResult({
      ok: true,
      message: `${files.length} image(s) trouvée(s).`,
      data: files.map((file) => ({ id: file.id, name: file.name, size: Number(file.size) || 0 })),
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de lire le dossier." });
  }
}

// Importe un petit lot de fichiers Drive (le client enchaîne les lots) : téléchargement, allègement, puis ajout au portfolio.
export async function importDrivePhotosAction(input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  if (!isDriveConfigured() || !isAdminStorageConfigured()) {
    return createActionResult({ ok: false, message: "L'import Google Drive ou le stockage n'est pas configuré." });
  }

  const items = (Array.isArray(input?.files) ? input.files : []).filter((item) => isValidDriveFileId(item?.id));
  if (items.length === 0 || items.length > 4) {
    return createActionResult({ ok: false, message: "Lot de fichiers invalide." });
  }

  const files = [];
  const failed = [];

  for (const item of items) {
    const name = toStringValue(item.name, "photo").replace(/\.[^/.]+$/, "") || "photo";
    try {
      const original = await downloadDriveFile(item.id);
      const output = await sharp(original)
        .rotate()
        .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();

      if (output.length > MAX_UPLOAD_FILE_SIZE_BYTES) throw new Error("trop lourd");
      files.push(new File([output], `${name}.jpg`, { type: "image/jpeg" }));
    } catch {
      failed.push(item.name || item.id);
    }
  }

  if (files.length === 0) {
    return createActionResult({ ok: false, message: `Impossible de traiter : ${failed.join(", ")}.` });
  }

  try {
    await createAdminPhotos({
      files,
      title: toStringValue(input.title),
      alt: toStringValue(input.alt),
      category: toStringValue(input.category, defaultPortfolioCategory),
      roles: toStringValue(input.roles, "[]"),
      isPublished: toBooleanValue(input.isPublished, true),
      isPinned: toBooleanValue(input.isPinned, false),
    });

    revalidatePublicPhotoViews();
    revalidateAdminViews();
    return createActionResult({
      ok: true,
      message: failed.length ? `${files.length} ajoutée(s), ${failed.length} ignorée(s) : ${failed.join(", ")}.` : `${files.length} photo(s) ajoutée(s).`,
      data: { added: files.length, failed },
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'ajouter les photos." });
  }
}

export async function updateAdminPhotoAction(input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  const id = toStringValue(input?.id);
  if (!id) {
    return createActionResult({ ok: false, message: "Identifiant de photo manquant." });
  }

  try {
    await updateAdminPhoto(id, {
      title: input?.title,
      alt: input?.alt,
      category: input?.category,
      roles: input?.roles,
      isPublished: input?.isPublished,
      isPinned: input?.isPinned,
      mobileObjectPosition: input?.mobileObjectPosition,
    });

    revalidatePublicPhotoViews();
    revalidateAdminViews();
    const photos = await getAdminPhotos();
    return createActionResult({ ok: true, message: "Photo mise à jour.", data: photos });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de mettre à jour la photo." });
  }
}

export async function deleteAdminPhotoAction(id) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  const photoId = toStringValue(id);
  if (!photoId) {
    return createActionResult({ ok: false, message: "Identifiant de photo manquant." });
  }

  try {
    await deleteAdminPhoto(photoId);
    revalidatePublicPhotoViews();
    revalidateAdminViews();
    const photos = await getAdminPhotos();
    return createActionResult({ ok: true, message: "Photo supprimée.", data: photos });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de supprimer la photo." });
  }
}

export async function reorderAdminPhotosAction(items) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const photos = await reorderAdminPhotos(items);
    revalidatePublicPhotoViews();
    revalidateAdminViews();
    return createActionResult({ ok: true, message: "Ordre des photos enregistré.", data: photos });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer l'ordre des photos." });
  }
}

export async function updateContactStatusAction(id, status) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const messages = await updateContactMessageStatus(id, status);
    revalidateAdminViews();
    return createActionResult({ ok: true, message: "Statut du message mis à jour.", data: messages });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de mettre à jour le message." });
  }
}

export async function updateHomeCopyAction(input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const copy = await updateHomeCopy(input);
    revalidateTag("site-settings");
    revalidatePath("/");
    revalidateAdminViews();
    return createActionResult({ ok: true, message: "Textes de l'accueil enregistrés.", data: copy });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer les textes de l'accueil." });
  }
}

export async function updateAboutCopyAction(input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const copy = await updateAboutCopy(input);
    revalidateTag("site-settings");
    revalidatePath("/a-propos");
    revalidateAdminViews();
    return createActionResult({ ok: true, message: "Textes de la page À propos enregistrés.", data: copy });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer la page À propos." });
  }
}

export async function updateCategoriesAction(input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const categories = await updateCategories(input);
    revalidateTag("site-settings");
    revalidatePublicPhotoViews();
    revalidateAdminViews();
    return createActionResult({ ok: true, message: "Thèmes enregistrés.", data: categories });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer les thèmes." });
  }
}

export async function updateMaintenanceModeAction(isEnabled) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const status = await updateMaintenanceMode(isEnabled);
    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    return createActionResult({
      ok: true,
      message: `Mode maintenance ${status ? "activé" : "désactivé"}.`,
      data: status,
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de modifier le mode maintenance." });
  }
}

export async function deleteContactMessageAction(id) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const messages = await deleteContactMessage(id);
    revalidateAdminViews();
    return createActionResult({ ok: true, message: "Message supprimé définitivement.", data: messages });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de supprimer le message." });
  }
}

// Un univers : titre, crédits, contexte, ordre des photos, photos masquées, couverture, textes
// alternatifs. Un champ texte vide efface la modification et revient à data/univers.js (import du Drive).
export async function updateUniversAction(slug, patch) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    await updateUniversOverride(slug, {
      titre: toStringValue(patch?.titre),
      credits: toStringValue(patch?.credits),
      contexte: toStringValue(patch?.contexte),
      order: Array.isArray(patch?.order) ? patch.order : [],
      hidden: Array.isArray(patch?.hidden) ? patch.hidden : [],
      cover: toStringValue(patch?.cover),
      alt: patch?.alt && typeof patch.alt === "object" ? patch.alt : {},
    });

    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    const content = await getAdminContent();
    return createActionResult({ ok: true, message: "Univers enregistré.", data: content.universList });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer cet univers." });
  }
}

// Disposition : ordre des cartes de l'accueil (et lesquelles s'affichent), ordre des univers de chaque page.
export async function updateLayoutAction(patch) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const layout = await updateLayout({
      doors: Array.isArray(patch?.doors) ? patch.doors : undefined,
      univers: patch?.univers && typeof patch.univers === "object" ? patch.univers : undefined,
    });

    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    const content = await getAdminContent();
    return createActionResult({
      ok: true,
      message: "Mise en page enregistrée.",
      data: { layout, universList: content.universList },
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer la mise en page." });
  }
}

// Vitrine du site : choisit (ou, avec photo null, efface) la photo d'une carte de l'accueil ou d'une couverture d'univers.
// kind : "doors" ou "covers" ; key : identifiant de la carte ou de l'univers.
export async function setVitrinePhotoAction(kind, key, photo) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const vitrine = await setVitrinePhoto(kind, toStringValue(key), photo ? { src: toStringValue(photo.src), alt: toStringValue(photo.alt), width: photo.width, height: photo.height } : null);

    updateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    return createActionResult({ ok: true, message: photo ? "Photo enregistrée." : "Retour à la sélection automatique.", data: vitrine });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer cette photo." });
  }
}

// Journée de mariage : photos d'une étape (preparatifs, ceremonie, traditions, portrait, cocktail, soiree). Liste vide = photos d'origine.
export async function setWeddingChapterAction(chapter, photos) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const list = (Array.isArray(photos) ? photos : []).map((photo) => ({
      src: toStringValue(photo?.src),
      alt: toStringValue(photo?.alt),
      width: photo?.width,
      height: photo?.height,
    }));
    const vitrine = await setVitrineWedding(toStringValue(chapter), list);

    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    return createActionResult({
      ok: true,
      message: list.length ? "Photos de l'étape enregistrées." : "Retour aux photos d'origine.",
      data: vitrine,
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer ces photos." });
  }
}

const CLIENT_LOGO_MAX_BYTES = 2 * 1024 * 1024;

// Logo d'un client : PNG, WebP ou JPEG (jamais de SVG), 2 Mo au plus. Retourne l'adresse publique et les dimensions.
export async function uploadClientLogoAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  if (!isR2Configured()) {
    return createActionResult({ ok: false, message: "Le stockage R2 n'est pas encore configuré." });
  }

  const file = formData.get("file");
  if (!file || typeof file === "string") return createActionResult({ ok: false, message: "Aucun fichier reçu." });
  if (!["image/png", "image/webp", "image/jpeg"].includes(file.type)) {
    return createActionResult({ ok: false, message: "Utilisez un logo au format PNG, WebP ou JPEG (pas de SVG)." });
  }
  if (file.size > CLIENT_LOGO_MAX_BYTES) return createActionResult({ ok: false, message: "Le logo dépasse 2 Mo." });

  try {
    // Un logo s'affiche en petit : on le réduit à 800 px de large au plus (transparence conservée), même format.
    const pipeline = sharp(Buffer.from(await file.arrayBuffer())).rotate().resize({ width: 800, height: 800, fit: "inside", withoutEnlargement: true });
    const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const { data: buffer, info } = await (extension === "png"
      ? pipeline.png({ compressionLevel: 9 })
      : extension === "webp"
      ? pipeline.webp({ quality: 85 })
      : pipeline.jpeg({ quality: 88, mozjpeg: true })
    ).toBuffer({ resolveWithObject: true });
    const { width, height } = info;
    if (!width || !height) throw new Error("Image illisible.");

    const { publicUrl } = await uploadR2Object({
      storagePath: `clients/${crypto.randomUUID()}.${extension}`,
      buffer,
      contentType: file.type,
    });
    const light = await isLightLogo(buffer);
    return createActionResult({ ok: true, message: "Logo envoyé.", data: { logo: publicUrl, width, height, light } });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'envoyer ce logo." });
  }
}

// Logo blanc sur fond transparent ? (pixels visibles presque tous clairs) : il faudra l'assombrir à l'affichage.
async function isLightLogo(buffer) {
  const { data, info } = await sharp(buffer).ensureAlpha().resize(200, 200, { fit: "inside" }).raw().toBuffer({ resolveWithObject: true });
  let visible = 0;
  let bright = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i + 3] < 128) continue;
    visible += 1;
    if (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2] > 200) bright += 1;
  }
  const transparent = visible < (data.length / info.channels) * 0.95;
  return transparent && visible > 0 && bright / visible > 0.8;
}

const UNIVERS_MAX_SIDE = 2400;

// Redimensionne une photo d'univers (2 400 px au plus) et l'envoie sur R2.
async function storeUniversImage(slug, file) {
  const output = await sharp(Buffer.from(await file.arrayBuffer()))
    .rotate()
    .resize(UNIVERS_MAX_SIDE, UNIVERS_MAX_SIDE, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });

  const storagePath = `univers/${slug}/${crypto.randomUUID()}.jpg`;
  const { publicUrl } = await uploadR2Object({ storagePath, buffer: output.data, contentType: "image/jpeg" });
  return { src: publicUrl, storagePath, width: output.info.width, height: output.info.height };
}

// Une photo de l'univers : ajoutée depuis l'administration, ou importée du Drive (et pas déjà retirée).
function findUniversPhoto(slug, photoId, overrides) {
  const current = overrides[slug];
  const added = current?.added?.find((item) => item.id === photoId) || null;
  const imported =
    !added &&
    !(current?.removed || []).includes(photoId) &&
    // Photos importées du Drive, y compris celles venues d'un autre univers (« Déplacer vers… »).
    Boolean(
      redistributeUniversImages(getUniversList(), overrides)
        .find((item) => item.slug === slug)
        ?.images.some((image) => image.id === photoId)
    );
  return { current, added, imported };
}

// Déplace une photo vers un autre univers, sur la même page ou une autre (Signature, Événements, Entreprises).
export async function moveUniversPhotoAction(fromSlug, photoId, toSlug) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    await moveUniversPhoto(toStringValue(fromSlug), toStringValue(photoId), toStringValue(toSlug), getUniversList());
    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    const content = await getAdminContent();
    return createActionResult({ ok: true, message: "Photo déplacée.", data: content.universList });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de déplacer cette photo." });
  }
}

// Ajout de photos à un univers par envoi direct : redimensionnement à 2 400 px, envoi sur R2, enregistrement.
// formData : slug, files (sélection multiple).
export async function addUniversPhotosAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  if (!isR2Configured()) {
    return createActionResult({ ok: false, message: "Le stockage R2 n'est pas encore configuré." });
  }

  const slug = toStringValue(formData.get("slug"));
  const univers = getUniversList().find((item) => item.slug === slug);
  if (!univers) return createActionResult({ ok: false, message: "Univers inconnu." });

  const files = formData.getAll("files").filter((value) => value && typeof value !== "string");
  if (files.length === 0) return createActionResult({ ok: false, message: "Veuillez sélectionner au moins une image." });
  if (files.length > MAX_BULK_UPLOAD_COUNT) {
    return createActionResult({ ok: false, message: `Maximum ${MAX_BULK_UPLOAD_COUNT} photos par envoi.` });
  }
  if (files.some((file) => !file.type?.startsWith("image/"))) {
    return createActionResult({ ok: false, message: "Seuls les fichiers image sont acceptés." });
  }
  if (files.some((file) => file.size > MAX_UPLOAD_FILE_SIZE_BYTES)) {
    return createActionResult({ ok: false, message: "Un fichier dépasse la limite de 15 Mo." });
  }

  const added = [];
  const failed = [];

  for (const file of files) {
    try {
      const output = await sharp(Buffer.from(await file.arrayBuffer()))
        .rotate()
        .resize(UNIVERS_MAX_SIDE, UNIVERS_MAX_SIDE, { fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer({ resolveWithObject: true });

      const uid = crypto.randomUUID();
      const storagePath = `univers/${slug}/${uid}.jpg`;
      const { publicUrl } = await uploadR2Object({ storagePath, buffer: output.data, contentType: "image/jpeg" });
      added.push({
        id: `up-${uid}`,
        src: publicUrl,
        storagePath,
        width: output.info.width,
        height: output.info.height,
        alt: `Photographie de l'univers ${univers.titre.fr}`,
      });
    } catch {
      failed.push(file.name || "photo");
    }
  }

  if (added.length === 0) {
    return createActionResult({ ok: false, message: `Impossible de traiter : ${failed.join(", ")}.` });
  }

  try {
    const overrides = await getUniversOverrides();
    await updateUniversOverride(slug, { added: [...(overrides[slug]?.added || []), ...added] });
    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    const content = await getAdminContent();
    return createActionResult({
      ok: true,
      message: failed.length
        ? `${added.length} photo(s) ajoutée(s), ${failed.length} ignorée(s) : ${failed.join(", ")}. Pensez à corriger le texte alternatif.`
        : `${added.length} photo(s) ajoutée(s). Pensez à corriger leur texte alternatif.`,
      data: content.universList,
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer ces photos." });
  }
}

// Retire une photo de l'univers, quelle qu'elle soit. Une photo ajoutée depuis l'administration est supprimée
// définitivement ; une photo importée du Drive est retirée du site (son original reste dans le Drive et sur R2).
export async function removeUniversPhotoAction(slug, photoId) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const overrides = await getUniversOverrides();
    const { current, added, imported } = findUniversPhoto(slug, photoId, overrides);
    if (!added && !imported) return createActionResult({ ok: false, message: "Photo introuvable." });

    const patch = {
      hidden: (current?.hidden || []).filter((id) => id !== photoId),
      order: (current?.order || []).filter((id) => id !== photoId),
      cover: current?.cover === photoId ? "" : current?.cover || "",
      alt: Object.fromEntries(Object.entries(current?.alt || {}).filter(([id]) => id !== photoId)),
    };
    let fileToDelete = "";

    if (added) {
      patch.added = current.added.filter((item) => item.id !== photoId);
      fileToDelete = added.storagePath || "";
    } else {
      patch.removed = [...(current?.removed || []), photoId];
      patch.replaced = Object.fromEntries(Object.entries(current?.replaced || {}).filter(([id]) => id !== photoId));
      fileToDelete = current?.replaced?.[photoId]?.storagePath || "";
    }

    await updateUniversOverride(slug, patch);
    if (fileToDelete) await deleteR2Object(fileToDelete).catch(() => {});

    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    const content = await getAdminContent();
    return createActionResult({
      ok: true,
      message: added ? "Photo supprimée." : "Photo retirée du site (l'original reste dans votre Drive).",
      data: content.universList,
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de supprimer cette photo." });
  }
}

// Remplace l'image d'une photo de l'univers (ajoutée ou importée du Drive) : même place, même texte alternatif.
// formData : slug, photoId, file.
export async function replaceUniversPhotoAction(formData) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  if (!isR2Configured()) {
    return createActionResult({ ok: false, message: "Le stockage R2 n'est pas encore configuré." });
  }

  const slug = toStringValue(formData.get("slug"));
  const photoId = toStringValue(formData.get("photoId"));
  const file = formData.get("file");
  if (!file || typeof file === "string") return createActionResult({ ok: false, message: "Aucun fichier reçu." });
  if (!file.type?.startsWith("image/")) {
    return createActionResult({ ok: false, message: "Seuls les fichiers image sont acceptés." });
  }
  if (file.size > MAX_UPLOAD_FILE_SIZE_BYTES) {
    return createActionResult({ ok: false, message: "Ce fichier dépasse la limite de 15 Mo." });
  }

  try {
    const overrides = await getUniversOverrides();
    const { current, added, imported } = findUniversPhoto(slug, photoId, overrides);
    if (!added && !imported) return createActionResult({ ok: false, message: "Photo introuvable." });

    const stored = await storeUniversImage(slug, file);
    let previousFile = "";

    if (added) {
      previousFile = added.storagePath || "";
      await updateUniversOverride(slug, {
        added: current.added.map((item) => (item.id === photoId ? { ...item, ...stored } : item)),
      });
    } else {
      previousFile = current?.replaced?.[photoId]?.storagePath || "";
      await updateUniversOverride(slug, { replaced: { ...(current?.replaced || {}), [photoId]: stored } });
    }
    if (previousFile) await deleteR2Object(previousFile).catch(() => {});

    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    const content = await getAdminContent();
    return createActionResult({ ok: true, message: "Photo remplacée.", data: content.universList });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de remplacer cette photo." });
  }
}

const CONTENT_LABELS = {
  testimonials: "Avis clients enregistrés.",
  stats: "Chiffres enregistrés.",
  references: "Références enregistrées.",
  seriesNotes: "Textes des séries enregistrés.",
  clients: "Logos clients enregistrés.",
};

// kind : "testimonials" | "stats" | "references" | "seriesNotes"
export async function updateSiteContentAction(kind, input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const content = await updateSiteContent(kind, input);
    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    return createActionResult({ ok: true, message: CONTENT_LABELS[kind] || "Contenu enregistré.", data: content });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer ce contenu." });
  }
}

// Envoie un e-mail de remerciement au client avec l'adresse Trustpilot en copie cachée (BCC côté serveur uniquement).
export async function sendReviewInvitationAction(input) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const result = await sendTrustpilotReviewInvitation(input);
    if (result.ok) {
      revalidateAdminViews();
    }
    return createActionResult({
      ok: result.ok,
      message: result.message,
      data: result.data || null,
    });
  } catch (error) {
    return createActionResult({
      ok: false,
      message: error.message || "Impossible d'envoyer l'invitation d'avis.",
    });
  }
}

// Textes (heure, titre, phrase, en français et en anglais) d'une étape de la journée de mariage.
// Journée de mariage : affiche ou masque une étape sur la page Mariage (photos et textes gardés).
export async function setWeddingHiddenAction(chapter, hidden) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const vitrine = await setVitrineWeddingHidden(toStringValue(chapter), Boolean(hidden));
    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    return createActionResult({
      ok: true,
      message: hidden ? "Étape masquée sur le site." : "Étape de nouveau affichée sur le site.",
      data: vitrine,
    });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible de changer l'affichage de cette étape." });
  }
}

export async function setWeddingTextsAction(chapter, texts) {
  const cookieStore = await getAuthorizedCookieStore();
  if (!cookieStore) return unauthorizedResult();

  try {
    const vitrine = await setVitrineWeddingTexts(toStringValue(chapter), texts);
    revalidateTag("site-settings");
    revalidatePath("/", "layout");
    revalidateAdminViews();
    return createActionResult({ ok: true, message: "Textes de l'étape enregistrés.", data: vitrine });
  } catch (error) {
    return createActionResult({ ok: false, message: error.message || "Impossible d'enregistrer ces textes." });
  }
}
