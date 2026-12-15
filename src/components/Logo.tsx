interface LogoProps {
  variant?: "white" | "navy";
  className?: string;
}

/**
 * DWT logo — used as supplied, never redrawn.
 * Official logo supplied as DWT LOGO.pdf (one colour); /public/brand holds recoloured copies (navy, white).
 */
export function Logo({ variant = "navy", className = "h-11 w-auto" }: LogoProps) {
  return (
    <img
      src={`/brand/dwt-logo-${variant}.svg`}
      alt="Desert World Travel and Tourism"
      width={1200}
      height={658}
      className={className}
      decoding="async"
    />
  );
}
