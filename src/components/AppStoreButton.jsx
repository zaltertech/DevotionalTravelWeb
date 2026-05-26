import { Apple, Play, Store } from "lucide-react";
import { APP_LINKS } from "../constants/siteData";

export default function AppStoreButton({ store, onUnavailable }) {
  const isIos = store === "ios";
  const href = isIos ? APP_LINKS.ios : APP_LINKS.android;
  const Icon = isIos ? Apple : Play;

  const handleClick = (event) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      onUnavailable?.(`${isIos ? "iOS" : "Android"} app link is coming soon. We can send the invite link by WhatsApp or phone.`);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="focus-ring inline-flex min-h-14 items-center gap-3 rounded-2xl border border-temple-ink/10 bg-temple-ink px-4 py-3 text-left text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-temple-maroon dark:border-white/15 dark:bg-white dark:text-temple-ink"
      aria-label={isIos ? "Download on the App Store" : "Get it on Google Play"}
    >
      <Icon className="h-6 w-6" aria-hidden="true" />
      <span>
        <span className="block text-[11px] font-medium opacity-75">{isIos ? "Download on the" : "Get it on"}</span>
        <span className="block text-sm font-extrabold">{isIos ? "App Store" : "Google Play"}</span>
      </span>
      <Store className="ml-auto h-4 w-4 opacity-50" aria-hidden="true" />
    </a>
  );
}
