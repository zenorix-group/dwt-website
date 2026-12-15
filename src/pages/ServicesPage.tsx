import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { ArrowUpRight, ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { categories, services, type Category } from "@/data/services";
import { company } from "@/data/company";
import { external, telUrl, whatsappUrl } from "@/lib/contact";
import { fadeUp, lineReveal, transition, viewportOnce } from "@/lib/motion";

/** Highlights the category currently being read, for the sticky index. */
function useActiveCategory() {
  const [active, setActive] = useState<string>(categories[0].id);
  useEffect(() => {
    const update = () => {
      // The active category is the last one whose top has passed the sticky bar (+ a little).
      const line = 280;
      let current = categories[0].id;
      for (const c of categories) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) current = c.id;
      }
      setActive(current);
    };
    // Six getBoundingClientRect calls per scroll event: cheap enough to run directly.
    const onScroll = update;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return active;
}

const categoryImage: Record<string, { src: string; srcSet: string; position?: string }> = {
  travel: img("card-wing", 640, 960),
  visa: img("svc-visa", 800, 1600, "70% 50%"),
  pilgrimage: img("svc-hajj", 800, 1600),
  passport: img("card-application", 640, 960),
  documents: img("card-paperwork", 640, 960),
  money: img("card-currency", 640, 960),
};
function img(key: string, s: number, l: number, position?: string) {
  return { src: `/images/${key}-${s}.webp`, srcSet: `/images/${key}-${s}.webp ${s}w, /images/${key}-${l}.webp ${l}w`, position };
}

function CategorySection({ category, index }: { category: Category; index: number }) {
  const items = services.filter((s) => s.category === category.id);
  const pic = categoryImage[category.id] ?? categoryImage.visa;
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");
  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className={`scroll-mt-32 py-16 lg:py-24 ${flip ? "bg-white" : ""}`}
    >
      <div className="container-content grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Category visual — sticky on desktop, alternating sides */}
        <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="on-dark relative isolate overflow-hidden rounded-img bg-navy-900 text-white lg:sticky lg:top-40"
          >
            <img
              src={pic.src}
              srcSet={pic.srcSet}
              sizes="(min-width: 1024px) 38vw, 92vw"
              width={960}
              height={720}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ objectPosition: pic.position }}
              className="absolute inset-0 -z-20 size-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_22_56/0.92)_0%,rgb(18_22_56/0.3)_55%,rgb(18_22_56/0.55)_100%)]" />
            <div className="flex aspect-[4/3] flex-col justify-between p-6 sm:aspect-[16/10] sm:p-8 lg:aspect-[4/5]">
              <div className="flex items-center justify-between">
                <span className="label text-white/80">{category.label}</span>
                <span className="text-sm tabular-nums text-white/70">
                  {items.length} {items.length === 1 ? "service" : "services"}
                </span>
              </div>
              <div>
                <span aria-hidden className="block text-[4.5rem] leading-none font-semibold text-dune-400/90 lg:text-[6rem]">
                  {num}
                </span>
                <h2 id={`${category.id}-title`} className="mt-3 text-h3 lg:text-[2.5rem] lg:leading-tight">
                  {category.title}
                </h2>
              </div>
            </div>
          </m.div>
        </div>

        {/* Intro + service list */}
        <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""} lg:pt-4`}>
          <m.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
            <p className="max-w-lg text-body-lg text-ink">{category.description}</p>
            <a
              href={whatsappUrl(category.enquiry)}
              {...external}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
            >
              <span className="underline decoration-brand-600/30 underline-offset-4 group-hover:decoration-brand-600">
                Ask about {category.enquiry}
              </span>
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </a>
          </m.div>

          <ul className="mt-10 border-t border-line">
            {items.map((s, i) => (
              <m.li
                key={s.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...transition.base, delay: i * 0.04 }}
                className="border-b border-line"
              >
                <a
                  href={whatsappUrl(s.enquiry)}
                  {...external}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 transition-colors sm:grid-cols-[3.5rem_1fr_auto] sm:py-7"
                >
                  <span className="self-start pt-1 text-sm tabular-nums text-dune-600">
                    {String(services.indexOf(s) + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xl font-medium text-navy-900 transition-colors group-hover:text-brand-600 sm:text-2xl">
                      {s.title}
                    </span>
                    <span className="mt-1.5 block text-ink-muted">{s.summary}</span>
                  </span>
                  <span data-group className="btn-fill flex size-11 items-center justify-center rounded-full border border-line text-navy-900 transition-colors duration-300 group-hover:border-[#25D366] [--fill:#25D366] [--fill-text:#fff]">
                    <WhatsAppIcon className="size-4" color="currentColor" />
                    <span className="sr-only">Enquire on WhatsApp</span>
                  </span>
                </a>
              </m.li>
            ))}
          </ul>
        </div>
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
      {categories.map((c, i) => (
        <CategorySection key={c.id} category={c} index={i} />
      ))}
      <div className="container-content pb-16 lg:pb-24">
        <p className="max-w-2xl border-t border-line pt-8 text-sm text-ink-muted">
          We help you prepare and submit applications. Visas, passports, certificates and appointment slots are issued by
          the relevant authorities, and decisions and timelines are theirs.
        </p>
      </div>
    </>
  );
}
