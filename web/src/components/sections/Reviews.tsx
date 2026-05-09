"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "@/components/animations/Reveal";
import { REVIEWS, SALON } from "@/lib/salon";

export function Reviews() {
  return (
    <section className="container-x py-24 md:py-32">
      <Reveal className="max-w-2xl">
        <p className="font-script text-2xl text-rose mb-3">what they say</p>
        <h2 className="font-display text-4xl md:text-6xl text-ink leading-tight">
          {SALON.rating}★ from{" "}
          <span className="text-wine">
            {SALON.reviewCount.toLocaleString("en-IN")}
          </span>{" "}
          real reviews.
        </h2>
        <p className="text-mute mt-5">
          We're rated higher than every salon in a 1-km radius. Here's a
          small slice from Google.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        {REVIEWS.map((r, i) => (
          <Reveal
            key={r.name}
            delay={i * 0.1}
            className="p-8 md:p-10 bg-white rounded-[28px] ring-1 ring-wine/8 shadow-soft relative overflow-hidden"
          >
            <Quote
              size={48}
              className="absolute -top-2 -right-2 text-rose-soft/40"
              strokeWidth={1.4}
            />

            <div className="flex gap-1 mb-4 relative">
              {Array.from({ length: r.rating }).map((_, j) => (
                <Star
                  key={j}
                  size={16}
                  className="fill-gold text-gold"
                />
              ))}
            </div>

            <p className="text-ink-soft leading-relaxed text-base relative">
              "{r.text}"
            </p>

            <div className="mt-6 flex items-center justify-between text-sm relative">
              <p className="font-display text-xl text-wine font-semibold">
                {r.name}
              </p>
              <p className="text-mute text-xs uppercase tracking-wider">
                {r.when}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-12 text-center"
      >
        <a
          href={SALON.social.google}
          target="_blank"
          rel="noopener"
          className="text-wine hover:text-rose text-sm uppercase tracking-widest font-medium border-b border-wine/30 hover:border-rose pb-1"
        >
          Read all reviews on Google →
        </a>
      </motion.div>
    </section>
  );
}
