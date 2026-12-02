"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { localize } from "../../data/univers";
import { useLanguage } from "../LanguageProvider";

// Cartes du Journal : une photo, un titre, une ligne de contexte, un lien vers l'article.
// `articles` : articles bruts (textes en français et en anglais) ; la langue est choisie ici.
// N'affiche rien tant qu'il n'y a pas d'article. `label` (facultatif, par article) : petite ligne au-dessus du titre ;
// `columns` : 2 ou 3 colonnes sur ordinateur.
export default function JournalCards({ articles, eyebrow, title, readLabel, headingId = "journal-titre", columns = 3 }) {
  const { lang } = useLanguage();
  if (!articles?.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-8" aria-labelledby={headingId}>
      <Reveal className="mb-10 max-w-3xl space-y-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-ink/45">{eyebrow}</p>
        <h2 id={headingId} className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-6xl">
          {title}
        </h2>
      </Reveal>
      <ul className={`grid gap-5 ${columns === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {articles.map((article, index) => (
          <Reveal as="li" key={article.slug} delay={index * 0.08} className="h-full">
            <Link href={`/journal/${article.slug}`} className="group flex h-full flex-col gap-4">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-card bg-ink/5">
                <Image
                  src={article.cover.src}
                  alt={localize(article.cover.alt, lang)}
                  fill
                  sizes={columns === 2 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
                  quality={75}
                  className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.04]"
                />
              </span>
              <span className="space-y-2">
                {article.label ? (
                  <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                    {localize(article.label, lang)}
                  </span>
                ) : null}
                <span className="block font-serif text-2xl leading-tight tracking-tight md:text-3xl">
                  {localize(article.title, lang)}
                </span>
                <span className="block text-base leading-relaxed text-ink/65">{localize(article.context, lang)}</span>
                <span className="inline-flex items-center gap-3 pt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-ink/70">
                  {readLabel}
                  <span className="h-px w-8 bg-ink/40 transition-all duration-300 group-hover:w-14" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
