import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

export default function LegalPage({ page }) {
  return (
    <main className="bg-temple-radial pb-20 pt-28 sm:pb-24 sm:pt-32">
      <section className="container-page">
        <div className="mx-auto max-w-4xl">
          <Button href="#home" variant="secondary" className="mb-6 min-h-11 px-4 py-2">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-[2rem] border border-saffron-200 bg-white p-5 shadow-gold dark:border-white/10 dark:bg-white/[0.06] sm:p-8 lg:p-10"
          >
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-saffron-700 dark:text-saffron-300">
              {page.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-temple-ink dark:text-white sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-3 text-sm font-semibold text-temple-ink/55 dark:text-white/55">
              Last updated: {page.updated}
            </p>
            <p className="mt-6 text-lg leading-8 text-temple-ink/72 dark:text-white/72">{page.description}</p>

            <div className="mt-10 space-y-8">
              {page.sections.map((section) => (
                <section key={section.title} className="border-t border-saffron-200 pt-7 dark:border-white/10">
                  <h2 className="text-2xl font-extrabold text-temple-ink dark:text-white">{section.title}</h2>
                  <div className="mt-4 space-y-3">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="leading-8 text-temple-ink/70 dark:text-white/70">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
