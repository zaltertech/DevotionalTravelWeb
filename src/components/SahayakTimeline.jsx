import { motion } from "framer-motion";
import { sahayakSteps } from "../constants/siteData";

export default function SahayakTimeline() {
  return (
    <div className="relative mt-12 grid gap-5 lg:grid-cols-3">
      <div className="absolute left-6 top-8 hidden h-1 w-[calc(100%-3rem)] rounded-full bg-gradient-to-r from-saffron-300 via-temple-gold to-saffron-600 lg:block" />
      {sahayakSteps.map((step, index) => {
        const Icon = step.icon;
        return (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative rounded-3xl border border-saffron-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.06]"
          >
            <div className="flex items-center gap-4">
              <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-saffron-600 text-white shadow-gold">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-sm font-extrabold uppercase tracking-[0.18em] text-saffron-700 dark:text-saffron-300">
                Step {index + 1}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-extrabold text-temple-ink dark:text-white">{step.title}</h3>
            <p className="mt-3 leading-7 text-temple-ink/68 dark:text-white/68">{step.description}</p>
          </motion.article>
        );
      })}
    </div>
  );
}
