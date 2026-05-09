"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Star, Sparkles, ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";
import { SALON } from "@/lib/salon";

export function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative min-h-[92vh] w-full overflow-hidden grain"
    >
      {/* Background image */}
      <Image
        src="/media/storefront/storefront_main.jpg"
        alt="Saloni Studio storefront in Saket"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-110 motion-safe:animate-[heroDrift_30s_ease-in-out_infinite_alternate]"
      />

      {/* Gradient overlay — wine to ink, top to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-wine-deep/80 via-wine/55 to-ink/85" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,rgba(0,0,0,0.45)_85%)]" />

      <div className="relative z-10 container-x flex flex-col justify-center min-h-[92vh] py-32">
        {/* Trust pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-cream/15 backdrop-blur-md ring-1 ring-cream/20 mb-8"
        >
          <Star size={14} className="fill-gold text-gold" />
          <span className="text-cream text-sm font-medium">
            {SALON.rating} · {SALON.reviewCount.toLocaleString("en-IN")} Google reviews
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
          }}
          className="font-display text-cream text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[1.05] tracking-tight max-w-4xl"
        >
          {["Saket's", "most loved", "unisex salon."].map((line, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle in script */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-script text-3xl md:text-4xl text-rose-soft mt-6"
        >
          where every visit feels like home.
        </motion.p>

        {/* Body line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="text-cream/80 text-base md:text-lg max-w-xl mt-6 leading-relaxed"
        >
          Hair, colour, bridal, skin & nails. Trained by L'Oréal Professional.
          Open 7 days, 10am–8pm. Walk in or book on WhatsApp.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <LinkButton
            href={whatsAppLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener"
            variant="gold"
            size="lg"
          >
            Book on WhatsApp
            <ArrowRight size={18} />
          </LinkButton>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-cream/90 hover:text-gold transition-colors text-sm tracking-widest uppercase font-medium border-b border-cream/40 hover:border-gold pb-1"
          >
            View services & prices
            <Sparkles size={14} />
          </Link>
        </motion.div>

        {/* Bottom strip — small trust tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="absolute bottom-10 left-0 right-0 container-x flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-cream/60 uppercase tracking-widest"
        >
          <span>L'Oréal Professional Partner</span>
          <span className="text-gold">·</span>
          <span>Identifies as women-owned</span>
          <span className="text-gold">·</span>
          <span>DDA Market, Block H, Saket</span>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes heroDrift {
          0% {
            transform: scale(1.1) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.18) translate3d(-2%, -1%, 0);
          }
        }
      `}</style>
    </section>
  );
}
