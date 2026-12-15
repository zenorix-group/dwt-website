import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/Button";
import { company } from "@/data/company";
import { external, telUrl, whatsappUrl } from "@/lib/contact";
import { fadeUp, viewportOnce } from "@/lib/motion";

/** 07 — Call to action. Framed cinematic photograph with the site's single parallax (≤40px). */
export function Cta() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const reduced = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-40, 40]);

  return (
    <section aria-labelledby="cta-title" className="p-2 sm:p-3 lg:p-6">
      <div
        ref={ref}
        className="on-dark relative isolate flex min-h-[36rem] items-center overflow-hidden rounded-frame bg-navy-900 text-white lg:min-h-[44rem]"
      >
        <m.img
          src="/images/cta-desert-1280.webp"
          srcSet="/images/cta-desert-1280.webp 1280w, /images/cta-desert-2400.webp 2400w"
          sizes="100vw"
          width={2400}
          height={1600}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ y }}
          className="absolute -inset-y-12 inset-x-0 -z-20 h-[calc(100%+6rem)] w-full object-cover object-[50%_60%]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(10_10_20/0.4)_0%,rgb(10_10_20/0.62)_100%)]" />

        <div aria-hidden className="pattern-gold absolute inset-0 -z-10 opacity-[0.12] [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_100%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-3 border border-white/30 lg:inset-5" />

        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="container-content flex flex-col items-center py-24 text-center"
        >
          <h2 id="cta-title" className="max-w-[13ch] text-display font-semibold">
            Your next journey starts here.
          </h2>
          <div className="mt-12 flex flex-col items-center gap-5">
            <Button
              href={whatsappUrl()}
              {...external}
              tone="light"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
              className="h-16! px-10! text-lg!"
            >
              Enquire on WhatsApp
            </Button>
            <p className="text-white/70">
              or call{" "}
              <a href={telUrl()} className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                {company.phones.primary.display}
              </a>
            </p>
          </div>
        </m.div>
      </div>
    </section>
  );
}
