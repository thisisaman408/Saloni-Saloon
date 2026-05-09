import Link from "next/link";
import { LinkButton } from "@/components/ui/LinkButton";
import { whatsAppLink, WA_MESSAGES } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="container-x py-32 md:py-48 text-center">
      <p className="font-script text-3xl text-rose">oh no</p>
      <h1 className="font-display text-7xl md:text-9xl text-wine mt-2">404</h1>
      <p className="font-display text-2xl md:text-3xl text-ink mt-6 max-w-xl mx-auto leading-tight">
        That page slipped out of our scissors.
      </p>
      <p className="text-mute mt-4 max-w-md mx-auto">
        Let's get you back on track — try the homepage or message us on
        WhatsApp.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-wine text-cream font-medium hover:bg-wine-deep transition-colors text-sm uppercase tracking-wider"
        >
          Back to home
        </Link>
        <LinkButton
          href={whatsAppLink(WA_MESSAGES.generic)}
          target="_blank"
          rel="noopener"
          variant="secondary"
          size="md"
        >
          Message us
        </LinkButton>
      </div>
    </section>
  );
}
