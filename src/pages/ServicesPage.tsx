import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { ArrowUpRight, ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { categories, services, type Category } from "@/data/services";
import { company } from "@/data/company";
import { external, telUrl, whatsappUrl } from "@/lib/contact";
import { fadeUp, lineReveal, transition, viewportOnce } from "@/lib/motion";

/** Highlights the category currently being read, for the sticky index. */
function useActiveCategory() {
  const [active, setActive] = useState<string>(categories[0].id);
  useEffect(() => {
    const els = categories.map((c) => document.getElementById(c.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function CategorySection({ category, index }: { category: Category; index: number }) {
  const items = services.filter((s) => s.category === category.id);
  return (
    <section id={category.id} aria-labelledby={`${category.id}-title`} className="scroll-mt-36 border-t border-line py-16 first:border-t-0 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Category intro — sticky beside its cards on desktop */}
        <div className="lg:col-span-4">
          <m.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="lg:sticky lg:top-40">
            <p className="label flex items-center gap-3 text-ink-muted">
              <span className="text-dune-600">{String(index + 1).padStart(2, "0")}</span>
              <span aria-hidden className="h-px w-8 bg-line" />
              {items.length} {items.length === 1 ? "service" : "services"}
            </p>
            <h2 id={`${category.id}-title`} className="mt-5 text-h3 text-navy-900 lg:text-[2.5rem] lg:leading-tight">
              {category.title}
            </h2>
            <p className="mt-4 max-w-sm text-ink-muted">{category.description}</p>
            <a
              href={whatsappUrl(category.enquiry)}
              {...external}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
            >
              <span className="underline decoration-brand-600/30 underline-offset-4 group-hover:decoration-brand-600">
                Ask about {category.enquiry}
              </span>
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </a>
          </m.div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:gap-6">
          {items.map((s, i) => (
            <m.li
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...transition.base, delay: (i % 2) * 0.06 }}
            >
              <ServiceCard service={s} n={services.indexOf(s) + 1} />
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * /services/ — full service catalogue.
 * Navy page header (nav overlays it), sticky category index, then one section per category:
 * sticky intro on the left, photo cards on the right.
 */
export function ServicesPage() {
  const active = useActiveCategory();
  const bar = useRef<HTMLUListElement>(null);
  // Keep the current category visible in the horizontally scrolling bar on small screens.
  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    const list = bar.current;
    if (el && list) list.scrollTo({ left: el.offsetLeft - 12, behavior: "smooth" });
  }, [active]);

  return (
    <>
      {/* Page header */}
      <header id="services" className="p-2 sm:p-3 lg:p-6">
        <div className="on-dark relative isolate overflow-hidden rounded-frame bg-navy-900 text-white">
          <img
            src="/images/svc-flights-800.webp"
            srcSet="/images/svc-flights-800.webp 800w, /images/svc-flights-1600.webp 1600w"
            sizes="100vw"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-20 size-full object-cover object-[50%_35%] opacity-35"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(18_22_56/0.95)_0%,rgb(18_22_56/0.75)_55%,rgb(18_22_56/0.45)_100%)]" />

          <div className="container-content pt-36 pb-14 lg:px-14 lg:pt-44 lg:pb-20">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-white/60">
                <li>
                  <a href="/" className="transition-colors hover:text-white">
                    Home
                  </a>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" strokeWidth={1.5} />
                </li>
                <li aria-current="page" className="text-white">
                  Services
                </li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
              <h1 className="text-display font-semibold lg:col-span-7" aria-label="Our services.">
                <span aria-hidden className="block overflow-hidden pb-[0.06em]">
                  <m.span className="block" variants={lineReveal} initial="hidden" animate="show" custom={1}>
                    Our services.
                  </m.span>
                </span>
              </h1>
              <m.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...transition.base, delay: 0.4 }}
                className="lg:col-span-5 lg:pb-3"
              >
                <p className="max-w-md text-body-lg text-white/80">
                  {services.length} services across travel, visas, passports, pilgrimage, documents and money. Every one
                  starts with a message or a call.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={whatsappUrl()} {...external} tone="light" icon={<WhatsAppIcon className="size-4" />}>
                    Enquire on WhatsApp
                  </Button>
                  <Button href={telUrl()} tone="outline-light" icon={<Phone className="size-4" strokeWidth={1.75} />}>
                    {company.phones.primary.display}
                  </Button>
                </div>
              </m.div>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky category index */}
      <div className="sticky top-[4.5rem] z-40 border-b border-line bg-paper">
        <nav aria-label="Service categories" className="container-content">
          <ul ref={bar} className="-mx-3 flex gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => {
              const on = active === c.id;
              const count = services.filter((s) => s.category === c.id).length;
              return (
                <li key={c.id} className="shrink-0">
                  <a
                    href={`#${c.id}`}
                    aria-current={on ? "true" : undefined}
                    className={`relative flex items-center gap-2 px-3 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                      on ? "text-navy-900" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {c.label}
                    <span className={`text-xs tabular-nums ${on ? "text-dune-600" : "text-ink-muted/70"}`}>{count}</span>
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-brand-600 transition-transform duration-300 ease-out-expo ${on ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Categories */}
      <div className="container-content pb-16 lg:pb-24">
        {categories.map((c, i) => (
          <CategorySection key={c.id} category={c} index={i} />
        ))}

        <p className="max-w-2xl border-t border-line pt-8 text-sm text-ink-muted">
          We help you prepare and submit applications. Visas, passports, certificates and appointment slots are issued by
          the relevant authorities, and decisions and timelines are theirs.
        </p>
      </div>
    </>
  );
}
