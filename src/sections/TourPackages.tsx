import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { m } from "motion/react";
import { SectionLabel } from "@/components/SectionLabel";
import { RevealImage } from "@/components/RevealImage";
import { Button } from "@/components/Button";
import { packages } from "@/data/packages";
import { external, whatsappUrl } from "@/lib/contact";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * 05 — Tour Packages. Navy band, enquiry-led.
 * Mood images are deliberately unlabelled: no destinations, prices or itineraries
 * are published until DWT supplies real packages (src/data/packages.ts).
 */
export function TourPackages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="on-dark section-y relative isolate overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="pattern-gold absolute inset-0 -z-10 opacity-[0.07] [mask-image:linear-gradient(to_right,black,transparent_70%)]" />
      <div className="container-content grid gap-16 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-6">
        {/* Copy */}
        <div className="flex flex-col lg:col-span-5 lg:py-10">
          <SectionLabel index="03" dark>
            Tour Packages
          </SectionLabel>
          <m.h2
            id="packages-title"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-6 max-w-[12ch] text-h2 lg:mt-8"
          >
            Tour packages, planned with you.
          </m.h2>
          <m.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-8 max-w-md space-y-5 text-body-lg text-white/75">
            <p>Tell us where you'd like to go, when, and who's travelling. We'll put the trip together around that.</p>
          </m.div>
          <m.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-10 lg:mt-auto lg:pt-16">
            <Button
              href={whatsappUrl("a tour package")}
              {...external}
              tone="light"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
            >
              Plan a trip on WhatsApp
            </Button>
          </m.div>
        </div>

        {/* Mosaic: tall left, two stepped panels right */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7 lg:gap-6">
          <RevealImage
            src="/images/tour-burj-800.webp"
            srcSet="/images/tour-burj-800.webp 800w, /images/tour-burj-1600.webp 1600w"
            sizes="(min-width: 1024px) 28vw, 50vw"
            width={1600}
            height={2400}
            alt="Aerial view of a sail-shaped hotel on its own island off a turquoise coast"
            position="50% 45%"
            cover="bg-navy-900"
            className="row-span-2 aspect-[3/5] sm:aspect-[3/4.4]"
          />
          <RevealImage
            src="/images/tour-resort-800.webp"
            srcSet="/images/tour-resort-800.webp 800w, /images/tour-resort-1600.webp 1600w"
            sizes="(min-width: 1024px) 28vw, 50vw"
            width={1600}
            height={1067}
            alt="A turquoise resort pool surrounded by palms and green hills"
            cover="bg-navy-900"
            className="mt-12 aspect-[4/5] lg:mt-20"
          />
          <RevealImage
            src="/images/tour-mosque-800.webp"
            srcSet="/images/tour-mosque-800.webp 800w, /images/tour-mosque-1600.webp 1600w"
            sizes="(min-width: 1024px) 28vw, 50vw"
            width={1600}
            height={1200}
            alt="A grand white mosque lit at dusk, reflected in still water"
            position="50% 50%"
            cover="bg-navy-900"
            className="aspect-[4/3]"
          />
        </div>

        {/* Real packages — rendered only once supplied */}
        {packages.length > 0 && (
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-12 lg:mt-16 lg:grid-cols-3">
            {packages.map((p) => (
              <li key={p.id} className="border-t border-line-dark pt-6">
                <img src={p.image.src} alt={p.image.alt} loading="lazy" className="aspect-[4/3] w-full rounded-img object-cover" />
                <h3 className="mt-5 text-h3">{p.title}</h3>
                <p className="mt-1 text-white/60">
                  {p.destination}
                  {p.duration && ` · ${p.duration}`}
                </p>
                <p className="mt-3 text-white/80">{p.summary}</p>
                {p.priceNote && <p className="mt-3 text-sm text-dune-400">{p.priceNote}</p>}
                <a href={whatsappUrl(`the ${p.title} package`)} {...external} className="mt-5 inline-block font-semibold underline underline-offset-4">
                  Enquire about this package
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
