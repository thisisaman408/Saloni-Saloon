import type { Metadata } from "next";
import { ServicesList } from "./ServicesList";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Services & Pricing — Hair, Bridal, Skin, Nails",
  description:
    "Full transparent price list for Saloni Studio Saket. Haircuts, colour, keratin, smoothening, facials, mani-pedi, bridal makeup. L'Oréal Professional. Open 7 days.",
  alternates: { canonical: "https://salonistudiosaket.com/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="container-x pt-12 pb-12 md:pb-16">
        <Reveal className="max-w-3xl">
          <p className="font-script text-2xl text-rose mb-3">our menu</p>
          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.05]">
            Services & pricing.
          </h1>
          <p className="text-mute mt-6 text-lg max-w-xl leading-relaxed">
            Real prices, no hidden costs. Every service uses L'Oréal
            Professional products. Tap any service to book it on WhatsApp —
            we'll confirm your slot in minutes.
          </p>
        </Reveal>
      </section>

      <ServicesList />
    </>
  );
}
