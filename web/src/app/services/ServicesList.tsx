"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";
import { CATEGORIES, SERVICES, type ServiceCategory } from "@/lib/services";
import { formatINR, cn } from "@/lib/utils";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";

export function ServicesList() {
  const [active, setActive] = useState<ServiceCategory | "all">("all");

  const filtered =
    active === "all" ? SERVICES : SERVICES.filter((s) => s.category === active);

  return (
    <section className="container-x pb-32">
      {/* Filter chips */}
      <div className="sticky top-20 z-20 -mx-5 md:-mx-8 px-5 md:px-8 py-4 bg-cream/85 backdrop-blur-md border-y border-wine/8 mb-12">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <FilterChip
            active={active === "all"}
            onClick={() => setActive("all")}
            label="All"
          />
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.id}
              active={active === c.id}
              onClick={() => setActive(c.id)}
              label={c.label}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2"
        >
          {filtered.map((s, i) => (
            <motion.a
              key={s.id}
              href={whatsAppLink(WA_MESSAGES.service(s.name, s.price))}
              target="_blank"
              rel="noopener"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.025 }}
              className="group flex items-center gap-6 py-6 border-b border-wine/8 hover:bg-cream-warm/40 transition-colors px-2 -mx-2 rounded"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-display text-xl md:text-2xl text-ink group-hover:text-wine transition-colors">
                    {s.name}
                  </h3>
                  {s.popular && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-soft/50 text-wine text-[10px] uppercase tracking-widest font-semibold">
                      <Star size={10} className="fill-wine" />
                      Popular
                    </span>
                  )}
                </div>
                {s.description && (
                  <p className="text-sm text-mute mt-1">{s.description}</p>
                )}
                <p className="text-xs text-mute mt-2">~{s.durationMin} min</p>
              </div>
              <div className="flex items-baseline gap-3 flex-none">
                <p className="font-display text-2xl md:text-3xl text-wine font-semibold">
                  {formatINR(s.price)}
                </p>
                <ArrowUpRight
                  size={20}
                  className="text-wine/30 group-hover:text-wine group-hover:rotate-12 transition-all"
                />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="mt-16 text-center text-xs text-mute uppercase tracking-widest">
        All prices in INR · GST included where applicable · Updated May 2026
      </p>
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
        active
          ? "bg-wine text-cream shadow-soft"
          : "bg-white text-ink-soft ring-1 ring-wine/15 hover:ring-wine/40"
      )}
    >
      {label}
    </button>
  );
}
