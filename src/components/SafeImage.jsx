import React, { useState } from 'react';

/**
 * Renders high-resolution Unsplash imagery with an elegant dark warm luxury fallback
 * if an image ever fails to load due to network restrictions.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  overlayClassName = 'bg-gradient-to-t from-[#0F0D0C] via-[#0F0D0C]/40 to-transparent',
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#181412] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(201,164,92,0.22),_#181412_65%,_#0F0D0C_100%)] p-6 text-center"
        >
          <div className="border border-[#C9A45C]/25 px-5 py-3 rounded-xl bg-[#0F0D0C]/60">
            <span className="block font-serif text-sm tracking-[0.22em] uppercase text-[#C9A45C]">
              Devicos • Est. 1970
            </span>
            <span className="mt-1 block text-xs text-[#B8AFA6]">{alt}</span>
          </div>
        </div>
      )}
      {overlayClassName && (
        <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />
      )}
    </div>
  );
}
