import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  ariaHidden?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  ariaHidden = false,
}) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        role={ariaHidden ? undefined : 'img'}
        aria-label={ariaHidden ? undefined : alt}
        aria-hidden={ariaHidden || undefined}
        className={`bg-gradient-to-br from-[#C3D6E2] via-[#E6F5F6] to-[#B9E4E7] text-[#2A495E] flex flex-col items-center justify-center p-1 select-none ${className}`}
      >
        <Package className="w-5 h-5 opacity-80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-[9px] font-bold mt-0.5 truncate max-w-full">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={ariaHidden || undefined}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};
