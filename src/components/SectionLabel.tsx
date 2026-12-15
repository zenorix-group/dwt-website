import { m } from "motion/react";
import { fadeUp, viewportOnce } from "@/lib/motion";

/** "02 —— Services" eyebrow used at the top of each section. */
export function SectionLabel({ index, children, dark = false }: { index: string; children: string; dark?: boolean }) {
  return (
    <m.p
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`label flex items-center gap-3 ${dark ? "text-white/60" : "text-ink-muted"}`}
    >
      <span className={dark ? "text-dune-400" : "text-dune-600"}>{index}</span>
      <span aria-hidden className={`h-px w-8 ${dark ? "bg-line-dark" : "bg-line"}`} />
      {children}
    </m.p>
  );
}
