"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import {
  deleteAdminPhotoAction,
  deleteContactMessageAction,
  loginAdminAction,
  logoutAdminAction,
  reorderAdminPhotosAction,
  updateAboutCopyAction,
  updateAdminPhotoAction,
  updateCategoriesAction,
  updateContactStatusAction,
  updateHomeCopyAction,
  updateMaintenanceModeAction,
  uploadAdminPhotosAction,
  refreshAdminPhotosAction,
} from "../../app/admin/photos/actions";
import { compressImageFiles, formatFileSize } from "../../lib/imageCompression";
import AdminAboutEditor from "./AdminAboutEditor";
import AdminContentEditor from "./AdminContentEditor";
import AdminUniversEditor from "./AdminUniversEditor";
import AdminHelp from "./AdminHelp";
import AdminSitePages from "./AdminSitePages";
import AdminClientsEditor from "./AdminClientsEditor";
import AdminB2bDeck from "./AdminB2bDeck";
import AdminJournalEditor from "./AdminJournalEditor";
import AdminOffersEditor from "./AdminOffersEditor";
import AdminCategoryManager from "./AdminCategoryManager";
import AdminDashboard from "./AdminDashboard";
import AdminFeedback from "./AdminFeedback";
import AdminLoginForm from "./AdminLoginForm";
import AdminMessagesPanel from "./AdminMessagesPanel";
import AdminPhotosTable from "./AdminPhotosTable";
import AdminSiteTextEditor from "./AdminSiteTextEditor";
import AdminThemeGuide from "./AdminThemeGuide";
import AdminDriveImport from "./AdminDriveImport";
import AdminReviewInvitationForm from "./AdminReviewInvitationForm";
import AdminUploadForm from "./AdminUploadForm";
import {
  categories as staticCategories,
  initialUploadForm,
  maxBulkUploadCount,
  maxHeroPhotoCount,
  roleOptions,
} from "./constants";

const settingsSubTabs = [
  { id: "accueil", label: "Page d'accueil", description: "Titre, sous-titre et cartes de l'accueil" },
  { id: "a-propos", label: "Page À propos", description: "Biographie, histoire, valeurs et manifeste" },
  { id: "chiffres", label: "Chiffres", description: "Séries livrées, événements, marques" },
  { id: "series", label: "Textes des séries", description: "Phrase de contexte sous chaque série" },
  { id: "clients", label: "Logos clients", description: "Bande « Ils nous ont fait confiance » (Accueil, Entreprises & lieux, Événements)" },
  { id: "tarifs", label: "Tarifs & FAQ", description: "Formules, prix et questions fréquentes (Signature, Événements, Mariage, Entreprises)" },
  { id: "dossier-b2b", label: "Dossier B2B", description: "PDF envoyé par e-mail aux entreprises" },
  { id: "univers", label: "Textes des univers", description: "Titre, crédits et phrase de contexte de chaque univers" },
  { id: "themes", label: "Catégories & guide", description: "Ajouter une catégorie, pages du site" },
];

export default function AdminPhotosClient({
  initialAuthenticated = false,
  initialPhotos = [],
  initialMessages = [],
  initialCategories = [],
  initialHomeCopy = { heroTitle: "", heroSubtitle: "" },
  initialAboutCopy = {
    headline: "",
    subheadline: "",
    storyTitle: "",
    storyParagraphs: [],
    values: [],
    manifestoTitle: "",
    manifestoText: "",
    convictionTitle: "",
    convictionText: "",
  },
  initialMaintenanceMode = false,
  initialContent = { testimonials: [], stats: [], references: [], seriesList: [], universList: [] },
}) {
  const [authForm, setAuthForm] = useState({ username: "admin", password: "" });
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuthenticated);
  const [photos, setPhotos] = useState(initialPhotos);
  const [messages, setMessages] = useState(initialMessages);
  const [categories, setCategories] = useState(initialCategories?.length > 0 ? initialCategories : staticCategories);
  const [homeCopy, setHomeCopy] = useState(initialHomeCopy);
  const [aboutCopy, setAboutCopy] = useState(initialAboutCopy);
  const [maintenanceMode, setMaintenanceMode] = useState(initialMaintenanceMode);
  const [content, setContent] = useState(initialContent);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [uploadForm, setUploadForm] = useState(initialUploadForm);
  const [isUploading, setIsUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [busyId, setBusyId] = useState("");
  const [fileInputKey, setFileInputKey] = useState(0);
  const [activeTab, setActiveTab] = useState("photos");
  const [selectedUniverse, setSelectedUniverse] = useState("all");
  const [settingsSubTab, setSettingsSubTab] = useState("accueil");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 520);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const heroPhotoCount = useMemo(
    () => photos.filter((photo) => (photo.roles || []).includes("hero")).length,
    [photos]
  );

  const pendingMessagesCount = useMemo(
    () => messages.filter((m) => m.status === "new" || m.status === "soon").length,
    [messages]
  );

  const mainTabs = [
    { id: "overview", label: "Vue d'ensemble" },
    // « Pages du site » : tout ce qui concerne une page (photos, textes, tarifs), au même endroit.
    { id: "pages", label: "Pages du site" },
    { id: "photos", label: "Photothèque", badge: photos.length },
    { id: "upload", label: "Ajouter des photos" },
    {
      id: "messages",
      label: "Demandes de devis",
      badge: pendingMessagesCount || messages.length,
      // Rouge uniquement s'il y a des demandes à traiter : le chiffre de la photothèque reste neutre.
      urgent: pendingMessagesCount > 0,
      badgeLabel: pendingMessagesCount > 0 ? `${pendingMessagesCount} à traiter` : undefined,
    },
    { id: "reviews", label: "Témoignages & avis" },
    { id: "journal", label: "Journal" },
    { id: "settings", label: "Textes & réglages" },
  ];

  function openUniverseInPhototheque(universeId) {
    setSelectedUniverse(universeId);
    setActiveTab("photos");
  }

  function showHeroLimitMessage() {
    setStatusMessage("");
    setErrorMessage(
      `Le diaporama d'accueil est limité à ${maxHeroPhotoCount} photos. Retirez une image d'accueil avant d'en ajouter une autre.`
    );
  }

  function updateAuthField(field, value) {
    setAuthForm((current) => ({ ...current, [field]: value }));
  }

  function replacePhotoLocally(id, patch) {
    setPhotos((current) => current.map((photo) => (photo.id === id ? { ...photo, ...patch } : photo)));
  }

  async function handleLogin(event) {
    event.preventDefault();
    setErrorMessage("");
    setStatusMessage("");

    try {
      const result = await loginAdminAction(authForm);

      if (!result.ok) {
        setErrorMessage(result.message || "Échec de la connexion.");
        return;
      }

      setIsAuthenticated(true);
      setPhotos(result.data?.photos || result.data || []);
      setMessages(result.data?.messages || []);
      if (result.data?.categories?.length > 0) setCategories(result.data.categories);
      if (result.data?.homeCopy) setHomeCopy(result.data.homeCopy);
      if (result.data?.aboutCopy) setAboutCopy(result.data.aboutCopy);
      if (typeof result.data?.maintenanceMode === "boolean") setMaintenanceMode(result.data.maintenanceMode);
      if (result.data?.content) setContent(result.data.content);
      setStatusMessage(result.message || "Connexion à l'espace d'administration réussie.");
    } catch (error) {
      setIsAuthenticated(false);
      setErrorMessage(error?.message || "Impossible de charger l'espace d'administration.");
    }
  }

  async function handleLogout() {
    const result = await logoutAdminAction();
    setIsAuthenticated(false);
    setPhotos([]);
    setMessages([]);
    setErrorMessage("");
    setStatusMessage(result.message || "Déconnecté.");
  }

  function toggleUploadRole(role) {
    if (role === "hero" && !uploadForm.roles.includes("hero")) {
      const selectedFilesCount = Math.max(uploadForm.files.length, 1);
      if (heroPhotoCount + selectedFilesCount > maxHeroPhotoCount) {
        showHeroLimitMessage();
        return;
      }
    }

    setUploadForm((current) => {
      const hasRole = current.roles.includes(role);
      return {
        ...current,
        roles: hasRole ? current.roles.filter((item) => item !== role) : [...current.roles, role],
      };
    });
  }

  // Après un import Google Drive : recharge la liste des photos et ouvre l'onglet des photos.
  async function handleDriveImported(text) {
    const refreshed = await refreshAdminPhotosAction();
    if (refreshed.ok) setPhotos(refreshed.data || []);
    setSelectedUniverse(uploadForm.category || "all");
    setActiveTab("photos");
    setStatusMessage(text);
  }

  async function handleUpload(event) {
    event.preventDefault();
    if (!uploadForm.files.length) {
      setErrorMessage("Ajoutez au moins un fichier image avant de publier.");
      return;
    }

    if (uploadForm.roles.includes("hero") && heroPhotoCount + uploadForm.files.length > maxHeroPhotoCount) {
      showHeroLimitMessage();
      return;
    }

    if (uploadForm.files.length > maxBulkUploadCount) {
      setErrorMessage(`Vous pouvez envoyer au maximum ${maxBulkUploadCount} photos en même temps.`);
      return;
    }

    setIsUploading(true);
    setErrorMessage("");
    setStatusMessage("Préparation et allègement des images...");

    let uploadFiles = uploadForm.files;
    try {
      const compression = await compressImageFiles(uploadForm.files);
      uploadFiles = compression.files;

      if (compression.compressedCount > 0) {
        setStatusMessage(
          `${compression.compressedCount} image(s) allégée(s) : ${formatFileSize(compression.originalSize)} -> ${formatFileSize(
            compression.compressedSize
          )}. Envoi en cours...`
        );
      } else {
        setStatusMessage("Images déjà légères. Envoi en cours...");
      }
    } catch (error) {
      setIsUploading(false);
      setErrorMessage(error?.message || "Impossible d'alléger les images avant l'envoi.");
      return;
    }

    // Une photo par envoi : un envoi groupé dépasserait vite la limite de taille du serveur (4 Mo).
    let result = null;
    let sent = 0;
    for (const [index, file] of uploadFiles.entries()) {
      setStatusMessage(`Envoi de la photo ${index + 1} sur ${uploadFiles.length}...`);
      const formData = new FormData();
      formData.append("files", file);
      formData.append("title", uploadForm.title);
      formData.append("alt", uploadForm.alt);
      formData.append("category", uploadForm.category);
      formData.append("roles", JSON.stringify(uploadForm.roles));
      formData.append("isPublished", String(uploadForm.isPublished));
      formData.append("isPinned", String(uploadForm.isPinned));
      try {
        result = await uploadAdminPhotosAction(formData);
      } catch {
        result = { ok: false, message: `La photo « ${file.name} » est trop lourde ou la connexion a été coupée.` };
      }
      if (!result.ok) break;
      sent += 1;
    }

    if (!result?.ok) {
      setErrorMessage(
        `${sent ? `${sent} photo(s) envoyée(s), puis : ` : ""}${result?.message || "Échec de l'envoi."}`
      );
      if (sent && result?.data) setPhotos(result.data);
      setIsUploading(false);
      return;
    }

    const uploadedCategory = uploadForm.category;
    setUploadForm(initialUploadForm);
    setFileInputKey((current) => current + 1);
    setPhotos(result.data || []);
    setSelectedUniverse(uploadedCategory || "all");
    setActiveTab("photos");
    setStatusMessage(`${sent} photo(s) ajoutée(s).`);
    setIsUploading(false);
  }

  async function updatePhoto(id, patch) {
    const previousPhoto = photos.find((photo) => photo.id === id);
    if (!previousPhoto) return;

    setBusyId(id);
    setErrorMessage("");
    startTransition(() => {
      replacePhotoLocally(id, patch);
    });
    const result = await updateAdminPhotoAction({ id, ...patch });
    setBusyId("");

    if (!result.ok) {
      setPhotos((current) => current.map((photo) => (photo.id === id ? previousPhoto : photo)));
      setErrorMessage(result.message || "Impossible de mettre à jour la photo.");
      return;
    }

    setPhotos(result.data || []);
    setErrorMessage("");
    setStatusMessage(result.message || "Photo mise à jour.");
  }

  async function deletePhoto(id) {
    const confirmed = window.confirm("Supprimer cette photo ?");
    if (!confirmed) return;

    const previousPhotos = photos;
    setBusyId(id);
    setErrorMessage("");
    startTransition(() => {
      setPhotos((current) => current.filter((photo) => photo.id !== id));
    });
    const result = await deleteAdminPhotoAction(id);
    setBusyId("");

    if (!result.ok) {
      setPhotos(previousPhotos);
      setErrorMessage(result.message || "Impossible de supprimer la photo.");
      return;
    }

    setPhotos(result.data || []);
    setErrorMessage("");
    setStatusMessage(result.message || "Photo supprimée.");
  }

  async function reorderPhotos(items) {
    const previousPhotos = photos;
    const order = new Map(items.map((item) => [item.id, item.sortOrder]));
    setPhotos((current) =>
      [...current]
        .map((photo) => ({ ...photo, sortOrder: order.get(photo.id) || photo.sortOrder }))
        .sort((left, right) => (left.sortOrder || 0) - (right.sortOrder || 0))
    );

    const result = await reorderAdminPhotosAction(items);
    if (!result.ok) {
      setPhotos(previousPhotos);
      setErrorMessage(result.message || "Impossible d'enregistrer l'ordre.");
      return;
    }

    setPhotos(result.data || []);
    setStatusMessage(result.message || "Ordre enregistré.");
  }

  async function updateMessageStatus(id, status) {
    const previousMessages = messages;
    setMessages((current) => current.map((message) => (message.id === id ? { ...message, status } : message)));

    const result = await updateContactStatusAction(id, status);
    if (!result.ok) {
      setMessages(previousMessages);
      setErrorMessage(result.message || "Impossible de mettre à jour le message.");
      return;
    }

    setMessages(result.data || []);
    setStatusMessage(result.message || "Statut du message mis à jour.");
  }

  async function deleteMessage(id) {
    const previousMessages = messages;
    setMessages((current) => current.filter((message) => message.id !== id));

    const result = await deleteContactMessageAction(id);
    if (!result.ok) {
      setMessages(previousMessages);
      setErrorMessage(result.message || "Impossible de supprimer le message.");
      return;
    }

    setMessages(result.data || []);
    setStatusMessage(result.message || "Message supprimé.");
  }

  async function handleSaveHomeCopy(event) {
    event.preventDefault();
    setIsSavingSettings(true);
    setErrorMessage("");
    setStatusMessage("");

    const result = await updateHomeCopyAction(homeCopy);
    setIsSavingSettings(false);

    if (!result.ok) {
      setErrorMessage(result.message || "Impossible d'enregistrer les textes de l'accueil.");
      return;
    }

    setHomeCopy(result.data || homeCopy);
    setStatusMessage(result.message || "Textes de l'accueil enregistrés.");
  }

  async function handleSaveAboutCopy(nextAboutCopy) {
    setIsSavingSettings(true);
    setErrorMessage("");
    setStatusMessage("");

    const result = await updateAboutCopyAction(nextAboutCopy);
    setIsSavingSettings(false);

    if (!result.ok) {
      setErrorMessage(result.message || "Impossible d'enregistrer la page À propos.");
      return;
    }

    setAboutCopy(result.data || nextAboutCopy);
    setStatusMessage(result.message || "Textes de la page À propos enregistrés.");
  }

  async function handleSaveCategories(nextCategories) {
    setIsSavingSettings(true);
    setErrorMessage("");
    setStatusMessage("");

    const result = await updateCategoriesAction(nextCategories);
    setIsSavingSettings(false);

    if (!result.ok) {
      setErrorMessage(result.message || "Impossible d'enregistrer les thèmes.");
      return;
    }

    setCategories(result.data || nextCategories);
    setStatusMessage(result.message || "Thèmes enregistrés.");
  }

  async function handleToggleMaintenance() {
    const nextValue = !maintenanceMode;
    setIsSavingSettings(true);
    setErrorMessage("");
    setStatusMessage("");

    const result = await updateMaintenanceModeAction(nextValue);
    setIsSavingSettings(false);

    if (!result.ok) {
      setErrorMessage(result.message || "Impossible de modifier le mode maintenance.");
      return;
    }

    setMaintenanceMode(Boolean(result.data));
    setStatusMessage(result.message || `Mode maintenance ${nextValue ? "activé" : "désactivé"}.`);
  }

  if (!isAuthenticated) {
    return (
      <AdminLoginForm authForm={authForm} errorMessage={errorMessage} onSubmit={handleLogin} onChange={updateAuthField} />
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pb-20 pt-8 md:px-8 md:pt-12">
      {/* EN-TÊTE ÉDITORIAL DE L'ADMIN */}
      <header className="flex flex-wrap items-end justify-between gap-4 rounded-card border border-line/15 bg-white/80 p-5 shadow-[0_18px_60px_rgba(12,10,8,0.04)] backdrop-blur-sm md:p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-ink/45">Espace photographe</p>
          <h1 className="mt-2 font-serif text-3xl leading-none tracking-[-0.03em] md:text-4xl">
            Administration JerryPicsArt
          </h1>
          <p className="mt-2 text-sm text-ink/60">
            Gérez vos {photos.length} photos classées par univers et par série, vos demandes de devis et vos textes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isSavingSettings}
            onClick={handleToggleMaintenance}
            className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition ${
              maintenanceMode
                ? "border-amber-400 bg-amber-100 text-amber-900"
                : "border-line/20 bg-paper text-ink/70 hover:border-ink"
            }`}
          >
            {maintenanceMode ? "Maintenance : active" : "Maintenance : inactive"}
          </button>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line/20 bg-paper px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:border-ink hover:bg-white"
          >
            Voir le site
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-line/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ink/70 transition hover:border-ink hover:text-ink"
          >
            Déconnexion
          </button>
        </div>
      </header>

      {/* NAVIGATION PRINCIPALE : ruban horizontal glissant sur téléphone, grille sur tablette et ordinateur */}
      <nav
        aria-label="Sections de l'administration"
        className="no-scrollbar sticky top-2 z-30 flex snap-x scroll-px-2 items-center gap-1.5 overflow-x-auto rounded-2xl border border-line/15 bg-white/90 p-1.5 shadow-[0_8px_30px_rgba(12,10,8,0.06)] backdrop-blur-md sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-8"
      >
        {mainTabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={(event) => {
                setActiveTab(tab.id);
                event.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }}
              aria-current={active ? "page" : undefined}
              className={`inline-flex shrink-0 snap-start items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-[11px] font-bold uppercase leading-none tracking-[0.11em] transition sm:shrink sm:gap-2 sm:px-3 sm:leading-tight sm:tracking-[0.14em] ${
                // Sur téléphone, la pastille qui porte le chiffre rouge passe en premier : l'urgence se voit sans glisser.
                tab.urgent ? "order-first sm:order-none" : ""
              } ${active ? "bg-ink text-paper shadow-sm" : "text-ink/65 hover:bg-paper hover:text-ink"}`}
            >
              {tab.label}
              {typeof tab.badge === "number" ? (
                <span
                  title={tab.badgeLabel}
                  aria-label={tab.badgeLabel}
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    tab.urgent
                      ? "bg-red-600 text-white shadow-[0_0_0_2px_rgba(220,38,38,0.18)]"
                      : active
                        ? "bg-white/20 text-paper"
                        : "bg-ink/8 text-ink/70"
                  }`}
                >
                  {tab.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <AdminFeedback errorMessage={errorMessage} statusMessage={statusMessage} />

      {/* Aide de la section ouverte (Textes & réglages : sous la barre des sous-onglets). */}
      {activeTab !== "settings" ? (
        <AdminHelp
          id={
            activeTab === "photos" && ["vitrine", "hero", "univers", "drafts"].includes(selectedUniverse)
              ? `photos:${selectedUniverse}`
              : activeTab
          }
        />
      ) : null}

      {/* VUE D'ENSEMBLE : compteurs, accès rapides et répartition */}
      {activeTab === "overview" ? (
        <AdminDashboard
          photos={photos}
          messages={messages}
          categories={categories}
          onSelectTab={setActiveTab}
          onOpenUniverse={openUniverseInPhototheque}
          showDetails
        />
      ) : null}

      {/* ONGLET 2 : PHOTOTHÈQUE HIÉRARCHISÉE (UNIVERS -> SÉRIES -> VUES) */}
      {activeTab === "photos" ? (
        <AdminPhotosTable
          busyId={busyId}
          categories={categories}
          deletePhoto={deletePhoto}
          photos={photos}
          heroPhotoCount={heroPhotoCount}
          maxHeroPhotoCount={maxHeroPhotoCount}
          onHeroLimit={showHeroLimitMessage}
          onReorder={reorderPhotos}
          roleOptions={roleOptions}
          updatePhoto={updatePhoto}
          selectedUniverse={selectedUniverse}
          setSelectedUniverse={setSelectedUniverse}
          universList={content.universList}
          vitrine={content.vitrine}
          pageDefaults={content.pageDefaults}
          layout={content.layout}
          onLayoutSaved={(data) =>
            setContent((current) => ({ ...current, layout: data.layout, universList: data.universList }))
          }
          onVitrineChange={(vitrine) => setContent((current) => ({ ...current, vitrine }))}
          onUniversListChange={(universList) => setContent((current) => ({ ...current, universList }))}
          onStatus={setStatusMessage}
          onError={setErrorMessage}
        />
      ) : null}

      {/* ONGLET 3 : AJOUTER DES PHOTOS */}
      {activeTab === "upload" ? (
        <div className="space-y-6">
        <AdminUploadForm
          categories={categories}
          fileInputKey={fileInputKey}
          heroPhotoCount={heroPhotoCount}
          isUploading={isUploading}
          maxBulkUploadCount={maxBulkUploadCount}
          maxHeroPhotoCount={maxHeroPhotoCount}
          onSubmit={handleUpload}
          toggleUploadRole={toggleUploadRole}
          roleOptions={roleOptions}
          setUploadForm={setUploadForm}
          uploadForm={uploadForm}
        />
        <AdminDriveImport
          uploadForm={uploadForm}
          heroPhotoCount={heroPhotoCount}
          maxHeroPhotoCount={maxHeroPhotoCount}
          onImported={handleDriveImported}
        />
        </div>
      ) : null}

      {/* ONGLET 4 : DEMANDES DE DEVIS */}
      {activeTab === "messages" ? (
        <AdminMessagesPanel
          messages={messages}
          onUpdateStatus={updateMessageStatus}
          onDeleteMessage={deleteMessage}
        />
      ) : null}

      {/* ONGLET 5 : AVIS CLIENTS (INVITATIONS TRUSTPILOT & TÉMOIGNAGES) */}
      {activeTab === "reviews" ? (
        <div className="space-y-6">
          <AdminContentEditor
            kind="testimonials"
            initialItems={content.testimonials}
            onStatus={setStatusMessage}
            onError={setErrorMessage}
          />
          <AdminReviewInvitationForm onStatus={setStatusMessage} onError={setErrorMessage} />
        </div>
      ) : null}

      {/* PAGES DU SITE : tout ce qui concerne une page, rangé au même endroit. */}
      {activeTab === "pages" ? (
        <AdminSitePages
          photos={photos}
          content={content}
          setContent={setContent}
          homeCopy={homeCopy}
          setHomeCopy={setHomeCopy}
          onSaveHomeCopy={handleSaveHomeCopy}
          aboutCopy={aboutCopy}
          onSaveAboutCopy={handleSaveAboutCopy}
          isSaving={isSavingSettings}
          onOpenHero={() => {
            setSelectedUniverse("hero");
            setActiveTab("photos");
          }}
          onOpenTab={setActiveTab}
          onStatus={setStatusMessage}
          onError={setErrorMessage}
        />
      ) : null}

      {/* ONGLET JOURNAL : ARTICLES ET ÉTUDES DE CAS */}
      {activeTab === "journal" ? <AdminJournalEditor onStatus={setStatusMessage} onError={setErrorMessage} /> : null}

      {/* ONGLET 6 : TEXTES & RÉGLAGES (AVEC SOUS-ONGLETS) */}
      {activeTab === "settings" ? (
        <div className="space-y-6">
          <div className="space-y-3 rounded-2xl border border-line/15 bg-white/75 p-4">
            <div className="flex flex-wrap gap-2">
              {settingsSubTabs.map((sub) => {
                const active = settingsSubTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSettingsSubTab(sub.id)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                      active
                        ? "border-ink bg-ink text-paper"
                        : "border-line/20 bg-paper/60 text-ink/70 hover:border-ink/40 hover:bg-white hover:text-ink"
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>
          <AdminHelp id={settingsSubTab} />

          {settingsSubTab === "accueil" ? (
            <AdminSiteTextEditor
              homeCopy={homeCopy}
              setHomeCopy={setHomeCopy}
              onSave={handleSaveHomeCopy}
              isSaving={isSavingSettings}
            />
          ) : null}

          {settingsSubTab === "a-propos" ? (
            <AdminAboutEditor
              aboutCopy={aboutCopy}
              onSave={handleSaveAboutCopy}
              isSaving={isSavingSettings}
            />
          ) : null}

          {settingsSubTab === "chiffres" ? (
            <AdminContentEditor
              kind="stats"
              initialItems={content.stats}
              onStatus={setStatusMessage}
              onError={setErrorMessage}
            />
          ) : null}

          {settingsSubTab === "series" ? (
            <AdminContentEditor
              kind="seriesNotes"
              initialItems={content.seriesList}
              onStatus={setStatusMessage}
              onError={setErrorMessage}
            />
          ) : null}

          {settingsSubTab === "tarifs" ? <AdminOffersEditor onStatus={setStatusMessage} onError={setErrorMessage} /> : null}

          {settingsSubTab === "dossier-b2b" ? <AdminB2bDeck onStatus={setStatusMessage} onError={setErrorMessage} /> : null}

          {settingsSubTab === "clients" ? (
            <AdminClientsEditor
              initialItems={content.clients || []}
              onStatus={setStatusMessage}
              onError={setErrorMessage}
            />
          ) : null}

          {settingsSubTab === "univers" ? (
            <AdminUniversEditor
              mode="texts"
              initialUniversList={content.universList}
              onListChange={(universList) => setContent((current) => ({ ...current, universList }))}
              onStatus={setStatusMessage}
              onError={setErrorMessage}
            />
          ) : null}

          {settingsSubTab === "themes" ? (
            <div className="space-y-6">
              <AdminCategoryManager
                categories={categories}
                onSave={handleSaveCategories}
                isSaving={isSavingSettings}
              />
              <AdminThemeGuide categories={categories} />
            </div>
          ) : null}
        </div>
      ) : null}

      <button
        type="button"
        aria-label="Remonter en haut de la page d'administration"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-line/15 bg-paper/90 text-ink shadow-[0_18px_52px_rgba(12,10,8,0.18)] backdrop-blur-xl transition duration-300 hover:bg-ink hover:text-paper md:bottom-8 md:right-8 ${
          showScrollTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
