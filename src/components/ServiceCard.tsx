import { ArrowUpRight } from "lucide-react";
import { categoryLabel, type Service } from "@/data/services";
import { external, whatsappUrl } from "@/lib/contact";

/**
 * Stand-in photo per service (see ASSET_REQUIREMENTS licence log). Decorative: the card title names the service.
 * `card-*` files are 4:3 crops at 640/960w; the others reuse section photos at 800/1600w.
 */
const serviceImage: Record<string, { key: string; position?: string }> = {
  "flights-international": { key: "svc-flights", position: "50% 35%" },
  "flights-domestic": { key: "card-wing" },
  train: { key: "card-train", position: "50% 70%" },
  bus: { key: "card-bus", position: "30% 50%" },
  "tour-packages": { key: "tour-burj", position: "50% 45%" },
  "visiting-visa": { key: "svc-visa", position: "70% 50%" },
  "visa-stamping": { key: "card-signing" },
  "saudi-vfs": { key: "card-application" },
  emigration: { key: "about-traveller", position: "75% 50%" },
  hajj: { key: "card-kaaba", position: "50% 70%" },
  umrah: { key: "svc-hajj" },
  "umrah-visa": { key: "card-signing", position: "30% 50%" },
  "passport-appointment": { key: "card-application" },
  "passport-new": { key: "svc-visa", position: "40% 50%" },
  "passport-child": { key: "card-paperwork", position: "60% 40%" },
  "passport-tatkal": { key: "card-wing", position: "20% 50%" },
  "passport-lost": { key: "card-signing" },
  "passport-renewal": { key: "card-application", position: "60% 50%" },
  "passport-normal": { key: "svc-visa", position: "70% 50%" },
  "passport-name-change": { key: "card-paperwork", position: "30% 50%" },
  pcc: { key: "card-signing" },
  "attest-education": { key: "card-application" },
  "attest-marriage": { key: "card-paperwork" },
  "attest-medical": { key: "card-signing", position: "70% 50%" },
  "attest-birth": { key: "card-application", position: "35% 50%" },
  "money-transfer": { key: "card-currency" },
  "money-exchange": { key: "card-currency", position: "80% 50%" },
};

function imageSources(key: string) {
  const [s, l] = key.startsWith("card-") ? [640, 960] : [800, 1600];
  return { src: `/images/${key}-${s}.webp`, srcSet: `/images/${key}-${s}.webp ${s}w, /images/${key}-${l}.webp ${l}w` };
}

export function ServiceCard({ service, n }: { service: Service; n: number }) {
  const img = serviceImage[service.id] ?? { key: "svc-visa" };
  const { src, srcSet } = imageSources(img.key);
  return (
    <a
      href={whatsappUrl(service.enquiry)}
      {...external}
      className="group flex h-full flex-col overflow-hidden rounded-img bg-paper transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(18_22_56/0.35)]"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-navy-900/10 sm:aspect-[4/3]">
        <img
          src={src}
          srcSet={srcSet}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          width={640}
          height={480}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: img.position }}
          className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(18_22_56/0.6)_0%,rgb(18_22_56/0)_45%),linear-gradient(to_bottom,rgb(18_22_56/0.35)_0%,rgb(18_22_56/0)_25%)]" />
        <span aria-hidden className="absolute top-4 left-5 text-sm font-medium tabular-nums text-white/90">
          {String(n).padStart(2, "0")}
        </span>
        <span className="label absolute bottom-4 left-5 text-white">{categoryLabel[service.category]}</span>
      </span>

      <span className="flex flex-1 flex-col p-6 lg:p-7">
        <span className="text-xl font-medium text-navy-900 lg:text-[1.375rem] lg:leading-snug">{service.title}</span>
        <span className="mt-2 text-ink-muted">{service.summary}</span>
        <span className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="text-sm font-semibold text-brand-600">Enquire on WhatsApp</span>
          <span
            aria-hidden
            data-group
            className="btn-fill inline-flex size-10 items-center justify-center rounded-full border border-brand-600/30 text-brand-600 transition-colors duration-300 group-hover:border-brand-600 [--fill:var(--color-brand-600)] [--fill-text:#fff]"
          >
            <ArrowUpRight className="size-4" strokeWidth={1.75} />
          </span>
        </span>
      </span>
    </a>
  );
}
