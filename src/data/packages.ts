/**
 * Tour packages. Intentionally EMPTY.
 * Only add real packages supplied by DWT. Never invent destinations,
 * itineraries, availability, prices or discounts.
 * While empty, the Tour Packages section renders its enquiry-led layout.
 */

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  duration?: string; // e.g. "5 days / 4 nights" — only as supplied
  summary: string;
  inclusions?: string[];
  image: { src: string; alt: string };
  /** Only if the owner explicitly supplies and approves pricing. */
  priceNote?: string;
}

export const packages: TourPackage[] = [];
