import { m } from "motion/react";
import { transition, viewportOnce } from "@/lib/motion";

interface RevealImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  /** Tailwind aspect + layout classes for the frame, e.g. "aspect-[4/5]". */
  className?: string;
  /** CSS object-position for art direction, e.g. "70% 50%". */
  position?: string;
  /** Colour of the cover that slides away — match the section background. */
  cover?: string;
}

/**
 * Photograph revealed once when scrolled into view: a cover panel retracts upward
 * while the image settles from a slight zoom. The <img> itself is never clipped,
 * so native lazy-loading and in-view detection work normally.
 */
export function RevealImage({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  className = "",
  position = "50% 50%",
  cover = "bg-paper",
}: RevealImageProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`relative overflow-hidden rounded-img bg-navy-900/10 ${className}`}
    >
      <m.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        variants={{ hidden: { scale: 1.08 }, show: { scale: 1, transition: { ...transition.slow, duration: 1.4 } } }}
        style={{ objectPosition: position }}
        className="size-full object-cover"
      />
      <m.div
        aria-hidden
        variants={{ hidden: { scaleY: 1 }, show: { scaleY: 0, transition: transition.slow } }}
        className={`absolute inset-0 origin-top ${cover}`}
      />
    </m.div>
  );
}
