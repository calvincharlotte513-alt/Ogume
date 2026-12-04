import React, { useState } from 'react';
import { Archive, Image as ImageIcon } from 'lucide-react';

interface MuseumImageProps {
  src?: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  aspectClass?: string;
  className?: string;
  isPlaceholder?: boolean;
  placeholderLabel?: string;
  priority?: boolean;
}

export const MuseumImage: React.FC<MuseumImageProps> = ({
  src,
  alt,
  caption,
  figureNumber,
  aspectClass = 'aspect-[4/3]',
  className = '',
  isPlaceholder = false,
  placeholderLabel = 'Archival Slot — Flagged for Verified Ogume Contribution',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const showFallback = isPlaceholder || !src || failed;

  return (
    <figure className={`w-full flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#121210] border border-black/10 ${aspectClass}`}
      >
        {showFallback ? (
          <div className="absolute inset-0 w-full h-full ukwuani-lattice-dark flex flex-col items-center justify-center p-6 text-center text-[#FBF9F5]">
            <div className="w-11 h-11 rounded-lg border border-[#C59B4F]/40 flex items-center justify-center mb-4 text-[#C59B4F]">
              {isPlaceholder ? <Archive className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
            </div>
            <p className="museum-kicker text-[#C59B4F] mb-2">
              {isPlaceholder ? 'Verified Media Slot' : 'Visual Plate'}
            </p>
            <p className="font-serif text-xl md:text-2xl font-medium text-[#FBF9F5] max-w-sm leading-snug mb-2">
              {alt}
            </p>
            <p className="text-xs text-[#FBF9F5]/65 max-w-xs">{placeholderLabel}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption className="mt-2.5 text-[13px] font-serif italic text-[#121210]/85 leading-relaxed shrink-0">
          {figureNumber && (
            <span className="not-italic font-mono text-[10px] tracking-[0.14em] uppercase text-[#5B3212] mr-2 tabular-nums">
              {figureNumber}
            </span>
          )}
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
