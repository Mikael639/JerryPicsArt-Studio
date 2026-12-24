"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { siteConfig } from "../lib/siteConfig";
import { NAV_LABELS, UI_COPY } from "../lib/i18n";
import { useLanguage } from "./LanguageProvider";

const MAIN_LINKS = ["/signature", "/evenements", "/mariage", "/entreprises"];

// Version typographique épurée pour la barre du haut (tablette/desktop) : aucun contour de bouton supplémentaire.
function HeaderLanguageSwitch({ lang, setLang, copy }) {
  return (
    <div
      role="group"
      aria-label={copy.langLabel}
      className=" mr-1 hidden items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] sm:inline-flex"
    >
      <button
        type="button"
        onClick={() => setLang("fr")}
        aria-pressed={lang === "fr"}
        className={`py-1 transition-colors ${
          lang === "fr" ? "text-ink underline decoration-ink/60 underline-offset-4" : "text-ink/40 hover:text-ink"
        }`}
      >
        FR
      </button>
      <span aria-hidden="true" className="text-ink/25">
        /
      </span>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`py-1 transition-colors ${
          lang === "en" ? "text-ink underline decoration-ink/60 underline-offset-4" : "text-ink/40 hover:text-ink"
        }`}
      >
        EN
      </button>
    </div>
  );
}

export default function Navbar({ previews = {} }) {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const copy = UI_COPY[lang]?.nav || UI_COPY.fr.nav;
  const navLabels = NAV_LABELS[lang] || NAV_LABELS.fr;

  const [isOpen, setIsOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const [hovered, setHovered] = useState(null);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const localizedNav = siteConfig.navigation.map((link) => ({
    ...link,
    label: navLabels[link.href] || link.label,
  }));
  const mainLinks = localizedNav.filter((link) => MAIN_LINKS.includes(link.href));
  const houseLinks = localizedNav.filter((link) => !MAIN_LINKS.includes(link.href));
  const preview = previews[hovered] || previews[MAIN_LINKS.find((href) => previews[href])] || null;
  const [isScrolled, setIsScrolled] = useState(false);
  // Accueil sur ordinateur : souris immobile, l'en-tête s'efface pour laisser voir la photo du diaporama.
  const [isIdle, setIsIdle] = useState(false);
  const [hasFaded, setHasFaded] = useState(false);
  const headerRef = useRef(null);
  const fadeHeader = isIdle && pathname === "/" && !isOpen;
  // Ordinateur, toutes les pages : l'en-tête remonte hors de l'écran quand on descend et revient dès qu'on remonte.
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const slideHeader = isScrollingDown && !isOpen;
  // Le bouton « Demander un devis » doit rester visible : l'en-tête ne s'estompe plus.
  const shouldDimOnHome = false;

  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    let lastY = window.scrollY;
    function handleScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 80);
      if (!desktop.matches || y < 200) setIsScrollingDown(false);
      // Petits mouvements ignorés : l'en-tête ne clignote pas.
      else if (Math.abs(y - lastY) < 8) return;
      else setIsScrollingDown(y > lastY);
      lastY = y;
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/" || !window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return undefined;
    let timer = 0;
    const wake = () => {
      setIsIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const header = headerRef.current;
        // Seulement devant le diaporama, et jamais si la souris ou le clavier est sur l'en-tête.
        if (window.scrollY > window.innerHeight / 2 || header?.matches(":hover, :focus-within")) return;
        setIsIdle(true);
        setHasFaded(true);
      }, 3000);
    };
    const events = ["mousemove", "mousedown", "keydown", "scroll", "focusin"];
    events.forEach((name) => window.addEventListener(name, wake, { passive: true }));
    wake();
    return () => {
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, wake));
    };
  }, [pathname]);

  // Le sommaire des séries remonte tout en haut quand l'en-tête est parti (voir globals.css).
  useEffect(() => {
    document.documentElement.toggleAttribute("data-header-hidden", slideHeader);
  }, [slideHeader]);

  return (
    <>
      <motion.header
        ref={headerRef}
        data-menu-open={isOpen}
        initial={{ y: -100, opacity: 0 }}
        animate={shouldDimOnHome ? { y: -18, opacity: 0.08 } : { y: slideHeader ? "-100%" : 0, opacity: fadeHeader ? 0 : 1 }}
        // Navigation au clavier : l'en-tête revient dès qu'un de ses éléments est atteint.
        onFocusCapture={() => setIsScrollingDown(false)}
        transition={{
          duration: shouldDimOnHome ? 0.7 : 0.45,
          ease: [0.16, 1, 0.3, 1],
          delay: pathname === "/" && !shouldDimOnHome && !hasFaded && !isScrolled ? 2.2 : 0.04,
        }}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-500 ${fadeHeader ? "pointer-events-none" : ""} ${
          shouldDimOnHome
            ? "pointer-events-none border-transparent bg-paper/0 shadow-none"
            : isScrolled
            ? "border-line/15 bg-paper/90 shadow-[0_10px_40px_rgba(12,10,8,0.07)]"
            : "border-line/20 bg-paper/70 shadow-none"
        }`}
      >
        <motion.div
          aria-hidden="true"
          style={{ scaleX: readingProgress }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent/70"
        />

        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[padding] duration-500 md:px-8 ${
            isScrolled ? "py-3 md:py-2" : "py-3"
          }`}
        >
          <Link href="/" onClick={() => setIsOpen(false)} className="font-serif text-xl tracking-wide text-ink">
            JerryPicsArt
          </Link>

          <div className="hidden items-center gap-8 xl:flex">
            {mainLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-2 text-[12px] font-bold uppercase tracking-[0.2em] transition-colors ${
                    isActive ? "text-ink" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-ink transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="ml-auto flex items-center gap-2.5 xl:ml-0">
            <HeaderLanguageSwitch lang={lang} setLang={setLang} copy={copy} />

            <Link
              href={pathname === "/mariage" ? "/contact?type=mariage" : "/contact"}
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center rounded-full bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-paper shadow-sm transition-colors hover:bg-accent sm:px-5 sm:py-2.5 sm:text-[12px]"
            >
              <span className="sm:hidden">{pathname === "/mariage" ? copy.dateShort : copy.ctaShort}</span>
              <span className="hidden sm:inline">{pathname === "/mariage" ? copy.dateLong : copy.ctaLong}</span>
            </Link>

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation desktop-navigation"
              aria-label={isOpen ? copy.closeMenu : copy.openMenu}
              onClick={() => setIsOpen((current) => !current)}
              className="group inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-accent/40 bg-white/80 px-[9px] text-accent shadow-sm transition-all duration-500 hover:bg-accent/10 active:scale-95 xl:hover:pr-4"
            >
              {/* Diaphragme d'objectif : il tourne et se referme en croix à l'ouverture du menu. */}
              <span aria-hidden="true" className="relative block h-6 w-6 shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  className={`absolute inset-0 h-full w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[30deg] ${
                    isOpen ? "rotate-[120deg] scale-50 opacity-0" : "opacity-100"
                  }`}
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12.00 3.00L14.94 13.70M19.79 7.50L12.00 15.40M19.79 16.50L9.06 13.70M12.00 21.00L9.06 10.30M4.21 16.50L12.00 8.60M4.21 7.50L14.94 10.30" />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  className={`absolute inset-0 h-full w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "rotate-0 opacity-100" : "-rotate-90 scale-50 opacity-0"
                  }`}
                >
                  <path d="M6 6L18 18M18 6L6 18" />
                </svg>
              </span>
              <span
                className={`ml-1.5 whitespace-nowrap text-xs font-semibold xl:ml-0 xl:max-w-0 xl:overflow-hidden xl:text-[11px] xl:font-bold xl:uppercase xl:tracking-[0.18em] xl:opacity-0 xl:transition-all xl:duration-500 xl:group-hover:ml-2.5 xl:group-hover:max-w-[4.5rem] xl:group-hover:opacity-100 xl:group-focus-visible:ml-2.5 xl:group-focus-visible:max-w-[4.5rem] xl:group-focus-visible:opacity-100 ${
                  isOpen ? "xl:ml-2.5 xl:max-w-[4.5rem] xl:opacity-100" : ""
                }`}
              >
                {isOpen ? copy.closeLabel : copy.menuLabel}
              </span>
            </button>
          </div>
        </nav>

      </motion.header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="mobile-menu"
            id="mobile-navigation"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper pt-[calc(73px+env(safe-area-inset-top))] xl:hidden"
          >
            <nav aria-label={copy.menuLabel} className="mx-auto max-w-xl px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 md:px-8">
              <ul className="divide-y divide-line/15 border-b border-line/15">
                {mainLinks.map((link) => {
                  const photo = previews[link.href];
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={pathname === link.href ? "page" : undefined}
                        onClick={() => setIsOpen(false)}
                        className="flex min-h-[clamp(4.5rem,12svh,6rem)] items-center justify-between gap-3 py-2 font-serif text-[clamp(1.75rem,8vw,2.25rem)] leading-tight tracking-[-0.03em] text-ink aria-[current=page]:text-accent"
                      >
                        <span>{link.label}</span>
                        {photo ? (
                          <span className="relative h-[clamp(3.5rem,9svh,4.25rem)] w-[clamp(3.75rem,20vw,4.75rem)] shrink-0 overflow-hidden rounded-sm">
                            <Image src={photo.src} alt="" fill sizes="76px" className="object-cover" style={{ objectPosition: photo.objectPosition }} />
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex flex-wrap gap-x-6 text-sm font-semibold">
                {houseLinks.filter((link) => link.href !== "/contact").map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-11 items-center text-ink aria-[current=page]:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-x-4 border-t border-line/15 pt-2 text-xs">
                <div role="group" aria-label={copy.langLabel} className="flex items-center">
                  {["fr", "en"].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setLang(code);
                        setIsOpen(false);
                      }}
                      aria-pressed={lang === code}
                      className="min-h-11 min-w-11 uppercase tracking-wider text-ink/65 aria-pressed:font-bold aria-pressed:text-ink aria-pressed:underline aria-pressed:underline-offset-4"
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  {siteConfig.socialLinks.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-ink/70">
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="desktop-menu"
            id="desktop-navigation"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 hidden bg-paper pt-[73px] xl:block"
          >
            <div className="mx-auto grid h-full max-w-7xl grid-cols-[minmax(0,1fr)_minmax(0,26rem)] items-center gap-20 px-8 pb-12">
              <div className="space-y-10" onMouseLeave={() => setHovered(null)}>
                <div>
                  <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.32em] text-ink/40">{copy.servicesEyebrow}</p>
                  <ul className="space-y-1">
                    {mainLinks.map((link, index) => (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 + index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={link.href}
                          onMouseEnter={() => setHovered(link.href)}
                          onFocus={() => setHovered(link.href)}
                          className={`group flex items-baseline gap-5 py-1 font-serif text-6xl leading-[1.05] tracking-[-0.03em] transition-colors duration-500 ${
                            pathname === link.href ? "text-accent" : hovered && hovered !== link.href ? "text-ink/30" : "text-ink"
                          }`}
                        >
                          <span className="w-8 -translate-y-[0.9em] font-sans text-[11px] font-bold tracking-[0.2em] text-ink/40">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="transition-transform duration-500 group-hover:translate-x-3">{link.label}</span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                  className="flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-line/15 pt-6"
                >
                  {houseLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-[12px] font-bold uppercase tracking-[0.22em] transition-colors hover:text-ink ${
                        pathname === link.href ? "text-ink" : "text-ink/55"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {siteConfig.socialLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] font-bold uppercase tracking-[0.22em] text-ink/55 transition-colors hover:text-ink"
                    >
                      {link.name}
                    </a>
                  ))}
                </motion.div>
              </div>

              {preview ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card bg-neutral-900 shadow-[0_24px_80px_rgba(12,10,8,0.14)]">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={preview.src}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Image
                        src={preview.src}
                        alt={preview.alt}
                        fill
                        sizes="416px"
                        className="object-cover"
                        style={{ objectPosition: preview.objectPosition }}
                        quality={80}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
