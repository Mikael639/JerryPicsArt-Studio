import Image from "next/image";
import Reveal from "../ui/Reveal";

// « Ils racontent » : le premier témoignage en très grand, comme une citation pleine page de magazine, avec la
// photo de ce couple si elle est choisie dans l'administration (Avis clients) ; les suivants en dessous, dans la mise en
// forme de la citation de Jerry. Jamais la photo d'un autre couple.
// Prénoms seulement. N'affiche rien sans témoignage (pas de texte inventé).
export default function CoupleQuote({ items = [], title }) {
  const quotes = items.filter((item) => item?.texte && item?.auteur);
  if (!quotes.length) return null;
  const [main, ...others] = quotes;
  const photo = main.photo?.src ? { ...main.photo, alt: main.photo.alt || main.auteur } : null;

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-8" aria-labelledby="ils-racontent">
      {title ? (
        <p id="ils-racontent" className="mb-8 text-[11px] font-bold uppercase tracking-[0.32em] text-ink/55 md:mb-10">
          {title}
        </p>
      ) : null}
      <div className={`grid items-center gap-10 ${photo ? "lg:grid-cols-[7fr_5fr] lg:gap-16" : ""}`}>
        <Reveal as="figure" className={photo ? "" : "mx-auto max-w-5xl text-center"}>
          <blockquote className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] md:text-5xl md:leading-[1.08]">
            « {main.texte} »
          </blockquote>
          <figcaption className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-ink/55">{main.auteur}</figcaption>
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
      {others.map((item) => (
        <Reveal as="figure" key={item.auteur} className="mx-auto mt-16 max-w-5xl text-left md:mt-24 md:text-center">
          <blockquote className="font-serif text-[25px] leading-[1.2] tracking-[-0.01em] md:text-[38px] md:leading-[1.15]">
            « {item.texte} »
          </blockquote>
          <figcaption className="mt-5 text-[11px] font-bold uppercase tracking-[0.26em] text-ink/55">{item.auteur}</figcaption>
        </Reveal>
      ))}
    </section>
  );
}
