import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

// « À la une » (page Signature) : une série mise en avant comme le sujet de couverture d'un magazine,
// grande photo à gauche, texte à droite (l'un sous l'autre sur téléphone).
// Textes : administration > Tarifs & FAQ > Signature ; photo : Vitrine du site > « Signature · Photo À la une ».
export default function FeatureStory({ feature, photo }) {
  if (!feature?.title || !photo?.src) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-8" aria-labelledby="a-la-une">
      <div className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-14">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-card bg-ink/5">
          <Image
            src={photo.src}
            alt={photo.alt || ""}
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            quality={80}
            className="object-cover"
            style={{ objectPosition: photo.objectPosition || "center center" }}
          />
        </Reveal>
        <Reveal delay={0.08} className="space-y-5">
          {feature.eyebrow ? (
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-ink/45">{feature.eyebrow}</p>
          ) : null}
          <h2 id="a-la-une" className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] md:text-6xl">
            {feature.title}
          </h2>
          {feature.text ? <p className="max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">{feature.text}</p> : null}
          {feature.credits ? (
            <p className="text-[11px] font-bold uppercase leading-relaxed tracking-[0.22em] text-ink/50">{feature.credits}</p>
          ) : null}
          {feature.link && feature.linkLabel ? (
            <Link
              href={`#${feature.link}`}
              className="group inline-flex items-center gap-3 pt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-ink/75"
            >
              {feature.linkLabel}
              <span className="h-px w-8 bg-ink/40 transition-all duration-300 group-hover:w-14" />
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
