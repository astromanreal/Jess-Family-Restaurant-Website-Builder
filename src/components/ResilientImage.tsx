import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#153D30]/90 via-[#1B4A3B]/85 to-[#2A261F] text-[#F4EFE4] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#D9AE57]" aria-hidden="true" />
        <span className="font-display text-base font-medium leading-snug">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#ECE4D4] dark:bg-[#1D2420] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
