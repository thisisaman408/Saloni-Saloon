import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

export function BridalFeature() {
  return (
    <section className="relative py-24 md:py-32 bg-wine-deep text-cream overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-rose/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="container-x relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <Reveal direction="left" className="lg:col-span-6 order-2 lg:order-1">
          <p className="font-script text-3xl text-gold-soft mb-3">
            for your big day
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Bridal & engagement,
            <br />
            done <em className="text-gold not-italic">flawlessly</em>.
          </h2>
          <p className="text-cream/75 mt-6 max-w-md leading-relaxed">
            From pre-bridal skin prep to your reception touch-ups — our bridal
            specialists handle the full journey. Trial sittings available.
            Packages from ₹12,000 to ₹35,000+.
          </p>

          <ul className="mt-8 space-y-3 text-cream/85">
            {[
              "On-location & in-salon options",
              "L'Oréal Professional & MAC products",
              "Saree drape, hair styling, jewellery setting included",
              "Pre-bridal sittings to plan every look",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3">
                <Heart
                  size={14}
                  className="mt-1.5 fill-gold text-gold flex-none"
                />
                <span className="text-sm">{line}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/bridal"
            className="mt-10 inline-flex items-center gap-3 px-7 py-4 bg-gold text-wine-deep rounded-full font-medium hover:bg-gold-soft hover:-translate-y-0.5 transition-all uppercase text-sm tracking-wider"
          >
            Explore bridal packages
            <ArrowRight size={16} />
          </Link>
        </Reveal>

        <Reveal direction="right" className="lg:col-span-6 order-1 lg:order-2">
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-elev">
            <Image
              src="/media/bridal/saloni_gallery_03.jpeg"
              alt="Bridal makeup at Saloni Studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream">
              <p className="font-script text-2xl text-rose-soft">Real bride</p>
              <p className="font-display text-xl mt-1">Reception look · 2024</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
