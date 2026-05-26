import { motion } from "framer-motion";
import { ArrowRight, Download, MapPinned } from "lucide-react";
import { trustBadges } from "../constants/siteData";
import Button from "./Button";

export default function Hero({ onStoreUnavailable }) {
  const storeClick = (platform) => (event) => {
    event.preventDefault();
    onStoreUnavailable(`${platform} app link is coming soon. Share your details and our team will send the early access link.`);
  };

  return (
    <section
      id="home"
      className="relative min-h-[760px] overflow-hidden bg-temple-ink pt-28 text-white sm:min-h-[820px] lg:min-h-[760px]"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1626014303757-6366ef55c4ab?auto=format&fit=crop&w=1800&q=80')",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-temple-ink via-temple-ink/72 to-saffron-900/54" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-saffron-50 to-transparent dark:from-[#120d09]" aria-hidden="true" />

      <div className="container-page relative grid gap-10 pb-44 pt-12 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:pb-28">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-bold backdrop-blur-md">
            <MapPinned className="h-4 w-4 text-saffron-200" aria-hidden="true" />
            Spiritual travel packages across India
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.04] sm:text-6xl lg:text-7xl">
            Experience Divine Journeys Without Hassle
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            Book pilgrimage packages with hotels, transport, darshan planning, and a verified Sahayak who stays with you throughout the journey for navigation, temple visits, elderly assistance, language support, and local coordination.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#play-store-coming-soon" onClick={storeClick("Android")}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Android App
            </Button>
            <Button href="#app-store-coming-soon" onClick={storeClick("iOS")} variant="secondary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download iOS App
            </Button>
            <Button href="#destinations" variant="dark">
              Explore Packages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass-panel rounded-[2rem] p-5 sm:p-6"
        >
          <div className="grid gap-4">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 + index * 0.12 }}
                  className="flex items-center gap-4 rounded-3xl border border-white/45 bg-white/90 p-4 text-temple-ink backdrop-blur-xl"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-saffron-400 text-temple-ink">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold">{badge.label}</p>
                    <p className="text-sm text-temple-ink/62">Built for safer, calmer yatras</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-5 rounded-3xl bg-white p-5 text-temple-ink shadow-gold dark:bg-temple-ink dark:text-white">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-700 dark:text-saffron-300">
              Sahayak promise
            </p>
            <p className="mt-3 text-2xl font-extrabold">One companion from arrival to return.</p>
            <p className="mt-2 text-sm leading-6 text-temple-ink/70 dark:text-white/70">
              From hotel check-ins to temple queues and emergency coordination, your Sahayak remains available during the trip.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
