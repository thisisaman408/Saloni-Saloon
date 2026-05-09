"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";

/**
 * Floating WhatsApp CTA — primary booking pathway in Phase 1.
 * Appears after scrolling past hero, never on mobile thumb-zone obstruction.
 */
export function StickyWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="sticky-wa"
          href={whatsAppLink(WA_MESSAGES.generic)}
          target="_blank"
          rel="noopener"
          aria-label="Book on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-3 pl-5 pr-6 py-4 rounded-full bg-[#25D366] text-white shadow-elev hover:shadow-2xl"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
          <MessageCircle size={20} className="relative" />
          <span className="relative text-sm font-semibold tracking-wide">
            Book on WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
