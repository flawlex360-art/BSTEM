'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';

interface CardSlideshowProps {
  images: string[];
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  interval?: number;
  shuffle?: boolean;
  objectPosition?: string;
  showDots?: boolean;
}

export default function CardSlideshow({
  images,
  alt,
  className,
  style,
  interval = 3500,
  shuffle = false,
  objectPosition = 'center',
  showDots = false,
}: CardSlideshowProps) {
  const stableKey = useMemo(() => images.join('|'), [images]);
  const [orderedImages, setOrderedImages] = useState<string[]>(images);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Client-side Fisher-Yates shuffle when requested (avoids hydration mismatch & truly randomizes per visit)
  useEffect(() => {
    if (!shuffle || images.length <= 1) {
      setOrderedImages(images);
      return;
    }
    const copy = [...images];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrderedImages(copy);
    setCurrentIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stableKey, shuffle]);

  useEffect(() => {
    if (orderedImages.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % orderedImages.length);
    }, interval);

    return () => clearInterval(timer);
  }, [orderedImages.length, interval]);

  if (!orderedImages || orderedImages.length === 0) return null;

  const total = orderedImages.length;
  const nextIndex = (currentIndex + 1) % total;
  const prevIndex = (currentIndex - 1 + total) % total;

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'var(--surface-subtle)',
        ...style,
      }}
    >
      {orderedImages.map((img, idx) => {
        // Only mount active, previous, and upcoming slides to avoid downloading 9 huge photos simultaneously
        const shouldMount = total <= 3 || idx === currentIndex || idx === prevIndex || idx === nextIndex;
        if (!shouldMount) return null;

        return (
          <Image
            key={`${img}-${idx}`}
            src={img}
            alt={`${alt} slide ${idx + 1}`}
            fill
            quality={72}
            sizes="(max-width: 768px) 100vw, 520px"
            style={{
              objectFit: 'cover',
              objectPosition,
              opacity: idx === currentIndex ? 1 : 0,
              transition: 'opacity 0.75s ease-in-out',
            }}
          />
        );
      })}

      {showDots && total > 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '6px',
            zIndex: 2,
            padding: '4px 8px',
            borderRadius: '9999px',
            background: 'rgba(6, 28, 29, 0.55)',
          }}
        >
          {orderedImages.map((_, idx) => (
            <span
              key={idx}
              style={{
                width: idx === currentIndex ? '16px' : '6px',
                height: '6px',
                borderRadius: '9999px',
                backgroundColor: idx === currentIndex ? '#2dd4bf' : 'rgba(255,255,255,0.55)',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
