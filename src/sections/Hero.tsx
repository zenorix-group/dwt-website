import { useEffect, useState } from "react";
import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/Button";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { external, whatsappUrl } from "@/lib/contact";

const SLIDE_MS = 6500;

interface Slide {
  id: string;
  label: string;
  eyebrow: string;
  headline: string[];
  body: string;
  primary: { label: string; href: string; whatsapp?: boolean; aria: string };
  secondary: { label: string; href: string };
  image: {
    src: string;
    srcSet?: string;
    portrait?: { src: string; width: number; height: number };
    width: number;
    height: number;
    position: string;
  };
}

/**
 * Banner slides. Slide 1 leads with the UAE visit visa (owner request, 2026-12-15).
 * Copy uses assistance language only: no approvals, timelines, fees or authority claims.
 * Images are Unsplash stand-ins (see ASSET_REQUIREMENTS licence log).
 */
const slides: Slide[] = [
  {
    id: "uae",
    label: "UAE visit visa",
    eyebrow: "Visa assistance · Mannarkkad, Kerala",
    headline: ["UAE visit", "visa assistance."],
    body: "We help you prepare and submit your UAE visit visa application. Message us on WhatsApp to get started.",
    primary: {
      label: "Enquire Now",
      href: whatsappUrl("a UAE visit visa"),
      whatsapp: true,
      aria: "Enquire on WhatsApp about a UAE visit visa",
    },
    secondary: { label: "Explore Our Services", href: "#services" },
    image: {
      src: "/images/uae-1280.webp",
      srcSet: "/images/uae-1280.webp 1280w, /images/uae-2400.webp 2400w",
      portrait: { src: "/images/uae-portrait-900.webp", width: 900, height: 1200 },
      width: 2400,
      height: 1600,
      position: "50% 50%",
    },
  },
  {
    id: "world",
    label: "Flights & travel",
    eyebrow: "Travel & documentation · Mannarkkad, Kerala",
    headline: ["The world is", "closer than", "you think."],
    body: "Flights, visas, passports, sacred journeys and everything in between.",
    primary: { label: "Explore Our Services", href: "#services", aria: "Explore our services" },
    secondary: { label: "Get in Touch", href: "#contact" },
    image: {
      src: "/images/hero-1280.webp",
      srcSet: "/images/hero-1280.webp 1280w, /images/hero-2400.webp 2400w",
      portrait: { src: "/images/hero-portrait-900.webp", width: 900, height: 1200 },
      width: 2400,
      height: 1594,
      position: "62% 50%",
    },
  },
  {
    id: "pilgrimage",
    label: "Hajj & Umrah",
    eyebrow: "Pilgrim travel · Mannarkkad, Kerala",
    headline: ["Hajj & Umrah,", "arranged", "with you."],
    body: "Travel arrangements and visa assistance for pilgrims.",
    primary: {
      label: "Enquire Now",
      href: whatsappUrl("Hajj and Umrah services"),
      whatsapp: true,
      aria: "Enquire on WhatsApp about Hajj and Umrah services",
    },
    secondary: { label: "Explore Our Services", href: "#services" },
    image: {
      src: "/images/svc-hajj-1600.webp",
      srcSet: "/images/svc-hajj-800.webp 800w, /images/svc-hajj-1600.webp 1600w",
      width: 1600,
      height: 1067,
      position: "60% 50%",
    },
  },
];

/**
 * 02 — Hero. Full-width banner slider. Auto-advances (progress bar drives the timer so
 * pausing is exact), pauses on hover/focus, never auto-plays under reduced motion,
 * and has an explicit pause button (WCAG 2.2.2).
 */
export function Hero() {
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const go = (i: number) => setActive((i + slides.length) % slides.length);
  const autoplay = !reduced && !userPaused;
  const holding = hovering || focusWithin;

  useEffect(() => {
    if (!autoplay || holding) return;
    const t = window.setTimeout(() => go(active + 1), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [active, autoplay, holding]);

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured services"
      className="on-dark relative isolate min-h-svh overflow-hidden bg-navy-900 text-white"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false);
      }}
    >
      {slides.map((s, i) => {
        const isActive = i === active;
        const Title = i === 0 ? "h1" : "h2";
        return (
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
            aria-hidden={!isActive}
            inert={!isActive}
            className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${isActive ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          >
            <picture>
              {s.image.portrait && (
                <source media="(max-width: 767px)" srcSet={s.image.portrait.src} width={s.image.portrait.width} height={s.image.portrait.height} />
              )}
              <img
                src={s.image.src}
                srcSet={s.image.srcSet}
                sizes="100vw"
                width={s.image.width}
                height={s.image.height}
                alt=""
                loading={i === 0 ? undefined : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                decoding="async"
                style={{ objectPosition: s.image.position }}
                className={`absolute inset-0 -z-20 size-full object-cover transition-transform duration-[7500ms] ease-out ${isActive ? "scale-100" : "scale-[1.06]"}`}
              />
            </picture>

            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_85%,rgb(10_10_20/0.5)_0%,rgb(10_10_20/0)_55%),linear-gradient(to_top,rgb(10_10_20/0.72)_0%,rgb(10_10_20/0.32)_38%,rgb(10_10_20/0)_70%),linear-gradient(to_right,rgb(10_10_20/0.38)_0%,rgb(10_10_20/0)_58%),linear-gradient(to_bottom,rgb(10_10_20/0.3)_0%,rgb(10_10_20/0)_22%)]"
            />
            <div className="container-content flex h-full min-h-svh flex-col justify-end pt-32 pb-28 lg:px-14 lg:pb-32">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="label mb-6 text-white/80 lg:mb-8">{s.eyebrow}</p>
                  <Title className="text-display font-semibold" aria-label={s.headline.join(" ")}>
                    {s.headline.map((line, li) => (
                      <span key={line} aria-hidden className="block overflow-hidden pb-[0.06em]">
                        <span
                          className="block transition-transform duration-[900ms] ease-out-expo"
                          style={{
                            transform: isActive ? "translateY(0)" : "translateY(110%)",
                            transitionDelay: isActive ? `${300 + li * 90}ms` : "0ms",
                          }}
                        >
                          {line}
                        </span>
                      </span>
                    ))}
                  </Title>
                </div>

                <div
                  className="transition-[opacity,transform] duration-700 ease-out-expo lg:col-span-4 lg:pb-3"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "translateY(0)" : "translateY(16px)",
                    transitionDelay: isActive ? "700ms" : "0ms",
                  }}
                >
                  <p className="max-w-sm text-body-lg text-white/90">{s.body}</p>
                  <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-start lg:flex-col xl:flex-row">
                    <Button
                      href={s.primary.href}
                      {...(s.primary.whatsapp ? external : {})}
                      tone={s.primary.whatsapp ? "brand" : "light"}
                      icon={s.primary.whatsapp ? <WhatsAppIcon className="size-4" /> : <ArrowDown className="size-4" strokeWidth={1.75} />}
                      aria-label={s.primary.aria}
                    >
                      {s.primary.label}
                    </Button>
                    <Button href={s.secondary.href} tone="outline-light" icon={false}>
                      {s.secondary.label}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="container-content flex items-center justify-between gap-6 py-5 lg:px-14">
          <span className="hidden text-sm text-white/65 lg:block">Welcome Plaza, Nellipuzha, Mannarkkad</span>

          <div className="flex w-full items-center justify-between gap-6 lg:w-auto lg:justify-end">
            <ol className="flex items-center gap-1">
              {slides.map((s, i) => {
                const isActive = i === active;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Show slide ${i + 1}: ${s.label}`}
                      aria-current={isActive}
                      className="flex h-8 items-center px-1"
                    >
                      <span
                        className={`block h-2 rounded-full transition-[width,background-color] duration-300 ease-out-expo ${isActive ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Resume automatic slide change" : "Pause automatic slide change"}
                className="inline-flex size-10 items-center justify-center btn-fill rounded-full border border-white/50 text-white [--fill:#fff] [--fill-text:var(--color-navy-900)] hover:border-white"
              >
                {userPaused || reduced ? <Play aria-hidden className="size-4" strokeWidth={1.75} /> : <Pause aria-hidden className="size-4" strokeWidth={1.75} />}
              </button>
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous slide"
                className="inline-flex size-10 items-center justify-center btn-fill rounded-full border border-white/50 text-white [--fill:#fff] [--fill-text:var(--color-navy-900)] hover:border-white"
              >
                <ChevronLeft aria-hidden className="size-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next slide"
                className="inline-flex size-10 items-center justify-center btn-fill rounded-full border border-white/50 text-white [--fill:#fff] [--fill-text:var(--color-navy-900)] hover:border-white"
              >
                <ChevronRight aria-hidden className="size-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div aria-live={autoplay && !holding ? "off" : "polite"} className="sr-only">
        Slide {active + 1} of {slides.length}: {slides[active].label}
      </div>
    </section>
  );
}
