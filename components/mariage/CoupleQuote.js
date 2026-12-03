import Image from "next/image";
import Reveal from "../ui/Reveal";

// « Ils racontent » : le premier témoignage en très grand, comme une citation pleine page de magazine ; les suivants
// en dessous, un peu plus petits. Chaque témoignage montre la photo de SON couple si elle est choisie dans
// l'administration (Témoignages & avis), jamais celle d'un autre couple. La photo alterne de côté d'un témoignage
// à l'autre ; sans photo, la citation est centrée.
// Prénoms seulement. N'affiche rien sans témoignage (pas de texte inventé).

function couplePhoto(item) {
  return item.photo?.src ? { ...item.photo, alt: item.photo.alt || item.auteur } : null;
}

function Quote({ item, index }) {
  const main = index === 0;
  const photo = couplePhoto(item);
  // Témoignages suivants : photo à gauche un sur deux (sur ordinateur), pour ne pas répéter la même mise en page.
  const photoFirst = !main && index % 2 === 1;

  const text = (
    <Reveal as="figure" className={photo ? "" : "mx-auto max-w-5xl text-left md:text-center"}>
      <blockquote
        className={
          main
            ? "font-serif text-3xl leading-[1.12] tracking-[-0.02em] md:text-5xl md:leading-[1.08]"
            : "font-serif text-[25px] leading-[1.2] tracking-[-0.01em] md:text-[38px] md:leading-[1.15]"
        }
      >
        « {item.texte} »
      </blockquote>
      <figcaption className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-ink/55">{item.auteur}</figcaption>
    </Reveal>
  );

  if (!photo) return <div className={main ? "" : "mt-16 md:mt-24"}>{text}</div>;

  return (
    <div
      className={`grid items-center gap-10 lg:gap-16 ${main ? "" : "mt-16 md:mt-24"} ${
        photoFirst ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"
      }`}
    >
      {text}
      <Reveal delay={0.08} className={photoFirst ? "lg:order-first" : ""}>
        <div className={`relative aspect-[4/5] overflow-hidden rounded-card bg-ink/5 ${main ? "" : "mx-auto max-w-md lg:max-w-none"}`}>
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
    </div>
  );
}

export default function CoupleQuote({ items = [], title }) {
  const quotes = items.filter((item) => item?.texte && item?.auteur);
  if (!quotes.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-8" aria-labelledby="ils-racontent">
      {title ? (
        <p id="ils-racontent" className="mb-8 text-[11px] font-bold uppercase tracking-[0.32em] text-ink/55 md:mb-10">
          {title}
        </p>
      ) : null}
      {quotes.map((item, index) => (
        <Quote key={`${item.auteur}-${index}`} item={item} index={index} />
      ))}
    </section>
  );
}
