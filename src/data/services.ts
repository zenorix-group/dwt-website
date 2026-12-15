/**
 * Complete service list (27 items) from the company posters.
 * Wording rule: use "assistance" for anything involving a third-party authority.
 * Never promise approvals, timelines, prices or authorisations.
 */

export type ServiceCategory = "travel" | "visa" | "pilgrimage" | "passport" | "documents" | "money";

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  /** One-line plain description for the services index. */
  summary: string;
  /** Text after "Hello DWT, I'd like to enquire about …" in the WhatsApp message. */
  enquiry: string;
}

export interface Category {
  id: ServiceCategory;
  /** Short label for chips and filters. */
  label: string;
  /** Heading on the Services page. */
  title: string;
  /** One-line description on the Services page. Plain, no claims. */
  description: string;
  /** Text after "Hello DWT, I'd like to enquire about …". */
  enquiry: string;
}

export const categories: Category[] = [
  {
    id: "visa",
    label: "Visa",
    title: "Visa & emigration",
    description: "UAE visit visas, visa stamping, Saudi VFS appointments and emigration paperwork.",
    enquiry: "visa and emigration services",
  },
  {
    id: "travel",
    label: "Travel",
    title: "Travel & ticketing",
    description: "Flights, trains and buses booked with you, and tour packages planned around your dates.",
    enquiry: "travel and ticketing",
  },
  {
    id: "pilgrimage",
    label: "Hajj & Umrah",
    title: "Hajj & Umrah",
    description: "Travel arrangements and visa assistance for pilgrims.",
    enquiry: "Hajj and Umrah services",
  },
  {
    id: "passport",
    label: "Passport",
    title: "Passport services",
    description: "New, child, Tatkal and renewal applications, lost or damaged passports, name changes and appointments.",
    enquiry: "passport services",
  },
  {
    id: "documents",
    label: "Documents",
    title: "Documentation",
    description: "PCC appointments, and attestation of educational, marriage, medical and birth certificates.",
    enquiry: "documentation and attestation",
  },
  {
    id: "money",
    label: "Money",
    title: "Money services",
    description: "Money transfer and money exchange. Ask us for details.",
    enquiry: "money transfer and exchange",
  },
];

export const categoryLabel = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<ServiceCategory, string>;

/** Six services previewed on the home page, chosen to show the range across categories. */
export const previewServiceIds = ["visiting-visa", "train", "saudi-vfs", "passport-tatkal", "pcc", "attest-education"];

export const services: Service[] = [
  // Visa & emigration
  { id: "visiting-visa", category: "visa", title: "UAE visit visa", summary: "Help preparing and submitting UAE visit visa applications.", enquiry: "a UAE visit visa" },
  { id: "visa-stamping", category: "visa", title: "Visa stamping", summary: "Support with the visa stamping process.", enquiry: "visa stamping" },
  { id: "saudi-vfs", category: "visa", title: "Saudi VFS appointment assistance", summary: "Help booking your Saudi VFS appointment.", enquiry: "Saudi VFS appointment assistance" },
  { id: "emigration", category: "visa", title: "Emigration services", summary: "Support with emigration paperwork.", enquiry: "emigration services" },

  // Travel & ticketing
  { id: "flights-international", category: "travel", title: "International flight tickets", summary: "Tickets on international routes, one-way or return.", enquiry: "international flight tickets" },
  { id: "flights-domestic", category: "travel", title: "Domestic flight tickets", summary: "Flights within India.", enquiry: "domestic flight tickets" },
  { id: "train", category: "travel", title: "Train tickets", summary: "Rail bookings across India.", enquiry: "train tickets" },
  { id: "bus", category: "travel", title: "Bus tickets", summary: "Intercity bus bookings.", enquiry: "bus tickets" },
  { id: "tour-packages", category: "travel", title: "Tour packages", summary: "Trips planned around your dates and plans.", enquiry: "tour packages" },

  // Hajj & Umrah
  { id: "hajj", category: "pilgrimage", title: "Hajj services", summary: "Arrangements for Hajj travel.", enquiry: "Hajj services" },
  { id: "umrah", category: "pilgrimage", title: "Umrah services", summary: "Arrangements for Umrah travel.", enquiry: "Umrah services" },
  { id: "umrah-visa", category: "pilgrimage", title: "Umrah visa assistance", summary: "Help with your Umrah visa application.", enquiry: "Umrah visa assistance" },

  // Passport
  { id: "passport-appointment", category: "passport", title: "Passport appointment assistance", summary: "Help booking a passport office appointment.", enquiry: "passport appointment assistance" },
  { id: "passport-new", category: "passport", title: "New passport", summary: "Application support for a first passport.", enquiry: "a new passport" },
  { id: "passport-child", category: "passport", title: "Child passport", summary: "Application support for a minor's passport.", enquiry: "a child passport" },
  { id: "passport-tatkal", category: "passport", title: "Tatkal passport", summary: "Application support under the Tatkal scheme.", enquiry: "a Tatkal passport" },
  { id: "passport-lost", category: "passport", title: "Lost or damaged passport", summary: "Help with replacing a lost or damaged passport.", enquiry: "a lost or damaged passport" },
  { id: "passport-renewal", category: "passport", title: "Passport renewal", summary: "Application support for renewals.", enquiry: "passport renewal" },
  { id: "passport-normal", category: "passport", title: "Normal passport services", summary: "Standard passport applications and updates.", enquiry: "normal passport services" },
  { id: "passport-name-change", category: "passport", title: "Name change assistance", summary: "Help updating the name on your passport.", enquiry: "passport name change assistance" },

  // Documentation
  { id: "pcc", category: "documents", title: "PCC appointment assistance", summary: "Help booking a Police Clearance Certificate appointment.", enquiry: "PCC appointment assistance" },
  { id: "attest-education", category: "documents", title: "Educational certificate attestation", summary: "Attestation support for educational certificates.", enquiry: "educational certificate attestation" },
  { id: "attest-marriage", category: "documents", title: "Marriage certificate attestation", summary: "Attestation support for marriage certificates.", enquiry: "marriage certificate attestation" },
  { id: "attest-medical", category: "documents", title: "Medical certificate attestation", summary: "Attestation support for medical certificates.", enquiry: "medical certificate attestation" },
  { id: "attest-birth", category: "documents", title: "Birth certificate attestation", summary: "Attestation support for birth certificates.", enquiry: "birth certificate attestation" },

  // Financial (neutral wording — authorisation not verified)
  { id: "money-transfer", category: "money", title: "Money transfer", summary: "Ask us for details.", enquiry: "money transfer" },
  { id: "money-exchange", category: "money", title: "Money exchange", summary: "Ask us for details.", enquiry: "money exchange" },
];

/** The three services given visual priority in the feature grid. */
export interface FeaturedService {
  id: "flights" | "visa-passport" | "hajj-umrah";
  title: string;
  description: string;
  includes: string[]; // service ids
  enquiry: string;
  image: string; // asset id from ASSET_REQUIREMENTS.md
}

export const featured: FeaturedService[] = [
  {
    id: "visa-passport",
    title: "Visa & passport",
    description: "UAE visit visas, applications, appointments and renewals, with the paperwork checked before it goes in.",
    includes: ["visiting-visa", "visa-stamping", "saudi-vfs", "emigration", "passport-appointment", "passport-new", "passport-child", "passport-tatkal", "passport-lost", "passport-renewal", "passport-normal", "passport-name-change"],
    enquiry: "visa and passport services",
    image: "S-02",
  },
  {
    id: "flights",
    title: "Flight tickets",
    description: "International and domestic flights, booked with you over the phone or on WhatsApp.",
    includes: ["flights-international", "flights-domestic"],
    enquiry: "flight tickets",
    image: "S-01",
  },
  {
    id: "hajj-umrah",
    title: "Hajj & Umrah",
    description: "Travel arrangements and visa assistance for pilgrims.",
    includes: ["hajj", "umrah", "umrah-visa"],
    enquiry: "Hajj and Umrah services",
    image: "S-03",
  },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);
