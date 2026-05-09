import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Crown, Sparkles, Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";
import { formatINR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bridal & Engagement Makeup in Saket",
  description:
    "Bridal makeup, hair styling, pre-bridal sittings & engagement looks at Saloni Studio Saket. Trial sessions, on-location options. Packages from ₹12,000.",
  alternates: { canonical: "https://salonistudiosaket.com/bridal" },
};

const PACKAGES = [
  {
    name: "Pre-bridal Sittings",
    price: 12000,
    icon: Sparkles,
    tagline: "4-week glow-up",
    inclusions: [
      "4 sessions over 4 weeks",
      "Diamond facial + body polish",
      "Hair spa + scalp treatment",
      "Manicure + pedicure",
      "Eyebrow shape, threading & de-tan",
    ],
    cta: WA_MESSAGES.bridal(undefined, "Pre-bridal Sittings"),
  },
  {
    name: "Engagement Look",
    price: 18000,
    icon: Heart,
    tagline: "Full glam for your moment",
    popular: true,
    inclusions: [
      "HD bridal makeup with airbrush option",
      "Hair styling — bun, curls, braid, or open",
      "Saree drape or lehenga drape",
      "Light jewellery setting",
      "Touch-up kit to take home",
    ],
    cta: WA_MESSAGES.bridal(undefined, "Engagement"),
  },
  {
    name: "Bridal Day-of",
    price: 35000,
    icon: Crown,
    tagline: "The full Saloni signature",
    inclusions: [
      "On-location at venue or in-salon",
      "Premium HD bridal makeup",
      "Hair styling + heavy jewellery setting",
      "Lehenga / saree drape",
      "Includes 1 trial sitting + reception touch-up",
      "L'Oréal Professional + MAC products",
    ],
    cta: WA_MESSAGES.bridal(undefined, "Bridal Day-of"),
  },
];

export default function BridalPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-wine-deep text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <Image
            src="/media/bridal/saloni_gallery_03.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-wine-deep via-wine-deep/90 to-wine-deep/40" />
        </div>

        <div className="container-x relative py-24 md:py-36 max-w-3xl">
          <Reveal>
            <p className="font-script text-3xl text-gold-soft mb-3">for the bride</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">
              Your wedding,
              <br />
              <em className="text-gold not-italic">your way.</em>
            </h1>
            <p className="text-cream/80 mt-6 text-lg max-w-xl leading-relaxed">
              Pre-bridal skin prep, engagement looks, day-of full bridal styling
              — all under one roof, by stylists who've done 200+ Delhi weddings.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton
                href={whatsAppLink(WA_MESSAGES.bridal())}
                target="_blank"
                rel="noopener"
                variant="gold"
                size="lg"
              >
                Request a consultation
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Packages */}
      <section className="container-x py-24 md:py-32">
        <Reveal className="max-w-2xl mb-16">
          <p className="font-script text-2xl text-rose mb-3">choose yours</p>
          <h2 className="font-display text-4xl md:text-5xl text-ink leading-tight">
            Three signature packages.
          </h2>
          <p className="text-mute mt-5">
            Every package is customisable. Tap to start a WhatsApp conversation
            with our bridal lead — she'll talk you through colour palette,
            fabric, and venue logistics.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg, i) => (
            <Reveal
              key={pkg.name}
              delay={i * 0.1}
              className={`p-8 md:p-10 rounded-[28px] flex flex-col ${
                pkg.popular
                  ? "bg-wine text-cream ring-2 ring-gold scale-[1.02] shadow-elev"
                  : "bg-white ring-1 ring-wine/10 shadow-soft"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  pkg.popular ? "bg-gold text-wine-deep" : "bg-rose-soft text-wine"
                }`}
              >
                <pkg.icon size={22} />
              </div>

              <h3
                className={`font-display text-3xl mt-6 ${
                  pkg.popular ? "text-cream" : "text-ink"
                }`}
              >
                {pkg.name}
              </h3>
              <p
                className={`font-script text-xl mt-1 ${
                  pkg.popular ? "text-gold-soft" : "text-rose"
                }`}
              >
                {pkg.tagline}
              </p>

              <p
                className={`font-display text-4xl mt-6 font-semibold ${
                  pkg.popular ? "text-gold" : "text-wine"
                }`}
              >
                {formatINR(pkg.price)}
                <span
                  className={`text-base font-sans font-normal ml-1 ${
                    pkg.popular ? "text-cream/70" : "text-mute"
                  }`}
                >
                  onwards
                </span>
              </p>

              <ul className="mt-8 space-y-3 flex-1">
                {pkg.inclusions.map((inc) => (
                  <li
                    key={inc}
                    className={`flex items-start gap-2 text-sm ${
                      pkg.popular ? "text-cream/85" : "text-ink-soft"
                    }`}
                  >
                    <Check
                      size={16}
                      className={`mt-0.5 flex-none ${
                        pkg.popular ? "text-gold" : "text-rose"
                      }`}
                    />
                    {inc}
                  </li>
                ))}
              </ul>

              <LinkButton
                href={whatsAppLink(pkg.cta)}
                target="_blank"
                rel="noopener"
                variant={pkg.popular ? "gold" : "primary"}
                size="md"
                className="mt-10 w-full"
              >
                Enquire on WhatsApp
              </LinkButton>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="container-x pb-32">
        <Reveal className="max-w-2xl mb-12">
          <p className="font-script text-2xl text-rose mb-3">recent brides</p>
          <h2 className="font-display text-4xl md:text-5xl text-ink leading-tight">
            From real weddings.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {[
            "saloni_gallery_03.jpeg",
            "saloni_gallery_04.jpeg",
            "saloni_gallery_15.jpg",
            "saloni_gallery_01.jpeg",
            "saloni_gallery_02.jpg",
            "saloni_gallery_07.jpeg",
            "saloni_gallery_10.jpg",
            "saloni_gallery_14.jpg",
            "saloni_gallery_11.jpg",
          ].map((file, i) => (
            <Reveal
              key={file}
              delay={i * 0.05}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-wine/8 group"
            >
              <Image
                src={`/media/bridal/${file}`}
                alt="Bridal styling at Saloni Studio"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
