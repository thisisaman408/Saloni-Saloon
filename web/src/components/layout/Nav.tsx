"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/LinkButton";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";
import { SALON } from "@/lib/salon";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/bridal", label: "Bridal" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "backdrop-blur-md bg-cream/85 border-b border-wine/8 shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="container-x flex items-center justify-between h-20">
        <Link
          href="/"
          className="flex items-baseline gap-2 group"
          aria-label={SALON.name}
        >
          <span className="font-display text-2xl md:text-3xl font-semibold text-wine group-hover:text-rose transition-colors">
            Saloni
          </span>
          <span className="font-script text-xl md:text-2xl text-rose group-hover:text-wine transition-colors">
            Studio
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative px-4 py-2 text-sm font-medium text-ink-soft hover:text-wine transition-colors group"
            >
              {l.label}
              <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-wine origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400" />
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <LinkButton
            href={whatsAppLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener"
            variant="primary"
            size="sm"
          >
            Book on WhatsApp
          </LinkButton>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Open menu"
          aria-expanded={open}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-wine hover:bg-cream-warm transition-colors"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-cream border-b border-wine/10"
          >
            <nav className="container-x flex flex-col py-6 gap-1">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 px-2 text-base text-ink hover:text-wine transition-colors border-b border-wine/5"
                >
                  {l.label}
                </Link>
              ))}
              <LinkButton
                href={whatsAppLink(WA_MESSAGES.generic)}
                target="_blank"
                rel="noopener"
                variant="primary"
                size="md"
                className="mt-4"
              >
                Book on WhatsApp
              </LinkButton>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
