'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BlogSlideshow({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  if (!images || images.length === 0) return null;

  if (images.length === 1) {
    return (
      <div
        style={{
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <img
          src={images[0]}
          alt="Blog post illustration"
          style={{ width: '100%', maxHeight: '540px', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: '#071113',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      <div
        style={{
          display: 'flex',
          transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Article photo ${idx + 1}`}
            style={{ width: '100%', flexShrink: 0, objectFit: 'cover', height: '420px' }}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div
        style={{
          position: 'absolute',
          top: '14px',
          right: '14px',
          padding: '0.28rem 0.75rem',
          borderRadius: '9999px',
          background: 'rgba(6, 28, 29, 0.72)',
          color: '#ffffff',
          fontSize: '0.8rem',
          fontWeight: 600,
        }}
      >
        {currentIndex + 1} / {images.length}
      </div>

      <button
        type="button"
        onClick={handlePrev}
        style={{
          position: 'absolute',
          top: '50%',
          left: '14px',
          transform: 'translateY(-50%)',
          background: 'rgba(6, 28, 29, 0.72)',
          color: '#ffffff',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '50%',
          width: '42px',
          height: '42px',
          padding: 0,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
        aria-label="Previous slide"
      >
        <ChevronLeft size={22} />
      </button>

      <button
        type="button"
        onClick={handleNext}
        style={{
          position: 'absolute',
          top: '50%',
          right: '14px',
          transform: 'translateY(-50%)',
          background: 'rgba(6, 28, 29, 0.72)',
          color: '#ffffff',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '50%',
          width: '42px',
          height: '42px',
          padding: 0,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
        aria-label="Next slide"
      >
        <ChevronRight size={22} />
      </button>

      <div
        style={{
          position: 'absolute',
          bottom: '14px',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        {images.map((_, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            style={{
              width: currentIndex === idx ? '24px' : '9px',
              height: '9px',
              borderRadius: '9999px',
              border: 'none',
              background: currentIndex === idx ? '#2dd4bf' : 'rgba(255,255,255,0.55)',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.25s ease',
            }}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
