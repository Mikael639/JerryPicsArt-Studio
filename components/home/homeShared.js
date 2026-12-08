import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteAsset } from "../../lib/publicAssets";
import { logoHeightFromSize, logoStyleOnDark } from "../../lib/logoStyle";
import { stats as defaultStats } from "../../data/stats";
import CountUp from "../ui/CountUp";
import { HOME_PAGE_COPY, translateStat } from "../../lib/i18n";
import { useLanguage } from "../LanguageProvider";

export function getRevealProps(reduceMotion, delay = 0, amount = 0.24) {
  if (reduceMotion) {
    return {
      initial: false,
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0 },
      viewport: { once: true, amount },
    };
  }

  return {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: {
      duration: 0.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  };
}

export function MotionBlock({ children, className = "", delay = 0, amount = 0.24, reduceMotion }) {
  return (
    <motion.div className={className} {...getRevealProps(reduceMotion, delay, amount)}>
      {children}
    </motion.div>
  );
}

export const wordRevealVariant = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

export function StatsSection({ items = defaultStats, copy: copyOverride }) {
  const { lang } = useLanguage();
  const copy = copyOverride || HOME_PAGE_COPY[lang] || HOME_PAGE_COPY.fr;
  const visibleItems = items.filter((item) => item.valeur > 0 && item.accueil).slice(0, 3).map((item) => translateStat(item, lang));
  if (!visibleItems.length) return null;

  return (
    <section aria-labelledby="chiffres-titre" data-cursor-surface="dark" className="bg-[#0c0a08] text-paper">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {copy.statsEyebrow ? <p className="mb-3 text-xs font-semibold tracking-widest">{copy.statsEyebrow}</p> : null}
        <h2 id="chiffres-titre" className="font-serif text-4xl leading-tight tracking-[-0.035em] md:text-6xl">{copy.statsTitle}</h2>
        <ul className="mt-7 grid md:auto-cols-fr md:grid-flow-col md:gap-10">
          {visibleItems.map((item, index) => {
            const wordSuffix = /^\s*\p{L}/u.test(item.suffixe);
            return (
              <li key={index} className="grid min-h-26 grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] items-center gap-3 border-t border-[#605247] py-4 md:flex md:flex-col md:items-start md:justify-end md:gap-5 md:py-7">
                <span className="min-w-0 break-words font-serif text-[clamp(2.75rem,14vw,4rem)] leading-[0.92] tracking-[-0.045em] text-[#e1b494] md:text-7xl">
                  {item.prefixe ? <span className="mb-1 block font-sans text-[10px] font-semibold uppercase leading-tight tracking-[0.12em]">{item.prefixe}</span> : null}
                  <CountUp value={item.valeur} suffix={wordSuffix ? "" : item.suffixe} animated={item.valeur < 1900} delay={index * 0.12} />
                </span>
                <span className="text-[15px] leading-snug text-balance md:text-lg">{wordSuffix ? `${item.suffixe.trim()} ` : ""}{item.accueil}</span>
              </li>
            );
          })}
        </ul>
        <Link href="/a-propos#parcours" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline decoration-[#b68b6f] underline-offset-[6px] hover:decoration-current">
          {copy.statsLink}
        </Link>
      </div>
    </section>
  );
}

// Hauteur des logos livrés avec le site, réglée à la main pour équilibrer leur poids visuel.
// Un logo ajouté dans l'administration reçoit une hauteur calculée d'après ses proportions (lib/logoStyle.js).
const PARTNER_SIZE = {
  "Kering Eyewear": "h-14 md:h-16",
  "Espace Grand Paris": "h-14 md:h-16",
  "Taptap Send": "h-20 md:h-24",
  "Sofitel Le Scribe": "h-16 md:h-20",
  "Galeries Lafayette": "h-16 md:h-20",
  Printemps: "h-10 md:h-11",
  Decathlon: "h-10 md:h-12",
  UNESCO: "h-12 md:h-14",
  "Les Flammes": "h-16 md:h-20",
  Valeo: "h-14 md:h-16",
  Valéo: "h-14 md:h-16",
  "Rolling Stone Africa": "h-12 md:h-14",
  NWE: "h-20 md:h-24",
};

// Liste de secours (logos blancs sur Cloudflare R2), utilisée seulement si l'administration ne renvoie rien.
// La liste affichée vient de l'administration (Textes & réglages > Logos clients).
export const partners = [
  { name: "Kering Eyewear", logo: siteAsset("partners/kering-eyewear.png"), size: "h-14 md:h-16", width: 689, height: 299 },
  { name: "Espace Grand Paris", logo: siteAsset("partners/espace-grand-paris.png"), size: "h-14 md:h-16", width: 247, height: 172 },
  { name: "Taptap Send", logo: siteAsset("partners/taptap-send.png"), size: "h-20 md:h-24", width: 191, height: 169 },
  { name: "Sofitel Le Scribe", logo: siteAsset("partners/le-scribe.png"), size: "h-16 md:h-20", width: 332, height: 124 },
  { name: "Galeries Lafayette", logo: siteAsset("partners/galeries-lafayette.png"), size: "h-16 md:h-20", width: 900, height: 472 },
  { name: "Printemps", logo: siteAsset("partners/printemps.png"), size: "h-10 md:h-11", width: 342, height: 49 },
  { name: "Decathlon", logo: siteAsset("partners/decathlon.png"), size: "h-10 md:h-12", width: 1011, height: 152 },
  { name: "UNESCO", logo: siteAsset("partners/unesco.png"), size: "h-12 md:h-14", width: 900, height: 191 },
  { name: "Les Flammes", logo: siteAsset("partners/les-flammes.png"), size: "h-16 md:h-20", width: 486, height: 220 },
  { name: "Valeo", logo: siteAsset("partners/valeo.png"), size: "h-14 md:h-16", width: 950, height: 412 },
  { name: "Rolling Stone Africa", logo: siteAsset("partners/rolling-stone-africa.png"), size: "h-12 md:h-14", width: 900, height: 179 },
  { name: "NWE", logo: siteAsset("partners/nwe.png"), size: "h-20 md:h-24", width: 524, height: 545 },
];

// Au survol, le défilement ralentit sans jamais s'arrêter ; hors survol il reprend son allure.
export function useMarqueeSlowdown(trackRef, containerRef, slowRate = 0.3) {
  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return undefined;

    let rate = 1;
    let target = 1;
    let frame = 0;
    let last = 0;

    // Lissage dépendant du temps : même ressenti quelle que soit la fréquence d'affichage.
    const tick = (now) => {
      const delta = last ? Math.min(now - last, 100) : 16;
      last = now;
      rate += (target - rate) * (1 - Math.exp(-delta / 220));
      if (Math.abs(target - rate) < 0.005) rate = target;
      track.getAnimations().forEach((animation) => {
        animation.playbackRate = rate;
      });
      if (rate !== target) {
        frame = window.requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    const setTarget = (value) => {
      target = value;
      window.cancelAnimationFrame(frame);
      last = 0;
      frame = window.requestAnimationFrame(tick);
    };

    // Seulement à la souris : sur écran tactile, un appui compte comme un survol qui ne se relâche jamais,
    // et le défilement resterait ralenti.
    const slow = (event) => {
      if (event.pointerType === "mouse") setTarget(slowRate);
    };
    const fast = () => setTarget(1);

    container.addEventListener("pointerenter", slow);
    container.addEventListener("pointerleave", fast);
    container.addEventListener("pointercancel", fast);
    return () => {
      window.cancelAnimationFrame(frame);
      container.removeEventListener("pointerenter", slow);
      container.removeEventListener("pointerleave", fast);
      container.removeEventListener("pointercancel", fast);
    };
  }, [trackRef, containerRef, slowRate]);
}

export function PartnersSection({ reduceMotion, items: source, copy: copyOverride }) {
  const { lang } = useLanguage();
  const copy = copyOverride || HOME_PAGE_COPY[lang] || HOME_PAGE_COPY.fr;
  // Seuls les logos avec une image s'affichent ici (une marque sans logo reste en texte sur les autres pages).
  const fromAdmin = (source || []).filter((client) => client.logo && client.width && client.height);
  const items = fromAdmin.length ? fromAdmin : partners.map((partner) => ({ ...partner, light: true }));
  const loop = [...items, ...items];
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  useMarqueeSlowdown(trackRef, containerRef);

  return (
    <section data-cursor-surface="dark" className="color-transition-section mx-auto max-w-7xl px-4 md:px-8" aria-labelledby="partenaires-titre">
      <MotionBlock reduceMotion={reduceMotion} className="space-y-10">
        <div className="max-w-2xl space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-paper/55">{copy.partnersEyebrow}</p>
          <h2 id="partenaires-titre" className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] text-paper md:text-6xl">
            {copy.partnersTitle}
          </h2>
        </div>

        <div ref={containerRef} className="partners-mask relative overflow-hidden rounded-panel border border-white/10 bg-white/[0.03] py-12 backdrop-blur-sm">
          <ul ref={trackRef} className={`flex w-max items-center gap-16 px-8 md:gap-24 ${reduceMotion ? "" : "partners-track"}`}>
            {loop.map((partner, index) => (
              <li
                key={`${partner.name}-${index}`}
                aria-hidden={index >= items.length ? "true" : undefined}
                className="flex h-24 shrink-0 items-center opacity-65 transition duration-500 hover:opacity-100"
              >
                <Image
                  src={partner.logo}
                  alt={index >= items.length ? "" : partner.name}
                  width={partner.width}
                  height={partner.height}
                  loading="eager"
                  // Passe par les tailles fixes du site (lib/imageLoader.js) : version de 480 px, bien plus légère.
                  sizes="240px"
                  className={`${PARTNER_SIZE[partner.name] || "h-[calc(var(--logo-h)*0.85)] md:h-(--logo-h)"} w-auto object-contain`}
                  style={{ "--logo-h": `${logoHeightFromSize(partner)}px`, ...logoStyleOnDark(partner) }}
                />
              </li>
            ))}
          </ul>
        </div>
      </MotionBlock>
    </section>
  );
}
