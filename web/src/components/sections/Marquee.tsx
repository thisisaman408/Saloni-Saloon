"use client";

import { motion } from "motion/react";

const ITEMS = [
  "L'Oréal Professional",
  "★",
  "Bridal Specialists",
  "★",
  "Hair · Skin · Nails",
  "★",
  "Open 7 days · 10am–8pm",
  "★",
  "Walk-ins welcome",
  "★",
  "Saket · Block H · DDA Market",
  "★",
];

export function Marquee() {
  // Duplicate for seamless loop
  const all = [...ITEMS, ...ITEMS];
  return (
    <section
      aria-hidden
      className="relative py-6 bg-wine text-cream overflow-hidden"
    >
      <div className="divider-gold absolute top-0 inset-x-0" />
      <div className="divider-gold absolute bottom-0 inset-x-0" />
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        className="flex gap-12 whitespace-nowrap"
      >
        {all.map((it, i) => (
          <span
            key={i}
            className={
              it === "★"
                ? "text-gold text-xl flex-none"
                : "font-display text-xl md:text-2xl tracking-wide flex-none"
            }
          >
            {it}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
