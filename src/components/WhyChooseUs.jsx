import { motion } from "framer-motion";
import { reasons } from "../constants/siteData";
import SectionHeader from "./SectionHeader";

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-white py-20 dark:bg-white/[0.03] sm:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <SectionHeader
            align="left"
            eyebrow="Why choose us"
            title="Built for trust, comfort, and real-world pilgrimage needs"
            description="Devotional Travel blends local expertise with reliable trip operations, so families can focus on prayer, rituals, and togetherness."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex min-h-24 items-center gap-4 rounded-3xl border border-saffron-200/80 bg-saffron-50 p-5 dark:border-white/10 dark:bg-white/[0.06]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-saffron-700 shadow-sm dark:bg-white/10 dark:text-saffron-200">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="text-lg font-extrabold text-temple-ink dark:text-white">{reason.title}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
