import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function Toast({ message, onClose }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          className="fixed right-4 top-24 z-[60] max-w-sm rounded-2xl border border-saffron-200 bg-white p-4 pr-12 text-sm font-semibold text-temple-ink shadow-gold dark:border-white/10 dark:bg-temple-ink dark:text-white"
          role="status"
        >
          {message}
          <button
            type="button"
            onClick={onClose}
            className="focus-ring absolute right-3 top-3 rounded-full p-1 text-temple-ink/60 dark:text-white/60"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
