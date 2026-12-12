import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function SafeImage({ src, alt, className }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className ?? ''} flex items-center justify-center bg-gradient-to-br from-neutral-800 via-neutral-900 to-black`}
        role="img"
        aria-label={alt}
      >
        <div className="text-center px-6">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/15 ring-1 ring-gold-500/40">
            <span className="text-2xl font-serif text-gold-400">T9</span>
          </div>
          <p className="text-sm font-medium tracking-wide text-gold-300">
            Vintage T9 Golden Dragon
          </p>
          <p className="mt-1 text-xs text-neutral-500">Professional Metal Trimmer</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
