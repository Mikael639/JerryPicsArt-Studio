"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Compteur : le chiffre monte de 0 à sa valeur quand il entre à l'écran (une seule fois).
export default function CountUp({ value, prefix = "", suffix = "", animated = true, duration = 1.8, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  // Le HTML du serveur contient déjà la vraie valeur : jamais de « 0+ » avant l'animation ni sans JavaScript.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion || !animated) return undefined;
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, animated, value, duration, delay]);

  return (
    <span ref={ref}>
      {/* Lecteurs d'écran : la valeur finale ; le compteur animé leur est masqué. */}
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {display}
        {suffix}
      </span>
    </span>
  );
}
