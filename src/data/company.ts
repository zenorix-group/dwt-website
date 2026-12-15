/**
 * Canonical company data. Source of truth: company posters + project brief.
 * Anything with `verified: false` must NOT be rendered or put in structured data.
 */

export interface Phone {
  display: string;
  e164: string; // digits only with country code, no "+"
  verified: boolean;
  note?: string;
}

export const company = {
  name: "Desert World Travel and Tourism",
  shortName: "DWT",
  email: "desertworld1310@gmail.com",

  address: {
    building: "Welcome Plaza",
    locality: "Nellipuzha",
    city: "Mannarkkad",
    region: "Kerala",
    country: "India",
    countryCode: "IN",
  },

  phones: {
    primary: {
      display: "+91 85906 69614",
      e164: "918590669614",
      verified: true,
    },
    secondary: [
      {
        display: "+91 90741 19311",
        e164: "919074119311",
        verified: false,
        note: "Appears on 4 posters. Awaiting owner confirmation.",
      },
      {
        display: "+91 81291 63713",
        e164: "918129163713",
        verified: false,
        note: "Appears on 3 posters. Awaiting owner confirmation.",
      },
    ] satisfies Phone[],
  },

  /** WhatsApp number. Confirmed by owner (separate from the primary phone line). */
  whatsapp: {
    display: "+91 99618 56581",
    e164: "919961856581",
    verified: true,
  },

  /** Second WhatsApp number. Supplied by the owner on 2026-12-15 for WhatsApp use only (not published as a call line). */
  whatsappSecondary: {
    display: "+91 81291 63713",
    e164: "918129163713",
    verified: true,
  },

  /** Google Maps link. Missing — leave null until supplied and verified. */
  mapUrl: null as string | null,

  /** Production URL. Missing — set when the domain is known. */
  siteUrl: null as string | null,
} as const;

export const addressLine = (() => {
  const a = company.address;
  return `${a.building}, ${a.locality}, ${a.city}, ${a.region}, ${a.country}`;
})();

export const verifiedSecondaryPhones = company.phones.secondary.filter((p) => p.verified);
