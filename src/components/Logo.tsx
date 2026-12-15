interface LogoProps {
  variant?: "white" | "navy";
  className?: string;
}

/**
 * DWT logo — used as supplied, never redrawn.
 * Official logo supplied as DWT LOGO.pdf (one colour); /public/brand holds recoloured PNG copies (navy, white). Plain PNG, not SVG-with-filter, so iPhone Safari renders it sharply.
 */
export function Logo({ variant = "navy", className = "h-11 w-auto" }: LogoProps) {
  return (
    <img
      src={`/brand/dwt-logo-${variant}.png`}
      alt="Desert World Travel and Tourism"
      width={960}
      height={526}
      className={className}
      decoding="async"
    />
  );
}
