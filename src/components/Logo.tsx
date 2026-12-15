interface LogoProps {
  variant?: "white" | "navy";
  className?: string;
}

/**
 * DWT logo — used as supplied, never redrawn.
 * TEMPORARY: files in /public/brand are isolated from company poster artwork.
 * Swap for the official vector files when received (same filenames).
 */
export function Logo({ variant = "navy", className = "h-11 w-auto" }: LogoProps) {
  return (
    <img
      src={`/brand/dwt-logo-${variant}.svg`}
      alt="Desert World Travel and Tourism"
      width={364}
      height={186}
      className={className}
      decoding="async"
    />
  );
}
