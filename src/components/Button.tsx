import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Tone = "light" | "brand" | "outline-light" | "outline-dark";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: Tone;
  size?: "md" | "lg";
  icon?: ReactNode | false;
  children: ReactNode;
}

const tones: Record<Tone, string> = {
  light: "bg-white text-navy-900 [--fill:var(--color-brand-600)] [--fill-text:#fff]",
  brand: "bg-brand-600 text-white [--fill:var(--color-navy-900)] [--fill-text:#fff]",
  "outline-light": "border border-white/60 text-white hover:border-white [--fill:#fff] [--fill-text:var(--color-navy-900)]",
  "outline-dark": "border border-ink/25 text-ink hover:border-navy-900 [--fill:var(--color-navy-900)] [--fill-text:#fff]",
};

const sizes = {
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-8 text-base",
};

/** Pill-shaped link button. All CTAs on the site are links (anchors, tel:, mailto:, wa.me). */
export function Button({ tone = "brand", size = "md", icon, className = "", children, ...rest }: ButtonProps) {
  // Custom icons (WhatsApp, phone…) lead the label; the default arrow trails it.
  const lead = icon ? <span aria-hidden className="inline-flex">{icon}</span> : null;
  const trail =
    icon === undefined ? (
      <span className="transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
      </span>
    ) : null;
  return (
    <a
      className={`btn-fill group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap ${tones[tone]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {lead}
      <span>{children}</span>
      {trail}
    </a>
  );
}
