"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { POPULAR } from "@/lib/services";
import { formatINR } from "@/lib/utils";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";

export function ServicesPreview() {
  return (
    <section className="container-x py-24 md:py-32">
      <Reveal className="max-w-2xl">
        <p className="font-script text-2xl text-rose mb-3">our menu</p>
        <h2 className="font-display text-4xl md:text-6xl text-ink leading-tight">
          The most-booked services
          <span className="text-wine"> at Saloni.</span>
        </h2>
        <p className="text-mute mt-5 max-w-xl">
          Real prices. No surprises. Every service uses L'Oréal Professional
          products and is performed by trained, salaried stylists.
        </p>
      </Reveal>

      <Stagger className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {POPULAR.map((s) => (
          <StaggerItem key={s.id}>
            <motion.a
              href={whatsAppLink(WA_MESSAGES.service(s.name, s.price))}
              target="_blank"
              rel="noopener"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="group block h-full p-7 bg-white rounded-[28px] shadow-soft hover:shadow-elev transition-shadow ring-1 ring-wine/5 relative overflow-hidden"
            >
              {/* corner ornament */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-soft/0 group-hover:bg-rose-soft/30 rounded-full blur-2xl transition-all duration-700 -translate-y-1/2 translate-x-1/2" />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-widest text-rose font-semibold">
                    {s.category}
                  </p>
                  <h3 className="font-display text-2xl text-ink mt-2 leading-snug">
                    {s.name}
                  </h3>
                  {s.description && (
                    <p className="text-sm text-mute mt-2">{s.description}</p>
                  )}
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-wine/40 group-hover:text-wine group-hover:rotate-12 transition-all flex-none"
                />
              </div>

              <div className="relative mt-8 flex items-baseline justify-between border-t border-wine/8 pt-5">
                <p className="font-display text-3xl text-wine font-semibold">
                  {formatINR(s.price)}
                </p>
                <p className="text-xs text-mute">~{s.durationMin} min</p>
              </div>
            </motion.a>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-14 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-wine hover:text-rose transition-colors text-sm uppercase tracking-widest font-medium border-b border-wine/30 hover:border-rose pb-1"
        >
          See full price list
          <ArrowUpRight size={14} />
        </Link>
      </Reveal>
    </section>
  );
}
