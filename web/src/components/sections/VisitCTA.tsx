"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";
import { SALON } from "@/lib/salon";

export function VisitCTA() {
  const mapsQuery = encodeURIComponent(
    `${SALON.fullName}, ${SALON.address.line1}, ${SALON.address.line2}, ${SALON.address.city} ${SALON.address.pincode}`
  );

  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left — info card */}
        <Reveal direction="up" className="lg:col-span-5">
          <div className="h-full p-10 md:p-12 bg-wine text-cream rounded-[28px] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-rose/20 blur-3xl" />

            <p className="font-script text-3xl text-gold-soft relative">
              come say hi
            </p>
            <h2 className="font-display text-4xl md:text-5xl mt-3 leading-tight relative">
              Walk in.
              <br />
              We saved you a chair.
            </h2>

            <ul className="mt-10 space-y-5 relative">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-gold flex-none mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-cream/60 mb-1">
                    Address
                  </p>
                  <p>
                    {SALON.address.line1}
                    <br />
                    {SALON.address.line2}, {SALON.address.city} {SALON.address.pincode}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock size={20} className="text-gold flex-none mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-cream/60 mb-1">
                    Hours
                  </p>
                  <p>
                    {SALON.hours.open} – {SALON.hours.close}
                    <br />
                    {SALON.hours.days}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone size={20} className="text-gold flex-none mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-cream/60 mb-1">
                    Call us
                  </p>
                  <a
                    href={`tel:${SALON.phones.primary.replace(/\s/g, "")}`}
                    className="hover:text-gold transition-colors"
                  >
                    {SALON.phones.primary}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap gap-3 relative">
              <LinkButton
                href={whatsAppLink(WA_MESSAGES.generic)}
                target="_blank"
                rel="noopener"
                variant="gold"
                size="md"
              >
                Book on WhatsApp
              </LinkButton>
              <LinkButton
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener"
                variant="ghost"
                size="md"
                className="text-cream hover:text-gold"
              >
                Open in Maps →
              </LinkButton>
            </div>
          </div>
        </Reveal>

        {/* Right — embedded map */}
        <Reveal direction="up" delay={0.15} className="lg:col-span-7">
          <div className="h-full min-h-[420px] rounded-[28px] overflow-hidden ring-1 ring-wine/10 shadow-soft">
            <iframe
              title="Saloni Studio location"
              src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 w-full h-full min-h-[420px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
