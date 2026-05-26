import { motion } from "framer-motion";
import { Clock3, IndianRupee } from "lucide-react";
import LazyImage from "./LazyImage";
import Button from "./Button";

export default function DestinationCard({ destination, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="overflow-hidden rounded-3xl border border-saffron-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-gold dark:border-white/10 dark:bg-white/[0.06]"
    >
      <LazyImage
        src={destination.image}
        alt={`${destination.name} devotional travel destination`}
        className="aspect-[4/3]"
      />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-extrabold text-temple-ink dark:text-white">
            {destination.name}
          </h3>
          <span className="rounded-full bg-saffron-100 px-3 py-1 text-xs font-bold text-saffron-800 dark:bg-saffron-500/15 dark:text-saffron-200">
            {destination.duration}
          </span>
        </div>
        <p className="mt-3 min-h-20 leading-7 text-temple-ink/68 dark:text-white/68">{destination.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-temple-ink/45 dark:text-white/45">
              Starting at
            </p>
            <p className="mt-1 flex items-center text-xl font-extrabold text-saffron-700 dark:text-saffron-300">
              <IndianRupee className="h-4 w-4" aria-hidden="true" />
              {destination.price.replace("₹", "")}
            </p>
          </div>
          <Button href="#lead" className="min-h-11 px-4 py-2 text-xs">
            Plan Trip
            <Clock3 className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
