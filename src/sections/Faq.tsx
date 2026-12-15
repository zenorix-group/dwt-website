import { useId, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Plus } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { faq } from "@/data/faq";
import { external, whatsappUrl } from "@/lib/contact";
import { ease, fadeUp, viewportOnce } from "@/lib/motion";

function FaqRow({ question, answer, open, onToggle }: { question: string; answer: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-b border-line">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-6 py-6 text-left text-lg font-medium text-navy-900 lg:py-7 lg:text-xl"
        >
          {question}
          <Plus
            aria-hidden
            strokeWidth={1.5}
            className={`mt-1 size-5 shrink-0 transition-transform duration-300 ease-out-expo ${open ? "rotate-45" : ""}`}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 text-ink-muted">{answer}</p>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/** 06 — FAQ. Sticky heading left, hairline accordion right. Answers are DRAFT pending approval. */
export function Faq() {
  const [open, setOpen] = useState<string | null>(faq[0].id);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="container-content grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="04">Questions</SectionLabel>
            <m.h2
              id="faq-title"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-6 max-w-[10ch] text-h2 text-navy-900 lg:mt-8"
            >
              Questions, answered.
            </m.h2>
            <p className="mt-6 max-w-xs text-ink-muted">
              Can't see yours?{" "}
              <a href={whatsappUrl()} {...external} className="font-semibold text-brand-600 underline decoration-brand-600/30 underline-offset-4 hover:decoration-brand-600">
                Ask us on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>

        <ul className="border-t border-ink/80 lg:col-span-7 lg:col-start-6">
          {faq.map((f) => (
            <FaqRow
              key={f.id}
              question={f.question}
              answer={f.answer}
              open={open === f.id}
              onToggle={() => setOpen((o) => (o === f.id ? null : f.id))}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
