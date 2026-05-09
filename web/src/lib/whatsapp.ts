import { SALON } from "./salon";

/**
 * Build a wa.me deep-link with a pre-filled, URL-encoded message.
 * Phase 1 booking strategy: no Meta API, just smart deep-links.
 */
export function whatsAppLink(message: string, phoneRaw = SALON.phones.primaryRaw) {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  generic: "Hi Saloni Studio! I'd like to book an appointment.",
  service: (serviceName: string, price: number) =>
    `Hi Saloni Studio! I'd like to book "${serviceName}" (₹${price}). What slots do you have?`,
  bridal: (eventDate?: string, packageName?: string) =>
    `Hi Saloni Studio! I'm interested in your ${packageName ?? "bridal"} package${
      eventDate ? ` for ${eventDate}` : ""
    }. Could we set up a consultation?`,
  callback: (name: string) =>
    `Hi Saloni Studio! This is ${name}. Could someone please call me back to discuss services?`,
};
