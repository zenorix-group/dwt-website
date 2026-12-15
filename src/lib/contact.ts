import { company } from "@/data/company";

const GREETING = "Hello DWT, I'd like to enquire about";

/** WhatsApp click-to-chat link with an optional prefilled message. */
export function whatsappUrl(topic?: string, e164: string = company.whatsapp.e164): string {
  const base = `https://wa.me/${e164}`;
  const text = topic ? `${GREETING} ${topic}.` : "Hello DWT, I have an enquiry.";
  return `${base}?text=${encodeURIComponent(text)}`;
}

/** tel: link. Defaults to the primary (verified) number. */
export function telUrl(e164: string = company.phones.primary.e164): string {
  return `tel:+${e164}`;
}

/** mailto: link with optional subject. */
export function mailtoUrl(subject?: string): string {
  const base = `mailto:${company.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

/** Shared attributes for links that leave the site. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
