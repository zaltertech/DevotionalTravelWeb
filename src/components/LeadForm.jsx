import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { APP_LINKS, destinations } from "../constants/siteData";
import Button from "./Button";
import SectionHeader from "./SectionHeader";

const initialValues = {
  name: "",
  phone: "",
  destination: "",
  travelDate: "",
  needSahayak: "yes",
  message: "",
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!/^[6-9]\d{9}$/.test(values.phone.trim())) errors.phone = "Enter a valid 10-digit Indian phone number.";
  if (!values.destination) errors.destination = "Please select a destination.";
  if (!values.travelDate) errors.travelDate = "Please select a travel date.";
  return errors;
}

export default function LeadForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const destinationOptions = useMemo(() => destinations.map((destination) => destination.name), []);

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validate(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setStatus({ type: "error", message: "Please fix the highlighted fields before submitting." });
      return;
    }

    setStatus({ type: "loading", message: "Sending your trip request..." });

    try {
      // Replace this simulated call with a POST to APP_LINKS.apiEndpoint when a backend is available.
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus({
        type: "success",
        message: `Thank you, ${values.name.split(" ")[0]}. Our pilgrimage specialist will call you shortly.`,
      });
      setValues(initialValues);
    } catch {
      setStatus({
        type: "error",
        message: `We could not reach ${APP_LINKS.apiEndpoint}. Please try again or WhatsApp us directly.`,
      });
    }
  };

  const fieldClass =
    "focus-ring mt-2 min-h-12 w-full rounded-2xl border border-saffron-200 bg-white px-4 py-3 text-temple-ink placeholder:text-temple-ink/40 dark:border-white/10 dark:bg-white/10 dark:text-white";

  return (
    <section id="lead" className="bg-temple-radial py-20 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
        <SectionHeader
          align="left"
          eyebrow="Plan your yatra"
          title="Tell us where your journey should begin"
          description="Share your preferred destination and whether you need a Sahayak. The form validates locally and shows clear success or error states."
        />

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55 }}
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-saffron-200 bg-white p-5 shadow-gold dark:border-white/10 dark:bg-temple-ink/80 sm:p-7"
          noValidate
        >
          {status.message && (
            <div
              role="status"
              className={`mb-5 rounded-2xl px-4 py-3 text-sm font-semibold ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200"
                  : status.type === "error"
                    ? "bg-red-50 text-red-800 dark:bg-red-500/15 dark:text-red-200"
                    : "bg-saffron-50 text-saffron-800 dark:bg-saffron-500/15 dark:text-saffron-200"
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="font-bold text-temple-ink dark:text-white">
              Name
              <input name="name" value={values.name} onChange={updateValue} className={fieldClass} placeholder="Your full name" />
              {errors.name && <span className="mt-1 block text-sm text-red-700 dark:text-red-300">{errors.name}</span>}
            </label>

            <label className="font-bold text-temple-ink dark:text-white">
              Phone
              <input
                name="phone"
                value={values.phone}
                onChange={updateValue}
                inputMode="tel"
                className={fieldClass}
                placeholder="9876543210"
              />
              {errors.phone && <span className="mt-1 block text-sm text-red-700 dark:text-red-300">{errors.phone}</span>}
            </label>

            <label className="font-bold text-temple-ink dark:text-white">
              Destination
              <select name="destination" value={values.destination} onChange={updateValue} className={fieldClass}>
                <option value="">Select destination</option>
                {destinationOptions.map((destination) => (
                  <option key={destination} value={destination}>
                    {destination}
                  </option>
                ))}
                <option value="Custom Package">Custom Package</option>
              </select>
              {errors.destination && <span className="mt-1 block text-sm text-red-700 dark:text-red-300">{errors.destination}</span>}
            </label>

            <label className="font-bold text-temple-ink dark:text-white">
              Travel Date
              <input name="travelDate" value={values.travelDate} onChange={updateValue} type="date" className={fieldClass} />
              {errors.travelDate && <span className="mt-1 block text-sm text-red-700 dark:text-red-300">{errors.travelDate}</span>}
            </label>
          </div>

          <fieldset className="mt-5">
            <legend className="font-bold text-temple-ink dark:text-white">Need Sahayak?</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {["yes", "no"].map((option) => (
                <label
                  key={option}
                  className={`focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-saffron-500 rounded-2xl border px-4 py-3 text-center font-extrabold capitalize ${
                    values.needSahayak === option
                      ? "border-saffron-600 bg-saffron-100 text-saffron-800 dark:bg-saffron-500/20 dark:text-saffron-100"
                      : "border-saffron-200 bg-white text-temple-ink dark:border-white/10 dark:bg-white/10 dark:text-white"
                  }`}
                >
                  <input
                    className="sr-only"
                    type="radio"
                    name="needSahayak"
                    value={option}
                    checked={values.needSahayak === option}
                    onChange={updateValue}
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="mt-5 block font-bold text-temple-ink dark:text-white">
            Message
            <textarea
              name="message"
              value={values.message}
              onChange={updateValue}
              className={`${fieldClass} min-h-32 resize-y`}
              placeholder="Tell us about elderly travelers, language needs, dates, or rituals."
            />
          </label>

          <Button as="button" type="submit" disabled={status.type === "loading"} className="mt-6 w-full">
            <Send className="h-4 w-4" aria-hidden="true" />
            {status.type === "loading" ? "Submitting..." : "Request a Call Back"}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
