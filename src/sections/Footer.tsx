import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { m } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { SectionLabel } from "@/components/SectionLabel";
import { SERVICES_PATH, navHref, navLinks, type Page } from "@/data/navigation";
import { categories } from "@/data/services";
import { company, verifiedSecondaryPhones } from "@/data/company";
import { external, mailtoUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { fadeUp, viewportOnce } from "@/lib/motion";

function ContactRow({ href, icon, label, value, ext }: { href: string; icon: ReactNode; label: string; value: string; ext?: boolean }) {
  return (
    <li className="border-b border-line-dark">
      <a
        href={href}
        {...(ext ? external : {})}
        className="group grid grid-cols-[1.5rem_1fr_auto] items-center gap-x-4 py-4 sm:py-6 transition-colors hover:text-dune-400 sm:grid-cols-[1.5rem_8rem_1fr_auto]"
      >
        <span aria-hidden className="text-white/50">{icon}</span>
        <span className="label hidden text-white/50 sm:block">{label}</span>
        <span className="text-base font-medium break-all sm:text-xl">{value}</span>
        <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </li>
  );
}

/** One labelled row holding several WhatsApp numbers, each its own link. */
function WhatsAppRow({ icon, numbers }: { icon: ReactNode; numbers: { display: string; e164: string }[] }) {
  return (
    <li className="border-b border-line-dark">
      <div className="grid grid-cols-[1.5rem_1fr] items-start gap-x-4 py-4 sm:grid-cols-[1.5rem_8rem_1fr] sm:items-center sm:py-6">
        <span aria-hidden className="pt-0.5 text-white/50 sm:pt-0">{icon}</span>
        <span className="label hidden text-white/50 sm:block">WhatsApp</span>
        <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-2">
          {numbers.map((n) => (
            <li key={n.e164}>
              <a
                href={whatsappUrl(undefined, n.e164)}
                {...external}
                aria-label={`WhatsApp ${n.display}`}
                className="group inline-flex items-center gap-3 text-base font-medium transition-colors hover:text-dune-400 sm:text-xl"
              >
                {n.display}
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/** 08 — Contact + footer. Premium dark navy. No social links (none exist). */
export function Footer({ page = "home" }: { page?: Page }) {
  const year = new Date().getFullYear();
  const iconCls = "size-5";

  return (
    <footer id="contact" aria-labelledby="contact-title" className="on-dark relative isolate overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="pattern-gold absolute inset-0 -z-10 opacity-[0.06] [mask-image:linear-gradient(to_bottom,transparent,black_60%)]" />
      <div className="container-content py-14 sm:section-y">
        <div className="grid gap-8 sm:gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionLabel index="05" dark>
              Contact
            </SectionLabel>
            <m.h2
              id="contact-title"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-4 max-w-[10ch] text-h2 sm:mt-6 lg:mt-8"
            >
              Visit or reach us.
            </m.h2>
            <address className="mt-4 max-w-xs text-white/70 not-italic sm:mt-8 sm:text-body-lg">
              {company.address.building},<br />
              {company.address.locality}, {company.address.city},<br />
              {company.address.region}, {company.address.country}
            </address>
          </div>

          <ul className="border-t border-line-dark lg:col-span-7 lg:col-start-6 lg:self-end">
            <ContactRow href={telUrl()} icon={<Phone className={iconCls} strokeWidth={1.5} />} label="Call" value={company.phones.primary.display} />
            {verifiedSecondaryPhones.map((p) => (
              <ContactRow key={p.e164} href={telUrl(p.e164)} icon={<Phone className={iconCls} strokeWidth={1.5} />} label="Call" value={p.display} />
            ))}
            <WhatsAppRow icon={<WhatsAppIcon className={iconCls} />} numbers={[company.whatsapp, company.whatsappSecondary]} />
            <ContactRow href={mailtoUrl("Enquiry from website")} icon={<Mail className={iconCls} strokeWidth={1.5} />} label="Email" value={company.email} />
            {company.mapUrl && (
              <ContactRow href={company.mapUrl} ext icon={<MapPin className={iconCls} strokeWidth={1.5} />} label="Directions" value="Open in Maps" />
            )}
          </ul>
        </div>

        {/* Lower footer */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line-dark pt-10 sm:mt-24 sm:gap-12 sm:pt-12 lg:mt-32 lg:grid-cols-12 lg:gap-6">
          <div className="col-span-2 flex items-center gap-4 sm:block lg:col-span-5">
            <Logo variant="white" className="h-12 w-auto sm:h-20 lg:h-28" />
            <p className="max-w-xs text-sm text-white/50 sm:mt-6">{company.name}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <p className="label text-white/50">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem] sm:mt-5 sm:space-y-3 sm:text-base">
              {[...navLinks, { id: "faq", label: "FAQ" }].map((l) => (
                <li key={l.id}>
                  <a href={navHref(l.id, page)} className="text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="label text-white/50">Services</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem] sm:mt-5 sm:space-y-3 sm:text-base">
              {categories.map((c) => (
                <li key={c.id}>
                  <a href={`${SERVICES_PATH}#${c.id}`} className="text-white/80 transition-colors hover:text-white">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-row items-center justify-between gap-4 border-t border-line-dark pt-6 text-xs sm:mt-16 sm:pt-8 sm:text-sm text-white/55">
          <p>© {year} {company.name}. <span className="hidden sm:inline">All rights reserved.</span></p>
          <a href="#top" className="transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
