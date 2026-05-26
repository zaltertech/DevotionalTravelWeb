import { motion } from "framer-motion";

export default function FeatureCard({ feature, index }) {
  const Icon = feature.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group rounded-3xl border border-saffron-200/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-gold dark:border-white/10 dark:bg-white/[0.06]"
    >
      <div className="grid h-13 w-13 place-items-center rounded-2xl bg-saffron-100 text-saffron-700 transition group-hover:bg-saffron-600 group-hover:text-white dark:bg-saffron-500/15 dark:text-saffron-200">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-extrabold text-temple-ink dark:text-white">{feature.title}</h3>
      <p className="mt-3 leading-7 text-temple-ink/68 dark:text-white/68">{feature.description}</p>
    </motion.article>
  );
}
