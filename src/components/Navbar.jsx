import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "../constants/siteData";
import { useTheme } from "../context/ThemeContext";
import Button from "./Button";

export default function Navbar({ forceSolid = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || forceSolid ? "bg-white/88 shadow-sm backdrop-blur-xl dark:bg-temple-ink/85" : "bg-transparent"}`}
    >
      <nav className="container-page flex h-20 items-center justify-between" aria-label="Primary navigation">
        <a href="#home" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-saffron-600 font-display text-xl font-black text-white shadow-gold">
            DT
          </span>
          <span className="leading-tight">
            <span className={`block font-display text-xl font-extrabold ${scrolled || forceSolid ? "text-temple-ink dark:text-white" : "text-white"}`}>
              Devotional Travel
            </span>
            <span className={`hidden text-xs font-semibold uppercase tracking-[0.18em] sm:block ${scrolled || forceSolid ? "text-saffron-700 dark:text-saffron-300" : "text-saffron-200"}`}>
              Pilgrimage care
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-saffron-100 hover:text-saffron-800 dark:hover:bg-white/10 dark:hover:text-white ${scrolled || forceSolid ? "text-temple-ink/75 dark:text-white/75" : "text-white/90"}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-temple-ink/10 bg-white/70 text-temple-ink transition hover:bg-saffron-100 dark:border-white/15 dark:bg-white/10 dark:text-white"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Button href="#download">
            <Download className="h-4 w-4" aria-hidden="true" />
            Get App
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-temple-ink/10 bg-white/80 text-temple-ink dark:border-white/15 dark:bg-white/10 dark:text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="container-page pb-4 lg:hidden">
          <div className="glass-panel rounded-3xl p-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring block rounded-2xl px-4 py-3 text-sm font-bold text-temple-ink dark:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-[auto_1fr] gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="focus-ring grid h-12 w-12 place-items-center rounded-2xl bg-saffron-100 text-temple-ink dark:bg-white/10 dark:text-white"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <Button href="#download" onClick={() => setOpen(false)}>
                <Download className="h-4 w-4" aria-hidden="true" />
                Get App
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
