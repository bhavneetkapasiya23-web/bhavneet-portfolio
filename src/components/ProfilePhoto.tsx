import { useState } from 'react';

interface ProfilePhotoProps {
  src: string;
  alt: string;
  initials: string;
  className?: string;
  initialsClassName?: string;
  /** Optional background class applied only when the image loads (defaults to transparent so cutouts reveal text behind). */
  backdropClassName?: string;
  priority?: boolean;
}

export function ProfilePhoto({
  src,
  alt,
  initials,
  className = '',
  initialsClassName = 'text-sm',
  backdropClassName = 'bg-transparent',
  priority = false,
}: ProfilePhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#DDD9D0] text-[#77736C] font-medium tracking-tight select-none ${className}`}
      >
        <span className={initialsClassName}>{initials}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${backdropClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-top grayscale block"
      />
    </div>
  );
}
