import { m } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/Button";
import { ease, lineReveal, transition } from "@/lib/motion";

const headline = ["The world is", "closer than", "you think."];

/**
 * 02 — Hero. Inset cinematic photograph inside an off-white frame,
 * navigation overlaid, headline anchored bottom-left.
 * Image: STAND-IN (Unsplash, see ASSET_REQUIREMENTS licence log) until H-01 is approved.
 */
export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="p-2 sm:p-3 lg:p-6">
      <div className="on-dark relative isolate flex min-h-[calc(100svh-1rem)] overflow-hidden rounded-frame bg-navy-900 text-white sm:min-h-[calc(100svh-1.5rem)] lg:min-h-[calc(100svh-3rem)]">
        {/* Photograph */}
        <picture>
          {/* Art-directed portrait crop (H-02) for phones keeps the wing in frame. */}
          <source media="(max-width: 767px)" srcSet="/images/hero-portrait-900.webp" width={900} height={1200} />
          <m.img
            src="/images/hero-1280.webp"
            srcSet="/images/hero-1280.webp 1280w, /images/hero-2400.webp 2400w"
            sizes="100vw"
            width={2400}
            height={1594}
            alt=""
            fetchPriority="high"
            decoding="async"
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease }}
            className="absolute inset-0 -z-20 size-full object-cover object-center md:object-[62%_50%]"
          />
        </picture>

        {/* Legibility: one navy wash from the lower-left, plus a light top band for the nav. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_22_56/0.88)_0%,rgb(18_22_56/0.55)_38%,rgb(18_22_56/0)_72%),linear-gradient(to_right,rgb(18_22_56/0.45)_0%,rgb(18_22_56/0)_60%),linear-gradient(to_bottom,rgb(18_22_56/0.35)_0%,rgb(18_22_56/0)_22%)]"
        />

        <div className="container-content flex flex-col justify-end pt-32 pb-8 lg:px-14 lg:pb-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <m.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ ...transition.base, delay: 0.2 }}
                className="label mb-6 text-white/70 lg:mb-8"
              >
                Travel &amp; documentation · Mannarkkad, Kerala
              </m.p>

              <h1 id="hero-title" aria-label={headline.join(" ")} className="text-display font-semibold">
                {headline.map((line, i) => (
                  <span key={line} aria-hidden className="block overflow-hidden pb-[0.06em]">
                    <m.span
                      className="block"
                      variants={lineReveal}
                      initial="hidden"
                      animate="show"
                      custom={i + 2}
                    >
                      {line}
                    </m.span>
                  </span>
                ))}
              </h1>
            </div>

            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition.base, delay: 0.75 }}
              className="lg:col-span-4 lg:pb-3"
            >
              <p className="max-w-sm text-body-lg text-white/85">
                Flights, visas, sacred journeys and everything in between.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button href="#services" tone="light" icon={<ArrowDown className="size-4" strokeWidth={1.75} />}>
                  Explore Our Services
                </Button>
                <Button href="#contact" tone="outline-light" icon={false}>
                  Get in Touch
                </Button>
              </div>
            </m.div>
          </div>

          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...transition.base, delay: 1.1 }}
            className="mt-12 hidden items-center justify-between border-t border-line-dark pt-5 text-sm text-white/60 lg:flex"
          >
            <span>Welcome Plaza, Nellipuzha, Mannarkkad</span>
            <a href="#about" className="inline-flex items-center gap-2 transition-colors hover:text-white">
              Scroll <ArrowDown aria-hidden className="size-3.5" strokeWidth={1.5} />
            </a>
          </m.div>
        </div>
      </div>
    </section>
  );
}
