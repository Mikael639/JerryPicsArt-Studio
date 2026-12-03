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
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
        className={`mb-5 h-8 w-8 text-accent md:mb-6 md:h-10 md:w-10 ${photo ? "" : "md:mx-auto"}`}
      >
        {[0, 14].map((offset) => (
          <path
            key={offset}
            transform={`translate(${offset} 0)`}
            d="M4 3h5.5a2 2 0 0 1 2 2v12c0 4.7-3.1 7.8-7.9 8.2a1.4 1.4 0 0 1-1.6-1.4v-1.9a1.4 1.4 0 0 1 1.2-1.4c2.2-.3 3.5-1.6 3.7-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
          />
        ))}
      </svg>
      <blockquote
        className={
          main
            ? "font-serif text-3xl leading-[1.12] tracking-[-0.02em] md:text-5xl md:leading-[1.08]"
            : "font-serif text-[25px] leading-[1.2] tracking-[-0.01em] md:text-[38px] md:leading-[1.15]"
        }
      >
        {item.texte}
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
