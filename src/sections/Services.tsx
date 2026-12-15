import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionLabel } from "@/components/SectionLabel";
import { Button } from "@/components/Button";
import { featured, previewServiceIds, services, serviceById, type FeaturedService } from "@/data/services";
import { external, whatsappUrl } from "@/lib/contact";
import { fadeUp, transition, viewportOnce } from "@/lib/motion";

/** Stand-in images per featured tile (see ASSET_REQUIREMENTS licence log). */
const tileImages: Record<FeaturedService["id"], { base: string; alt: string; position?: string }> = {
  flights: { base: "svc-flights", alt: "A passenger jet climbs overhead against a dusk sky", position: "50% 40%" },
  "visa-passport": { base: "svc-visa", alt: "A desk globe in a warmly lit room" , position: "65% 50%" },
  "hajj-umrah": { base: "svc-hajj", alt: "Minarets and the green dome of the Prophet's Mosque in Madinah at dusk", position: "60% 50%" },
};

function FeatureTile({ item, index, className }: { item: FeaturedService; index: number; className: string }) {
  const img = tileImages[item.id];
  const names = item.includes.map((id) => serviceById(id)?.title).filter(Boolean) as string[];
  const shown = names.slice(0, 4);
  const more = names.length - shown.length;

  return (
    <m.article
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`on-dark group relative isolate flex flex-col justify-end overflow-hidden rounded-img bg-navy-900 text-white ${className}`}
    >
      <m.img
        src={`/images/${img.base}-800.webp`}
        srcSet={`/images/${img.base}-800.webp 800w, /images/${img.base}-1600.webp 1600w`}
        sizes="(min-width: 1024px) 55vw, 100vw"
        width={1600}
        height={1067}
        alt={img.alt}
        loading="lazy"
        decoding="async"
        variants={{ hidden: { scale: 1.08 }, show: { scale: 1, transition: { ...transition.slow, duration: 1.4 } } }}
        style={{ objectPosition: img.position }}
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]!"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_22_56/0.92)_0%,rgb(18_22_56/0.6)_45%,rgb(18_22_56/0.1)_80%)]"
      />
      <m.div
        aria-hidden
        variants={{ hidden: { scaleY: 1 }, show: { scaleY: 0, transition: transition.slow } }}
        className="absolute inset-0 z-10 origin-top bg-paper"
      />

      <div className="flex flex-col gap-5 p-6 sm:p-8 lg:p-10">
        <span className="label text-dune-400">0{index + 1}</span>
        <h3 className="text-h3 font-semibold">{item.title}</h3>
        <p className="max-w-md text-white/80">{item.description}</p>
        <p className="max-w-lg text-sm text-white/60">
          {shown.join(" · ")}
          {more > 0 && <> · and {more} more</>}
        </p>
        <div>
          <Button
            href={whatsappUrl(item.enquiry)}
            {...external}
            tone="light"
            icon={<WhatsAppIcon className="size-4" />}
            aria-label={`Enquire on WhatsApp about ${item.title.toLowerCase()}`}
          >
            Enquire on WhatsApp
          </Button>
        </div>
      </div>
    </m.article>
  );
}

const preview = previewServiceIds.map((id) => serviceById(id)!).filter(Boolean);

/**
 * 04 — Services (home page).
 * Tier 1: asymmetric photographic trio (Flights large, Visa & Passport and Hajj & Umrah stacked).
 * Tier 2: six photo cards across categories, then a link to the full Services page (/services/).
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-white">
      <div className="container-content">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="02">Services</SectionLabel>
            <m.h2
              id="services-title"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-6 max-w-[16ch] text-h2 text-navy-900 lg:mt-8"
            >
              Tickets, visas, passports and the papers in between.
            </m.h2>
          </div>
          <m.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="max-w-md text-body-lg text-ink-muted lg:col-span-4 lg:col-start-9 lg:pb-2"
          >
            Start with the three things people ask us about most, or browse all {services.length} services.
          </m.p>
        </div>

        {/* Tier 1 — feature trio */}
        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
          <FeatureTile item={featured[0]} index={0} className="min-h-[30rem] lg:col-span-7 lg:row-span-2 lg:min-h-[48rem]" />
          <FeatureTile item={featured[1]} index={1} className="min-h-[26rem] lg:col-span-5 lg:min-h-0" />
          <FeatureTile item={featured[2]} index={2} className="min-h-[26rem] lg:col-span-5 lg:min-h-0" />
        </div>

        {/* Tier 2 — preview cards + link to the full page */}
        <div className="mt-24 lg:mt-32">
          <div className="flex flex-col gap-6 border-b border-ink/80 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-h3 text-navy-900">More of what we do</h3>
              <p className="mt-2 max-w-md text-ink-muted">A few of our other services. Pick one to start a WhatsApp enquiry.</p>
            </div>
            <a
              href="/services/"
              className="group hidden items-center gap-2 text-[0.9375rem] font-semibold text-brand-600 sm:inline-flex"
            >
              <span className="underline decoration-brand-600/30 underline-offset-4 group-hover:decoration-brand-600">
                All {services.length} services
              </span>
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
            </a>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
            {preview.map((s, i) => (
              <m.li
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...transition.base, delay: (i % 3) * 0.06 }}
              >
                <ServiceCard service={s} n={services.indexOf(s) + 1} />
              </m.li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <a
              href="/services/"
              className="btn-fill group inline-flex h-14 items-center gap-3 rounded-full bg-navy-900 px-8 text-base font-semibold text-white [--fill:var(--color-brand-600)] [--fill-text:#fff]"
            >
              View all services
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
            </a>
            <p className="text-sm text-ink-muted">Travel, visas, passports, Hajj &amp; Umrah, documents and money services.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
