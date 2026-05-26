import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "../constants/siteData";
import SectionHeader from "./SectionHeader";

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeader
          eyebrow="FAQ"
          title="Answers before you begin"
          description="A few essentials about Sahayak support, senior-friendly travel, customization, and inclusions."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = active === index;
            return (
              <div
                key={faq.question}
                className="rounded-3xl border border-saffron-200 bg-white dark:border-white/10 dark:bg-white/[0.06]"
              >
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? -1 : index)}
                  className="focus-ring flex w-full items-center justify-between gap-4 rounded-3xl px-5 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-extrabold text-temple-ink dark:text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-saffron-700 transition dark:text-saffron-300 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 leading-7 text-temple-ink/70 dark:text-white/70">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
