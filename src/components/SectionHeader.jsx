import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description, align = "center", tone = "default" }) {
  const centered = align === "center";
  const isLightTone = tone === "light";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <p className={`text-sm font-bold uppercase tracking-[0.22em] ${isLightTone ? "text-saffron-200" : "text-saffron-700 dark:text-saffron-300"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl ${isLightTone ? "text-white" : "text-temple-ink dark:text-white"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-7 sm:text-lg ${isLightTone ? "text-white/72" : "text-temple-ink/70 dark:text-white/70"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
