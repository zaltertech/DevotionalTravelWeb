export default function Button({
  as: Component = "a",
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-saffron-600 text-white shadow-gold hover:bg-saffron-700 active:bg-saffron-800",
    secondary:
      "border border-saffron-200 bg-white/85 text-temple-ink hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15",
    dark: "bg-temple-ink text-white hover:bg-temple-maroon dark:bg-white dark:text-temple-ink",
  };

  return (
    <Component
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition disabled:pointer-events-none disabled:opacity-60 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
