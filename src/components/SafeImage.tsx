import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-[#0C1222] to-slate-950 text-slate-300 p-6 border border-slate-800/80"
      >
        <div className="w-11 h-11 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
          <Layers className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-slate-200 text-center">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
