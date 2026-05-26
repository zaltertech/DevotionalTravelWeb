import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { contactInfo, footerLinks } from "../constants/siteData";

export default function Footer() {
  const social = [
    { label: "Instagram", icon: Instagram, href: "#" },
    { label: "Facebook", icon: Facebook, href: "#" },
    { label: "Twitter", icon: Twitter, href: "#" },
    { label: "LinkedIn", icon: Linkedin, href: "#" },
  ];

  return (
    <footer className="bg-temple-ink pb-24 pt-14 text-white lg:pb-10">
      <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_.8fr_.9fr]">
        <div>
          <a href="#home" className="focus-ring inline-flex items-center gap-3 rounded-full">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-saffron-600 font-display text-xl font-black text-white">
              DT
            </span>
            <span className="font-display text-2xl font-extrabold">Devotional Travel</span>
          </a>
          <p className="mt-4 max-w-md leading-7 text-white/68">
            Premium pilgrimage packages across India with verified Sahayak assistance for safer, smoother, more meaningful travel.
          </p>
          <div className="mt-6 flex gap-3">
            {social.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-saffron-600"
                  aria-label={item.label}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.2em] text-saffron-300">Quick links</h2>
          <div className="mt-4 grid gap-3">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="focus-ring rounded-lg text-white/72 transition hover:text-saffron-200">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.2em] text-saffron-300">Contact</h2>
          <div className="mt-4 grid gap-3">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <p key={item.label} className="flex items-center gap-3 text-white/72">
                  <Icon className="h-4 w-4 text-saffron-300" aria-hidden="true" />
                  {item.label}
                </p>
              );
            })}
          </div>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-sm text-white/50">
        Copyright © {new Date().getFullYear()} Devotional Travel. All rights reserved.
      </div>
    </footer>
  );
}
