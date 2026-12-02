import Image from "next/image";
import Reveal from "../ui/Reveal";

// « La parole d'un couple » : un seul témoignage en très grand, comme une citation pleine page de magazine,
// avec la photo du couple si elle est prête. N'affiche rien sans témoignage (pas de texte inventé).
export default function CoupleQuote({ item, photo }) {
  if (!item?.texte) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-8" aria-label={item.auteur}>
      <div className={`grid items-center gap-10 ${photo ? "lg:grid-cols-[7fr_5fr] lg:gap-16" : ""}`}>
        <Reveal as="figure" className={photo ? "" : "mx-auto max-w-5xl text-center"}>
          <blockquote className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] md:text-5xl md:leading-[1.08]">
            « {item.texte} »
          </blockquote>
          <figcaption className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-ink/55">{item.auteur}</figcaption>
        </Reveal>
        {photo ? (
          <Reveal delay={0.08}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-ink/5">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                quality={75}
                className="object-cover"
              />
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
