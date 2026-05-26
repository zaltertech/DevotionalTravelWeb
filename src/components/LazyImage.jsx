import { useState } from "react";
import { ImageOff } from "lucide-react";

export default function LazyImage({ src, alt, className = "", imgClassName = "", ...props }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-saffron-100 dark:bg-white/10 ${className}`}>
      {!loaded && !failed && <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-saffron-100 via-white to-saffron-200 dark:from-white/10 dark:via-white/5 dark:to-saffron-900/40" />}
      {failed ? (
        <div className="absolute inset-0 grid place-items-center text-center text-saffron-800 dark:text-saffron-200">
          <div>
            <ImageOff className="mx-auto h-8 w-8" aria-hidden="true" />
            <p className="mt-2 text-xs font-semibold">Image unavailable</p>
          </div>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition duration-700 ${loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"} ${imgClassName}`}
          {...props}
        />
      )}
    </div>
  );
}
