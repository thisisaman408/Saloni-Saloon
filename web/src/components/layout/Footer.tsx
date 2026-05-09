import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { SALON } from "@/lib/salon";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 bg-wine-deep text-cream relative overflow-hidden">
      {/* decorative top border */}
      <div className="divider-gold" />

      <div className="container-x py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand */}
        <div className="md:col-span-5">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-display text-3xl font-semibold text-cream">
              Saloni
            </span>
            <span className="font-script text-2xl text-rose-soft">Studio</span>
          </div>
          <p className="text-cream/70 text-sm leading-relaxed max-w-md">
            {SALON.tagline}. {SALON.rating}★ from{" "}
            {SALON.reviewCount.toLocaleString("en-IN")} Google reviews. Your
            local L'Oréal Professional partner in Saket.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={SALON.social.instagram}
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full ring-1 ring-cream/20 hover:ring-gold hover:text-gold transition-all"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="md:col-span-3">
          <h4 className="text-xs uppercase tracking-widest text-gold mb-4">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/services", label: "Services & Pricing" },
              { href: "/bridal", label: "Bridal & Events" },
              { href: "/about", label: "About Us" },
              { href: "/visit", label: "Visit Us" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-cream/80 hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-4">
          <h4 className="text-xs uppercase tracking-widest text-gold mb-4">
            Visit
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 flex-none text-rose-soft" />
              <span className="text-cream/85">
                {SALON.address.line1}, {SALON.address.line2}, {SALON.address.city}{" "}
                {SALON.address.pincode}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-1 flex-none text-rose-soft" />
              <a
                href={`tel:${SALON.phones.primary.replace(/\s/g, "")}`}
                className="text-cream/85 hover:text-gold"
              >
                {SALON.phones.primary}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} className="mt-1 flex-none text-rose-soft" />
              <span className="text-cream/85">
                {SALON.hours.open} – {SALON.hours.close} · {SALON.hours.days}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>
            © {new Date().getFullYear()} {SALON.fullName}. All rights reserved.
          </p>
          <p>Crafted in Delhi · Identifies as women-owned</p>
        </div>
      </div>
    </footer>
  );
}
