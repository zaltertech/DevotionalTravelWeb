import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "../constants/siteData";
import SectionHeader from "./SectionHeader";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 dark:bg-white/[0.03] sm:py-24">
      <div className="container-page">
        <SectionHeader
          eyebrow="Traveler stories"
          title="Families trust us for journeys that need care"
          description="Realistic support, practical itineraries, and Sahayaks who understand what devotional travel asks of people."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl border border-saffron-200/80 bg-saffron-50 p-6 dark:border-white/10 dark:bg-white/[0.06]"
            >
              <div className="flex gap-1 text-temple-gold" aria-label={`${item.rating} star rating`}>
                {Array.from({ length: item.rating }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-5 min-h-32 text-lg leading-8 text-temple-ink/78 dark:text-white/78">
                "{item.review}"
              </p>
              <div className="mt-6 border-t border-saffron-200 pt-5 dark:border-white/10">
                <p className="font-extrabold text-temple-ink dark:text-white">{item.name}</p>
                <p className="text-sm font-semibold text-saffron-700 dark:text-saffron-300">{item.location}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
