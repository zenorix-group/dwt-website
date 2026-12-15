import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { categories } from "@/data/services";
import { navHref, navLinks, type Page } from "@/data/navigation";
import { company } from "@/data/company";
import { telUrl, whatsappUrl, external } from "@/lib/contact";
import { ease, transition } from "@/lib/motion";

/** Tracks which section is currently in the reading zone of the viewport. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export function Navigation({ page = "home" }: { page?: Page }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // "faq" is observed so no nav link stays underlined while reading the FAQ.
  const observed = useActiveSection(
    useMemo(
      () => (page === "home" ? ["home", "about", "services", "packages", "faq", "contact"] : ["services", ...categories.map((c) => c.id), "contact"]),
      [page],
    ),
  );
  // On the Services page every category section counts as "Services".
  const active = page === "services" && observed !== "contact" ? "services" : observed;
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, Esc to close, trap focus, restore focus on close.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Cycle: close button (in the bar) → menu links → menu buttons.
    const focusables = () =>
      [
        menuButton.current,
        ...Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []),
      ].filter((el): el is HTMLButtonElement | HTMLElement => !!el);
    focusables()[1]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      menuButton.current?.focus();
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-out-expo ${
        solid ? "border-b border-line bg-paper py-0" : "border-b border-transparent bg-transparent py-3 lg:py-6"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`container-content relative z-10 flex h-18 items-center justify-between lg:px-14 ${solid ? "" : "on-dark"}`}
      >
        <a href={navHref("home", page)} className="relative z-10 shrink-0" aria-label="Desert World Travel and Tourism, home">
          <Logo variant={solid ? "navy" : "white"} className="h-10 w-auto lg:h-11" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={navHref(l.id, page)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-2 text-sm font-medium tracking-[0.01em] transition-colors ${
                    solid ? "text-ink/70 hover:text-ink" : "text-white/80 hover:text-white"
                  } ${isActive ? (solid ? "text-ink!" : "text-white!") : ""}`}
                >
                  {l.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-300 ease-out-expo ${
                      solid ? "bg-ink" : "bg-white"
                    } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Button href={whatsappUrl()} {...external} tone={solid ? "brand" : "light"} className="h-11! px-5! text-sm!">
              Enquire Now
            </Button>
          </div>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`btn-fill relative z-10 inline-flex size-11 items-center justify-center rounded-full border lg:hidden ${
              solid ? "border-ink/20 text-ink [--fill:var(--color-navy-900)]" : "border-white/40 text-white [--fill:#fff] [--fill-text:var(--color-navy-900)]"
            }`}
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <m.div
            ref={panel}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}
            className="on-dark fixed inset-0 flex flex-col bg-navy-900 px-6 pt-28 pb-10 text-white lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l, i) => (
                <m.li
                  key={l.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...transition.base, delay: 0.15 + i * 0.05 }}
                  className="border-b border-line-dark"
                >
                  <a
                    href={navHref(l.id, page)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 text-[2rem] leading-tight font-medium tracking-[-0.02em]"
                  >
                    {l.label}
                    <span className="label text-dune-400">0{i + 1}</span>
                  </a>
                </m.li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-3">
              <Button href={whatsappUrl()} {...external} tone="light" size="lg" icon={<WhatsAppIcon className="size-4" />}>
                Enquire on WhatsApp
              </Button>
              <Button href={telUrl()} tone="outline-light" size="lg" icon={<Phone className="size-4" strokeWidth={1.75} />}>
                Call {company.phones.primary.display}
              </Button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
