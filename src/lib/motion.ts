import type { Transition, Variants } from "motion/react";

/** Shared motion language — see DESIGN_SYSTEM.md §8. Transforms and opacity only. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const transition = {
  base: { duration: 0.7, ease } satisfies Transition,
  slow: { duration: 0.9, ease } satisfies Transition,
  quick: { duration: 0.25, ease } satisfies Transition,
};

/** Reveal once when ~20% of the element is in view. */
export const viewportOnce = { once: true, amount: 0.2 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: transition.base },
};

/** Image reveal: clip from bottom with a slight settle. */
export const imageReveal: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
  show: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: transition.slow },
};

/** Headline line mask: wrap each line in an overflow-hidden span. */
export const lineReveal: Variants = {
  hidden: { y: "110%" },
  show: (i: number = 0) => ({ y: "0%", transition: { ...transition.slow, delay: 0.08 * i } }),
};

/** Use as `variants={reduced ? none : fadeUp}` to switch animation off. */
export const none: Variants = { hidden: {}, show: {} };
