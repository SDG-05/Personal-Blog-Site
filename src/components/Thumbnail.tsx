import { useState } from 'react';

interface ThumbnailProps {
  src?: string;
  alt: string;
  className?: string;
  label?: string;
}

export function Thumbnail({ src, alt, className = '', label = 'image' }: ThumbnailProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src && src.trim() && !failed);

  return (
    <div className={`thumb ${className}`.trim()} aria-hidden={!showImage}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}
