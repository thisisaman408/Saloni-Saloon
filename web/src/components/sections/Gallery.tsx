"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Reveal } from "@/components/animations/Reveal";

const PHOTOS = [
  { src: "/media/interior/saloni_gmaps_05.jpg", h: "tall", alt: "Storefront" },
  { src: "/media/interior/saloni_gmaps_09.jpg", h: "short", alt: "Interior" },
  { src: "/media/interior/saloni_gmaps_10.jpg", h: "tall", alt: "Salon details" },
  { src: "/media/interior/saloni_gmaps_11.jpg", h: "short", alt: "Studio" },
  { src: "/media/interior/saloni_gmaps_06.jpg", h: "tall", alt: "Decor" },
  { src: "/media/interior/saloni_gmaps_12.jpg", h: "short", alt: "Workspace" },
];

export function Gallery() {
  return (
    <section className="container-x py-24 md:py-32">
      <Reveal className="max-w-2xl mb-14">
        <p className="font-script text-2xl text-rose mb-3">our space</p>
        <h2 className="font-display text-4xl md:text-6xl text-ink leading-tight">
          Designed to make you
          <span className="text-wine"> linger.</span>
        </h2>
        <p className="text-mute mt-5">
          Two combined units in DDA Market. L'Oréal product wall, soft lighting,
          calm music. Tea or coffee on arrival.
        </p>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {PHOTOS.map((p, i) => (
          <motion.div
            key={p.src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className={`relative overflow-hidden rounded-2xl ring-1 ring-wine/8 group ${
              p.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
