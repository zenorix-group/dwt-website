/**
 * FAQ — DRAFT COPY, pending owner approval (see TASKS.md open items).
 * Rules: procedural, no fees, no timelines, no approval promises.
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    id: "flights",
    question: "How do I enquire about a flight ticket?",
    answer:
      "Send us your route, travel dates and the number of passengers on WhatsApp, or call the office. We'll share the available options and book once you confirm.",
  },
  {
    id: "saudi-vfs",
    question: "Can you help me get a Saudi VFS appointment?",
    answer:
      "Yes. We help book appointments for Saudi visa processing through VFS. Message us with your visa type and passport details and we'll tell you what to bring. Appointment availability is set by VFS, not by us.",
  },
  {
    id: "passport",
    question: "Which passport services do you help with?",
    answer:
      "New and child passports, renewals, Tatkal applications, lost or damaged passports, name changes and appointment booking. We help prepare your application; the passport itself is issued by the Passport Seva authorities.",
  },
  {
    id: "umrah-visa",
    question: "How does Umrah visa assistance work?",
    answer:
      "Share your travel plans and passport details with us. We'll explain the documents needed for your case and help with the application. Visa decisions are made by the issuing authority.",
  },
  {
    id: "attestation",
    question: "Which certificates can you help attest?",
    answer:
      "Educational, marriage, medical and birth certificates. Requirements depend on the certificate and the country it's for, so tell us both and we'll confirm the steps.",
  },
  {
    id: "contact",
    question: "How do I contact DWT?",
    answer:
      "WhatsApp us on +91 99618 56581, call +91 85906 69614, email desertworld1310@gmail.com, or visit us at Welcome Plaza, Nellipuzha, Mannarkkad.",
  },
];
