"use client";

import { useEffect, useState } from "react";
import TrackedLink from "../ui/TrackedLink";

// Bouton fixe en bas de l'écran du téléphone (page Mariage) : il apparaît une fois la première section passée.
export default function StickyDateButton({ href, label }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-[140] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <TrackedLink
        href={href}
        event="verifier_ma_date_mobile"
        tabIndex={visible ? 0 : -1}
        // Couleur d'accent : visible aussi bien sur le fond clair que sur la partie sombre de la page.
        className="flex w-full items-center justify-center rounded-full bg-accent px-6 py-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_12px_32px_rgba(12,10,8,0.35)] ring-1 ring-white/25"
      >
        {label}
      </TrackedLink>
    </div>
  );
}
