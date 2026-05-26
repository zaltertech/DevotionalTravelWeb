import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { APP_LINKS } from "../constants/siteData";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      setShowWhatsApp(window.scrollY > 320 || window.innerWidth >= 1024);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {showWhatsApp && (
        <a
          href={APP_LINKS.whatsapp}
          className="focus-ring fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:-translate-y-1 hover:bg-emerald-600 lg:bottom-8"
          aria-label="Chat with Devotional Travel on WhatsApp"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      )}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="focus-ring fixed bottom-40 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-temple-ink text-white shadow-lg transition hover:-translate-y-1 dark:bg-white dark:text-temple-ink lg:bottom-24"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-saffron-200 bg-white/92 p-3 backdrop-blur-xl dark:border-white/10 dark:bg-temple-ink/92 lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href="#download"
            className="focus-ring rounded-full bg-saffron-600 px-4 py-3 text-center text-sm font-extrabold text-white shadow-gold"
          >
            Get App
          </a>
          <a
            href="#lead"
            className="focus-ring rounded-full border border-saffron-200 bg-white px-4 py-3 text-center text-sm font-extrabold text-temple-ink dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            Plan Trip
          </a>
        </div>
      </div>
    </>
  );
}
