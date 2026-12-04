'use client';

import { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

interface GalleryImage {
  id: string;
  imageUrl: string;
}

interface GalleryGridProps {
  images: GalleryImage[];
  enableFilters?: boolean;
}

export default function GalleryGrid({ images, enableFilters = false }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'activities' | 'excursions'>('all');

  const hasExcursions = useMemo(
    () => images.some((img) => img.imageUrl.toLowerCase().includes('excursion')),
    [images]
  );

  const filteredImages = useMemo(() => {
    if (!enableFilters || activeFilter === 'all') return images;
    if (activeFilter === 'excursions') {
      return images.filter((img) => img.imageUrl.toLowerCase().includes('excursion'));
    }
    return images.filter((img) => !img.imageUrl.toLowerCase().includes('excursion'));
  }, [images, enableFilters, activeFilter]);

  const nextImage = () =>
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % filteredImages.length : null));
  const prevImage = () =>
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : null
    );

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
  }, [selectedIndex, filteredImages.length]);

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

  const activitiesCount = images.filter((i) => !i.imageUrl.toLowerCase().includes('excursion')).length;
  const excursionsCount = images.length - activitiesCount;

  return (
    <>
      {enableFilters && hasExcursions && (
        <div className="filter-pills" style={{ marginBottom: '2.25rem' }}>
          <button
            type="button"
            className={`filter-pill ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => {
              setActiveFilter('all');
              setSelectedIndex(null);
            }}
          >
            All Photos ({images.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeFilter === 'activities' ? 'active' : ''}`}
            onClick={() => {
              setActiveFilter('activities');
              setSelectedIndex(null);
            }}
          >
            Club Activities &amp; Labs ({activitiesCount})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeFilter === 'excursions' ? 'active' : ''}`}
            onClick={() => {
              setActiveFilter('excursions');
              setSelectedIndex(null);
            }}
          >
            Wli &amp; Afadjato Excursion ({excursionsCount})
          </button>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {filteredImages.map((img, index) => (
          <button
            type="button"
            key={img.id}
            onClick={() => setSelectedIndex(index)}
            aria-label={`Open gallery image ${index + 1}`}
            className="card group-hover-zoom"
            style={{
              padding: 0,
              overflow: 'hidden',
              cursor: 'zoom-in',
              position: 'relative',
              aspectRatio: '4 / 3',
              width: '100%',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'left',
            }}
          >
            <Image
              src={img.imageUrl}
              alt={`Gallery preview ${index + 1}`}
              fill
              quality={75}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="hover-zoom"
              style={{ objectFit: 'cover' }}
            />
            <span
              style={{
                position: 'absolute',
                right: '0.85rem',
                bottom: '0.85rem',
                width: '34px',
                height: '34px',
                borderRadius: '9999px',
                background: 'rgba(6, 28, 29, 0.72)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(255,255,255,0.22)',
              }}
            >
              <Maximize2 size={15} />
            </span>
          </button>
        ))}
      </div>

      {/* Mobile-safe createPortal Lightbox (no backdropFilter blur so mobile never freezes) */}
      {selectedIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged gallery view"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(4, 15, 16, 0.96)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '1rem',
            }}
          >
            <div
              style={{ position: 'absolute', inset: 0, cursor: 'zoom-out' }}
              onClick={() => setSelectedIndex(null)}
            />

            {/* Header bar */}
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
                  padding: '0.4rem 0.95rem',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                {selectedIndex + 1} / {filteredImages.length}
              </span>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                style={{
                  pointerEvents: 'auto',
                  background: 'var(--primary-solid)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '9999px',
                  padding: '0.5rem 1.1rem',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.45)',
                }}
              >
                <X size={18} />
                <span>Close</span>
              </button>
            </div>

            {filteredImages.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                aria-label="Previous image"
                style={{
                  position: 'absolute',
                  left: '1rem',
                  zIndex: 12,
                  background: 'rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  width: '46px',
                  height: '46px',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={24} />
              </button>
            )}

            <div
              style={{
                position: 'relative',
                zIndex: 11,
                maxWidth: '92vw',
                maxHeight: '80vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                pointerEvents: 'none',
              }}
            >
              <img
                src={filteredImages[selectedIndex].imageUrl}
                alt={`Enlarged gallery photo ${selectedIndex + 1}`}
                style={{
                  maxWidth: '100%',
                  maxHeight: '80vh',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
                  pointerEvents: 'auto',
                }}
              />
            </div>

            {filteredImages.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                aria-label="Next image"
                style={{
                  position: 'absolute',
                  right: '1rem',
                  zIndex: 12,
                  background: 'rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  width: '46px',
                  height: '46px',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={24} />
              </button>
            )}

            {filteredImages.length > 1 && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.25rem',
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '0.84rem',
                  pointerEvents: 'none',
                  zIndex: 11,
                }}
              >
                Swipe or use arrow keys to browse
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
