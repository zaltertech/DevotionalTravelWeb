import { useEffect, useState } from "react";
import { destinations, features, legalPages } from "./constants/siteData";
import AppDownload from "./components/AppDownload";
import DestinationCard from "./components/DestinationCard";
import FAQ from "./components/FAQ";
import FeatureCard from "./components/FeatureCard";
import FloatingActions from "./components/FloatingActions";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LeadForm from "./components/LeadForm";
import LegalPage from "./components/LegalPage";
import Navbar from "./components/Navbar";
import SahayakTimeline from "./components/SahayakTimeline";
import SectionHeader from "./components/SectionHeader";
import Testimonials from "./components/Testimonials";
import Toast from "./components/Toast";
import WhyChooseUs from "./components/WhyChooseUs";

const getRoute = () => window.location.hash.replace("#", "");

function setMetaDescription(content) {
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", content);
}

export default function App() {
  const [toast, setToast] = useState("");
  const [route, setRoute] = useState(getRoute);
  const legalPage = legalPages[route];

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (legalPage) {
      document.title = `${legalPage.title} | Devotional Travel`;
      setMetaDescription(legalPage.description);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return undefined;
    }

    document.title = "Devotional Travel | Spiritual Tour Packages Across India";
    setMetaDescription(
      "Book spiritual travel packages across India with Devotional Travel. Add a verified Sahayak for temple visits, elderly assistance, local coordination, and hassle-free pilgrimage support.",
    );

    if (!window.location.hash || route === "home") {
      window.setTimeout(() => document.querySelector("#home")?.scrollIntoView({ block: "start" }), 80);
      return undefined;
    }

    const scrollToHash = () => {
      document.querySelector(window.location.hash)?.scrollIntoView({ block: "start" });
    };
    const timers = [100, 500, 1200].map((delay) => window.setTimeout(scrollToHash, delay));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [legalPage, route]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 5200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showUnavailable = (message) => setToast(message);

  return (
    <div className="min-h-screen bg-saffron-50 text-temple-ink dark:bg-[#120d09] dark:text-white">
      <Navbar forceSolid={Boolean(legalPage)} />
      <Toast message={toast} onClose={() => setToast("")} />
      {legalPage ? (
        <LegalPage page={legalPage} />
      ) : (
        <main>
          <Hero onStoreUnavailable={showUnavailable} />

          <section id="features" className="py-20 sm:py-24">
            <div className="container-page">
              <SectionHeader
                eyebrow="What we arrange"
                title="Everything pilgrims need, planned with care"
                description="Packages combine spiritual routes, stays, transport, human assistance, and real-time support into one easy booking experience."
              />
              {features.length === 0 ? (
                <p className="mt-12 rounded-3xl bg-white p-8 text-center font-semibold dark:bg-white/[0.06]">
                  Features will be available soon.
                </p>
              ) : (
                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {features.map((feature, index) => (
                    <FeatureCard key={feature.title} feature={feature} index={index} />
                  ))}
                </div>
              )}
            </div>
          </section>

          <section id="sahayak" className="bg-white py-20 dark:bg-white/[0.03] sm:py-24">
            <div className="container-page">
              <SectionHeader
                eyebrow="How Sahayak works"
                title="A trusted helper stays with you through the journey"
                description="Your Sahayak is more than a local guide. They support movement, check-ins, temple visits, queues, language gaps, and elderly travelers until the trip is complete."
              />
              <SahayakTimeline />
            </div>
          </section>

          <section id="destinations" className="py-20 sm:py-24">
            <div className="container-page">
              <SectionHeader
                eyebrow="Popular destinations"
                title="Begin with India’s most loved pilgrimage routes"
                description="Choose a ready package or request a custom plan with Sahayak support tailored to your family."
              />
              {destinations.length === 0 ? (
                <p className="mt-12 rounded-3xl bg-white p-8 text-center font-semibold dark:bg-white/[0.06]">
                  Destination packages are being updated.
                </p>
              ) : (
                <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {destinations.map((destination, index) => (
                    <DestinationCard key={destination.name} destination={destination} index={index} />
                  ))}
                </div>
              )}
            </div>
          </section>

          <WhyChooseUs />
          <AppDownload onStoreUnavailable={showUnavailable} />
          <Testimonials />
          <FAQ />
          <LeadForm />
        </main>
      )}
      <Footer />
      {!legalPage && <FloatingActions />}
    </div>
  );
}
