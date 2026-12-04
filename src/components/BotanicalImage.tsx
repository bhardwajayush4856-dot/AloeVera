import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface BotanicalImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function BotanicalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: BotanicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sage-wash via-beige to-linen text-forest p-6 text-center"
      >
        <Leaf className="w-8 h-8 text-sage mb-3" strokeWidth={1.5} />
        <p className="font-display text-xl font-semibold text-forest">ALOE GLOW</p>
        <p className="text-xs text-muted mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
