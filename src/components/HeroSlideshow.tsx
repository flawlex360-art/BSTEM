'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const HERO_IMAGES = [
  { src: '/new-slide-1.jpg', alt: 'Kpando Anglican STEM Club students building breadboard circuits' },
  { src: '/new-slide-2.png', alt: 'Hands-on classroom science demonstration at Kpando Anglican Basic School' },
  { src: '/new-slide-3.jpg', alt: 'Students collaborating on practical electricity experiments' },
];

export default function HeroSlideshow({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      {HERO_IMAGES.map((img, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={img.src}
            aria-hidden={!isActive}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'scale(1)' : 'scale(1.06)',
              transition: 'opacity 1.1s ease-in-out, transform 6.5s ease-out',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={index === 0}
              quality={80}
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        );
      })}

      {children}

      {/* Slide Indicator Pills */}
      <div
        aria-label="Hero slide indicators"
        style={{
          position: 'absolute',
          bottom: '4.4rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          zIndex: 3,
        }}
      >
        {HERO_IMAGES.map((img, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`View slide ${index + 1}`}
              aria-current={isActive ? 'true' : undefined}
              style={{
                width: isActive ? '32px' : '10px',
                height: '10px',
                padding: 0,
                borderRadius: '9999px',
                border: 'none',
                backgroundColor: isActive ? '#2dd4bf' : 'rgba(255, 255, 255, 0.45)',
                transition: 'width 0.3s ease, background-color 0.3s ease',
                cursor: 'pointer',
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
