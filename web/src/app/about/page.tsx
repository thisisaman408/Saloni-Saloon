import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";
import { SALON } from "@/lib/salon";

export const metadata: Metadata = {
  title: "About Saloni Studio — Saket's most loved unisex salon",
  description:
    "A women-owned, women-run unisex salon in Saket since 2014. L'Oréal Professional partner. 4.9★ from 1,106 reviews. Meet the team.",
  alternates: { canonical: "https://salonistudiosaket.com/about" },
};

const VALUES = [
  {
    title: "Trained, salaried stylists",
    body: "Every stylist is L'Oréal-certified and earns a fixed salary — never on commission. So you get an honest opinion, not an upsell.",
  },
  {
    title: "Honest pricing, every time",
    body: "Our prices are on the website. No mystery quotes, no surprise add-ons at the counter. What you book is what you pay.",
  },
  {
    title: "Hygiene above everything",
    body: "Disposable towels, single-use waxing strips, sanitised tools between every client. We don't compromise on this.",
  },
  {
    title: "10 years in Saket",
    body: "We've watched the neighbourhood grow up. Many of our regulars have been with us for half a decade or more.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-x pt-12 pb-12 md:pb-20">
        <Reveal className="max-w-3xl">
          <p className="font-script text-2xl text-rose mb-3">our story</p>
          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.05]">
            A salon built on
            <br />
            <span className="text-wine">care &amp; craft.</span>
          </h1>
          <p className="text-mute mt-6 text-lg max-w-2xl leading-relaxed">
            {SALON.fullName} opened in DDA Market, Block H in 2014 — a
            women-owned, women-run space dedicated to one idea: that every
            client deserves to leave feeling more themselves than when they
            walked in.
          </p>
        </Reveal>
      </section>

      {/* Two-column intro */}
      <section className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-24 md:mb-32">
        <Reveal direction="left" className="lg:col-span-7">
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-elev">
            <Image
              src="/media/interior/saloni_gmaps_05.jpg"
              alt="Saloni Studio storefront"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.15} className="lg:col-span-5">
          <p className="font-script text-3xl text-rose mb-2">
            ten years &amp; counting
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-ink leading-tight">
            Two units, one mission.
          </h2>
          <p className="text-ink-soft mt-5 leading-relaxed">
            We expanded from one shop to two combined units in 2020. The extra
            space let us add dedicated chairs for hair colour, a separate
            bridal & makeup room, and a cleaner workflow for nails. Same team,
            same standards — just more room to take care of you.
          </p>
          <p className="text-ink-soft mt-4 leading-relaxed">
            Today, our 4.9★ rating from over 1,100 Google reviews is something
            we don't take lightly. Each one represents someone who trusted us,
            and we work every day to keep earning that.
          </p>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-cream-warm py-24 md:py-32">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-script text-2xl text-rose mb-3">how we work</p>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-tight">
              The four things we never bend on.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <p className="font-display text-2xl text-wine font-semibold">
                  {String(i + 1).padStart(2, "0")} · {v.title}
                </p>
                <div className="divider-gold mt-4 mb-4 max-w-[6rem]" />
                <p className="text-ink-soft leading-relaxed">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="container-x py-24 md:py-32 text-center">
        <Reveal>
          <p className="font-script text-2xl text-rose mb-3">come find us</p>
          <h2 className="font-display text-3xl md:text-5xl text-ink max-w-2xl mx-auto leading-tight">
            We'd love to make your next visit a great one.
          </h2>
          <div className="mt-10">
            <LinkButton
              href={whatsAppLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener"
              variant="primary"
              size="lg"
            >
              Book on WhatsApp
            </LinkButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
