import { m } from "motion/react";
import { RevealImage } from "@/components/RevealImage";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { addressLine, company } from "@/data/company";
import { mailtoUrl, telUrl, whatsappUrl, external } from "@/lib/contact";

/**
 * 03 — About. Asymmetric editorial layout: oversized heading, copy offset to the right,
 * a tall portrait image on the left and a smaller landscape image stepping down on the right.
 * Copy is DRAFT pending owner approval. No history, years or statistics.
 * Images: STAND-INS (Unsplash) until A-01 / A-02 are approved.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="container-content">
        <m.p variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="label flex items-center gap-3 text-ink-muted">
          <span className="text-dune-600">01</span>
          <span aria-hidden className="h-px w-8 bg-line" />
          About DWT
        </m.p>

        <m.h2
          id="about-title"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-6 max-w-[14ch] text-h2 text-navy-900 lg:mt-8"
        >
          Making every journey a little simpler.
        </m.h2>

        <div className="mt-14 grid grid-cols-1 gap-y-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-6">
          {/* Tall portrait — left */}
          <RevealImage
            src="/images/about-traveller-800.webp"
            srcSet="/images/about-traveller-800.webp 800w, /images/about-traveller-1600.webp 1600w"
            sizes="(min-width: 1024px) 40vw, 100vw"
            width={1600}
            height={1067}
            alt="A traveller waits by the departure lounge window as a plane takes off"
            position="72% 50%"
            className="aspect-[4/5] lg:col-span-5"
          />

          {/* Right column: copy, then the stepped-down landscape image */}
          <div className="flex flex-col lg:col-span-6 lg:col-start-7 lg:pt-24">
            <m.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="max-w-[34rem] space-y-5 text-body-lg text-ink">
              <p>
                DWT is a travel and documentation office in Mannarkkad. We book flights, trains and buses, and help with
                visas, passports, Hajj and Umrah, and certificate attestation.
              </p>
              <p className="text-ink-muted">
                Bring your question to the office or send it on WhatsApp. We'll tell you what's needed, go through the
                paperwork with you, and let you know what happens next.
              </p>
            </m.div>

            <RevealImage
              src="/images/about-landing-800.webp"
              srcSet="/images/about-landing-800.webp 800w, /images/about-landing-1600.webp 1600w"
              sizes="(min-width: 1024px) 34vw, 100vw"
              width={1600}
              height={1067}
              alt="An aircraft comes in to land at dusk, runway lights on"
              className="mt-14 aspect-[3/2] lg:mt-20 lg:ml-auto lg:w-[82%]"
            />
          </div>
        </div>

        {/* Facts strip — verified information only */}
        <m.dl
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-1 border-t border-line sm:grid-cols-3 lg:mt-24"
        >
          <div className="border-b border-line py-6 sm:border-b-0 sm:pr-8">
            <dt className="label text-ink-muted">Office</dt>
            <dd className="mt-3 text-ink">{addressLine}</dd>
          </div>
          <div className="border-b border-line py-6 sm:border-b-0 sm:border-l sm:px-8">
            <dt className="label text-ink-muted">Call or WhatsApp</dt>
            <dd className="mt-3 flex flex-wrap gap-x-3">
              <a href={telUrl()} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                {company.phones.primary.display}
              </a>
              <a href={whatsappUrl()} {...external} className="text-brand-600 underline decoration-brand-600/30 underline-offset-4 hover:decoration-brand-600">
                WhatsApp
              </a>
            </dd>
          </div>
          <div className="py-6 sm:border-l sm:border-line sm:pl-8">
            <dt className="label text-ink-muted">Email</dt>
            <dd className="mt-3">
              <a href={mailtoUrl("Enquiry from website")} className="break-all text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                {company.email}
              </a>
            </dd>
          </div>
        </m.dl>
      </div>
    </section>
  );
}
