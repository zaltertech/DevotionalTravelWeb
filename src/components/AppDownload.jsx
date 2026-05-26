import { motion } from "framer-motion";
import { Bell, CheckCircle2, Map, Navigation } from "lucide-react";
import { appHighlights } from "../constants/siteData";
import AppStoreButton from "./AppStoreButton";
import SectionHeader from "./SectionHeader";

export default function AppDownload({ onStoreUnavailable }) {
  return (
    <section id="download" className="overflow-hidden bg-temple-ink py-20 text-white sm:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHeader
            align="left"
            tone="light"
            eyebrow="Mobile app"
            title="Plan and manage your spiritual journeys on the go."
            description="Track your itinerary, hotel details, cab updates, Sahayak contact, and support messages from one calm app experience."
          />
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {appHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-white/8 p-3">
                  <Icon className="h-5 w-5 text-saffron-300" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white/82">{item.label}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
            <AppStoreButton store="android" onUnavailable={onStoreUnavailable} />
            <AppStoreButton store="ios" onUnavailable={onStoreUnavailable} />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="relative min-h-[520px]"
          aria-label="Android and iOS app mockups"
        >
          <div className="absolute left-3 top-10 h-[430px] w-[220px] rounded-[2.2rem] border-8 border-white/10 bg-saffron-50 p-4 shadow-gold sm:left-16">
            <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-temple-ink/20" />
            <div className="rounded-3xl bg-white p-4 text-temple-ink shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-saffron-700">Today</p>
              <h3 className="mt-2 text-xl font-black">Kashi Darshan</h3>
              <div className="mt-4 space-y-3">
                {["Airport pickup", "Hotel check-in", "Evening Ganga Aarti"].map((text) => (
                  <div key={text} className="flex items-center gap-2 rounded-2xl bg-saffron-50 p-3 text-xs font-bold">
                    <CheckCircle2 className="h-4 w-4 text-saffron-700" aria-hidden="true" />
                    {text}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 rounded-3xl bg-saffron-600 p-4 text-white">
              <Bell className="h-5 w-5" aria-hidden="true" />
              <p className="mt-3 text-sm font-bold">Your Sahayak will meet you at Gate 2.</p>
            </div>
          </div>

          <div className="absolute right-0 top-0 h-[470px] w-[235px] rounded-[2.4rem] border-8 border-white/20 bg-white p-4 text-temple-ink shadow-gold sm:right-16">
            <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-temple-ink/20" />
            <div className="rounded-3xl bg-temple-ink p-4 text-white">
              <Map className="h-6 w-6 text-saffron-300" aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-black">Ayodhya Trip</h3>
              <p className="mt-2 text-sm text-white/70">2 days, 4 temple visits</p>
            </div>
            <div className="mt-4 grid gap-3">
              {["Ram Mandir", "Hanuman Garhi", "Saryu Aarti"].map((text) => (
                <div key={text} className="flex items-center justify-between rounded-2xl bg-saffron-50 p-3 text-sm font-bold">
                  {text}
                  <Navigation className="h-4 w-4 text-saffron-700" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
