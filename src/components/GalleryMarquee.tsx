'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

interface GalleryImage {
  id: string;
  imageUrl: string;
}

export default function GalleryMarquee({ images }: { images: GalleryImage[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const nextImage = () =>
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % images.length : null));
  const prevImage = () =>
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextImage();
      else if (e.key === 'ArrowLeft') prevImage();
      else if (e.key === 'Escape') setSelectedIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, images.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 50) nextImage();
    else if (diff < -50) prevImage();
    setTouchStartX(null);
  };

  const marqueeImages = [...images, ...images];

  return (
    <>
      <div
        style={{
          width: '100%',
          overflow: 'hidden',
          padding: '1rem 0 1.5rem',
          position: 'relative',
          maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >
        <div className="animate-marquee" style={{ display: 'flex', gap: '1.25rem', width: 'max-content' }}>
          {marqueeImages.map((img, index) => {
            const originalIndex = index % images.length;
            return (
              <button
                type="button"
                key={`${img.id}-${index}`}
                onClick={() => setSelectedIndex(originalIndex)}
                aria-label={`View gallery photo ${originalIndex + 1}`}
                className="group-hover-zoom"
                style={{
                  position: 'relative',
                  width: '300px',
                  height: '210px',
                  flexShrink: 0,
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  padding: 0,
                  background: 'var(--surface-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'zoom-in',
                }}
              >
                <Image
                  src={img.imageUrl}
                  alt={`Kpando Anglican STEM Club moment ${originalIndex + 1}`}
                  fill
                  quality={72}
                  sizes="300px"
                  className="hover-zoom"
                  style={{ objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    bottom: '0.75rem',
                    width: '32px',
                    height: '32px',
                    borderRadius: '9999px',
                    background: 'rgba(6, 28, 29, 0.72)',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <Maximize2 size={14} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery photo preview"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(4, 15, 16, 0.96)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '1rem',
            }}
          >
            <div
              style={{ position: 'absolute', inset: 0, cursor: 'zoom-out' }}
              onClick={() => setSelectedIndex(null)}
            />

            {/* Top Bar */}
            <div
              style={{
                position: 'absolute',
                top: '1.25rem',
                left: '1.25rem',
                right: '1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 12,
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  color: '#ccfbf1',
                  background: 'rgba(255,255,255,0.1)',
                  padding: '0.4rem 0.9rem',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                {selectedIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                style={{
                  pointerEvents: 'auto',
                  width: '44px',
                  height: '44px',
                  padding: 0,
                  borderRadius: '50%',
                  background: 'var(--primary-solid)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.45)',
                }}
              >
                <X size={22} />
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Previous photo"
              style={{
                position: 'absolute',
                left: '1rem',
                zIndex: 12,
                width: '46px',
                height: '46px',
                padding: 0,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.14)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.22)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={24} />
            </button>

            <div
              style={{
                position: 'relative',
                zIndex: 11,
                maxWidth: '92vw',
                maxHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <img
                src={images[selectedIndex].imageUrl}
                alt={`Gallery preview ${selectedIndex + 1}`}
                style={{
                  maxWidth: '100%',
                  maxHeight: '80vh',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
                  pointerEvents: 'auto',
                }}
              />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next photo"
              style={{
                position: 'absolute',
                right: '1rem',
                zIndex: 12,
                width: '46px',
                height: '46px',
                padding: 0,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.14)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.22)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={24} />
            </button>
          </div>,
          document.body
        )}
    </>
  );
}
