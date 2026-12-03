"use client";

import Link from "next/link";
import TrackedLink from "./TrackedLink";
import { UI_COPY } from "../../lib/i18n";
import { useLanguage } from "../LanguageProvider";

// Bloc de fin de page : un seul appel à l'action principal.
// links (facultatif) : petits liens vers d'autres pages, sous le bouton ({ prefix, label, href }).
export default function ContactBlock({
  title,
  text,
  label,
  href = "/contact",
  event,
  secondary,
  links = [],
  themeSwitch = false,
  tone = "dark",
}) {
  const light = tone === "light";
  const { lang } = useLanguage();
  const copy = UI_COPY[lang]?.contactBlock || UI_COPY.fr.contactBlock;
  const resolvedTitle = title || copy.defaultTitle;
  const resolvedText = text || copy.defaultText;
  const resolvedLabel = label || copy.defaultLabel;

  return (
    <section data-theme-section={themeSwitch ? "dark" : undefined} className={`mx-auto max-w-7xl px-4 md:px-8 ${light ? "-mt-4 md:-mt-8 xl:-mt-10" : "pt-12 md:pt-20"}`}>
      <div
        data-cursor-surface={light ? undefined : "dark"}
        className={`theme-default relative overflow-hidden rounded-feature border p-8 md:p-14 ${
          light
            ? "border-accent/25 bg-[linear-gradient(135deg,#f3e9dc,#ead9c4)] text-ink shadow-[0_24px_64px_rgba(12,10,8,0.08)]"
            : "border-line/12 bg-[linear-gradient(135deg,#171310,#302720)] text-paper shadow-[0_48px_128px_rgba(12,10,8,0.2)]"
        }`}
      >
        <div className="max-w-3xl space-y-6">
          <h2 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-6xl">{resolvedTitle}</h2>
          <p className={`max-w-xl text-base leading-relaxed md:text-lg ${light ? "text-ink/70" : "text-paper/70"}`}>{resolvedText}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
            <TrackedLink
              href={href}
              event={event}
              className={`inline-block rounded-full px-8 py-4 text-[13px] font-bold uppercase tracking-[0.2em] transition-colors ${
                light ? "bg-accent text-paper hover:bg-ink" : "bg-paper text-ink hover:bg-accent hover:text-paper"
              }`}
            >
              {resolvedLabel}
            </TrackedLink>
            {secondary ? (
              <Link
                href={secondary.href}
                className="-my-2.5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-paper/70 underline-offset-4 transition-colors hover:text-paper hover:underline"
              >
                {secondary.label}
              </Link>
            ) : null}
          </div>
          {links.length ? (
            <p className={`flex flex-wrap gap-x-6 gap-y-2 text-sm ${light ? "text-ink/60" : "text-paper/60"}`}>
              {links.map((item) => (
                <span key={item.href}>
                  {item.prefix}{" "}
                  <Link href={item.href} className="underline underline-offset-4 transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
