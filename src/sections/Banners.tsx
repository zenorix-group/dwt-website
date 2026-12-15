import { m } from "motion/react";
import { Button } from "@/components/Button";
import { RevealImage } from "@/components/RevealImage";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { external, whatsappUrl } from "@/lib/contact";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Home-page banners (owner request, 2026-12-15). Copy uses assistance language only:
 * no approvals, timelines, prices or offers. Photos are Unsplash stand-ins (licence log).
 */

const reveal = { variants: fadeUp, initial: "hidden", whileInView: "show", viewport: viewportOnce } as const;

const steps = [
  "Message us on WhatsApp with your travel plans.",
  "Share the documents we ask for.",
  "We help you prepare and submit your application.",
];

/** Banner 1: half text, half photo, directly under the hero. */
export function UaeBanner() {
  return (
    <section aria-labelledby="uae-banner-title" className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center px-[max(1.5rem,calc((100vw-82.5rem)/2+1.5rem))] py-16 sm:py-20 lg:py-28 lg:pr-16 xl:pr-24">
          <m.h2 {...reveal} id="uae-banner-title" className="max-w-[14ch] text-h2 font-semibold text-brand-600">
            Planning a trip to the UAE?
          </m.h2>
          <m.p {...reveal} className="mt-6 max-w-md text-body-lg text-navy-900/80">
            Tell us your plans on WhatsApp. We will help you prepare and submit your UAE visit visa application.
          </m.p>

          <m.ol {...reveal} className="mt-10 max-w-md divide-y divide-line border-y border-line">
            {steps.map((step, i) => (
              <li key={step} className="flex items-baseline gap-5 py-4">
                <span className="label text-dune-600">0{i + 1}</span>
                <span className="text-navy-900">{step}</span>
              </li>
            ))}
          </m.ol>

          <m.div {...reveal} className="mt-10">
            <Button
              href={whatsappUrl("a UAE visit visa")}
              {...external}
              tone="brand"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
              aria-label="Enquire on WhatsApp about a UAE visit visa"
            >
              Enquire Now
            </Button>
          </m.div>
        </div>

        <RevealImage
          src="/images/banner-uae-800.webp"
          srcSet="/images/banner-uae-800.webp 800w, /images/banner-uae-1600.webp 1600w"
          sizes="(min-width: 1024px) 50vw, 100vw"
          width={1600}
          height={2000}
          alt="Dubai's skyline and the Burj Khalifa at dusk above a web of highways"
          cover="bg-white"
          position="50% 30%"
          className="aspect-[4/3] rounded-none lg:aspect-auto lg:min-h-[44rem]"
        />
      </div>
    </section>
  );
}

/** Banner 2: full-width photograph with text over it. */
export function PilgrimBanner() {
  return (
    <section
      aria-labelledby="pilgrim-banner-title"
      className="on-dark relative isolate flex min-h-[34rem] items-end overflow-hidden bg-navy-900 text-white lg:min-h-[42rem]"
    >
      <img
        src="/images/banner-pilgrim-1280.webp"
        srcSet="/images/banner-pilgrim-1280.webp 1280w, /images/banner-pilgrim-2400.webp 2400w"
        sizes="100vw"
        width={2400}
        height={1200}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[50%_45%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(10_10_20/0.8)_0%,rgb(10_10_20/0.35)_55%,rgb(10_10_20/0.1)_100%),linear-gradient(to_right,rgb(10_10_20/0.55)_0%,rgb(10_10_20/0)_65%)]"
      />
      <div className="container-content py-16 lg:px-14 lg:py-24">
        <m.h2 {...reveal} id="pilgrim-banner-title" className="max-w-[16ch] text-h2 font-semibold">
          Hajj and Umrah, planned with you.
        </m.h2>
        <m.p {...reveal} className="mt-6 max-w-lg text-body-lg text-white/85">
          Travel arrangements and visa assistance for pilgrims. Talk to us on WhatsApp and we will take it from there.
        </m.p>
        <m.div {...reveal} className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-start">
          <Button
            href={whatsappUrl("Hajj and Umrah services")}
            {...external}
            tone="light"
            icon={<WhatsAppIcon className="size-4" />}
            aria-label="Enquire on WhatsApp about Hajj and Umrah services"
          >
            Enquire Now
          </Button>
          <Button href="/services/" tone="outline-light" icon={false}>
            See all services
          </Button>
        </m.div>
      </div>
    </section>
  );
}

const docs = ["Passport: new, child, Tatkal and renewal", "Passport appointments and name changes", "PCC appointment assistance", "Educational, marriage, medical and birth certificate attestation"];

/** Banner 3: half photo, half text on a light background. */
export function DocumentsBanner() {
  return (
    <section aria-labelledby="docs-banner-title" className="bg-white">
      <div className="grid lg:grid-cols-2">
        <RevealImage
          src="/images/banner-docs-800.webp"
          srcSet="/images/banner-docs-800.webp 800w, /images/banner-docs-1600.webp 1600w"
          sizes="(min-width: 1024px) 50vw, 100vw"
          width={1600}
          height={2000}
          alt="Hands completing a form at a desk"
          cover="bg-white"
          position="50% 40%"
          className="aspect-[4/3] rounded-none lg:aspect-auto lg:min-h-[40rem]"
        />
        <div className="flex flex-col justify-center px-[max(1.5rem,calc((100vw-82.5rem)/2+1.5rem))] py-16 sm:py-20 lg:py-28 lg:pl-16 xl:pl-24">
          <m.h2 {...reveal} id="docs-banner-title" className="max-w-[15ch] text-h2 font-semibold text-navy-900">
            Passports and paperwork, step by step.
          </m.h2>
          <m.p {...reveal} className="mt-6 max-w-md text-body-lg text-ink-muted">
            Send us your questions on WhatsApp and we will tell you what to bring and help you through the process.
          </m.p>
          <m.ul {...reveal} className="mt-8 max-w-md divide-y divide-line border-y border-line">
            {docs.map((d) => (
              <li key={d} className="py-3.5 text-ink">
                {d}
              </li>
            ))}
          </m.ul>
          <m.div {...reveal} className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-start">
            <Button
              href={whatsappUrl("passport and document services")}
              {...external}
              tone="brand"
              icon={<WhatsAppIcon className="size-4" />}
              aria-label="Enquire on WhatsApp about passport and document services"
            >
              Ask on WhatsApp
            </Button>
            <Button href="/services/" tone="outline-dark" icon={false}>
              See all services
            </Button>
          </m.div>
        </div>
      </div>
    </section>
  );
}
