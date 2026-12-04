'use client';

import { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Search, X, ChevronLeft, ChevronRight, ZoomIn, Users } from 'lucide-react';

export interface LeaderItem {
  id: string;
  name: string;
  role: string;
  message: string;
  imageUrl: string;
}

function getRoleCategory(role: string): string {
  const r = role.toLowerCase();
  if (r.includes('school prefect')) return 'Executive';
  if (r.includes('compound')) return 'Compound';
  if (r.includes('health')) return 'Health';
  if (r.includes('attire')) return 'Attire';
  if (r.includes('sports')) return 'Sports';
  if (r.includes('canteen')) return 'Canteen';
  if (r.includes('language')) return 'Language';
  if (r.includes('chaplain')) return 'Chaplain';
  if (r.includes('library') || r.includes('office') || r.includes('bell')) return 'Library & Bell';
  return 'Other';
}

export default function LeaderGrid({
  leaders,
  emptyTitle = 'Leadership Profiles Coming Soon',
  emptyDescription = 'We are currently updating the student leadership roster. Please check back soon!',
}: {
  leaders: LeaderItem[];
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const categories = useMemo(() => {
    if (leaders.length <= 6) return [];
    const seen = new Set<string>();
    const list = ['All'];
    for (const leader of leaders) {
      const cat = getRoleCategory(leader.role);
      if (!seen.has(cat)) {
        seen.add(cat);
        list.push(cat);
      }
    }
    return list;
  }, [leaders]);

  const filteredLeaders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leaders.filter((leader) => {
      const matchesCat =
        selectedCategory === 'All' || getRoleCategory(leader.role) === selectedCategory;
      const matchesQuery =
        !q ||
        leader.name.toLowerCase().includes(q) ||
        leader.role.toLowerCase().includes(q) ||
        leader.message.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [leaders, searchQuery, selectedCategory]);

  const nextLeader = () =>
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % filteredLeaders.length : null));
  const prevLeader = () =>
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + filteredLeaders.length) % filteredLeaders.length : null
    );

  // Prevent body scrolling & wire keyboard controls when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      else if (e.key === 'ArrowRight') nextLeader();
      else if (e.key === 'ArrowLeft') prevLeader();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, filteredLeaders.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 50) nextLeader();
    else if (diff < -50) prevLeader();
    setTouchStartX(null);
  };

  if (!leaders || leaders.length === 0) {
    return (
      <div
        className="card-static center"
        style={{
          maxWidth: '580px',
          margin: '2.5rem auto',
          padding: '3.25rem 2rem',
        }}
      >
        <div className="icon-badge" style={{ margin: '0 auto 1.25rem' }}>
          <Users size={26} />
        </div>
        <h3 style={{ marginBottom: '0.6rem' }}>{emptyTitle}</h3>
        <p className="text-muted" style={{ margin: 0 }}>
          {emptyDescription}
        </p>
      </div>
    );
  }

  const activeLeader = selectedIndex !== null ? filteredLeaders[selectedIndex] : null;

  return (
    <>
      {/* Search & Category Filter Bar for large rosters */}
      {leaders.length > 6 && (
        <div style={{ marginTop: '2rem', marginBottom: '2rem' }}>
          <div
            style={{
              maxWidth: '440px',
              margin: '0 auto 1.25rem',
              position: 'relative',
            }}
          >
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedIndex(null);
              }}
              placeholder="Search by prefect name or role..."
              aria-label="Search student leaders"
              style={{
                paddingLeft: '2.75rem',
                borderRadius: 'var(--radius-full)',
              }}
            />
          </div>

          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedIndex(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <p
            className="center text-muted"
            style={{ fontSize: '0.88rem', marginTop: '0.9rem' }}
          >
            Showing {filteredLeaders.length} of {leaders.length} student leaders — tap any photo or name to view full portrait
          </p>
        </div>
      )}

      {filteredLeaders.length === 0 ? (
        <div className="card-static center" style={{ maxWidth: '460px', margin: '2rem auto' }}>
          <p className="text-muted" style={{ marginBottom: '1rem' }}>
            No student leaders match &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(265px, 1fr))',
            gap: '1.75rem',
            marginTop: '2rem',
          }}
        >
          {filteredLeaders.map((leader, idx) => (
            <article
              key={leader.id}
              className="card center group-hover-zoom"
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '1.15rem 1.15rem 1.5rem',
              }}
            >
              <div
                onClick={() => setSelectedIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIndex(idx);
                  }
                }}
                aria-label={`View full portrait of ${leader.name}, ${leader.role}`}
                style={{
                  cursor: 'zoom-in',
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '1 / 1',
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '1.1rem',
                    backgroundColor: 'var(--surface-subtle)',
                  }}
                >
                  <Image
                    src={leader.imageUrl}
                    alt={leader.name}
                    fill
                    quality={75}
                    sizes="(max-width: 768px) 100vw, 360px"
                    style={{
                      objectFit: 'cover',
                      objectPosition: 'center 15%',
                    }}
                    className="hover-zoom"
                  />
                  <span
                    style={{
                      position: 'absolute',
                      right: '0.65rem',
                      bottom: '0.65rem',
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
                    <ZoomIn size={16} />
                  </span>
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.45rem' }}>{leader.name}</h3>
              </div>

              <div style={{ marginBottom: '0.75rem' }}>
                <span className="badge" style={{ fontSize: '0.88rem', padding: '0.32rem 0.9rem' }}>
                  {leader.role}
                </span>
              </div>

              <p
                className="text-muted"
                style={{
                  fontSize: '0.98rem',
                  lineHeight: 1.55,
                  fontStyle: 'italic',
                  margin: 0,
                }}
              >
                &ldquo;{leader.message}&rdquo;
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Mobile-optimized instant full-screen Lightbox via createPortal (no backdropFilter blur!) */}
      {activeLeader &&
        selectedIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label={`Portrait of ${activeLeader.name}`}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(4, 15, 16, 0.96)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '4rem 1rem 1.25rem',
              overflow: 'hidden',
            }}
          >
            {/* Click backdrop to close */}
            <div
              style={{ position: 'absolute', inset: 0, cursor: 'zoom-out' }}
              onClick={() => setSelectedIndex(null)}
            />

            {/* Top Counter + Prominent Close Button */}
            <div
              style={{
                position: 'absolute',
                top: '1rem',
                left: '1.25rem',
                right: '1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 10001,
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  color: '#ccfbf1',
                  background: 'rgba(255,255,255,0.1)',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '9999px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                {selectedIndex + 1} / {filteredLeaders.length}
              </span>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close portrait view"
                style={{
                  pointerEvents: 'auto',
                  background: 'var(--primary-solid)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.25)',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                }}
              >
                <X size={22} />
              </button>
            </div>

            {filteredLeaders.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevLeader();
                }}
                aria-label="Previous student leader"
                style={{
                  position: 'absolute',
                  left: '0.75rem',
                  top: '46%',
                  transform: 'translateY(-50%)',
                  zIndex: 10001,
                  background: 'rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  width: '42px',
                  height: '42px',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={22} />
              </button>
            )}

            {/* Instant fit-to-screen portrait without needing to scroll */}
            <div
              style={{
                position: 'relative',
                zIndex: 10000,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                maxWidth: '92vw',
                maxHeight: '100%',
                pointerEvents: 'none',
              }}
            >
              <img
                src={activeLeader.imageUrl}
                alt={activeLeader.name}
                style={{
                  maxWidth: '90vw',
                  maxHeight: '68vh',
                  objectFit: 'contain',
                  pointerEvents: 'auto',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.6)',
                }}
              />

              <div
                style={{
                  marginTop: '1rem',
                  textAlign: 'center',
                  maxWidth: '520px',
                  color: '#ffffff',
                  pointerEvents: 'auto',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    lineHeight: 1.25,
                  }}
                >
                  {activeLeader.name}
                </div>
                <div
                  style={{
                    color: '#5eead4',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                    marginTop: '0.2rem',
                  }}
                >
                  {activeLeader.role}
                </div>
                <p
                  style={{
                    color: 'rgba(240, 253, 250, 0.8)',
                    fontSize: '0.88rem',
                    fontStyle: 'italic',
                    marginTop: '0.35rem',
                  }}
                >
                  &ldquo;{activeLeader.message}&rdquo;
                </p>
              </div>
            </div>

            {filteredLeaders.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextLeader();
                }}
                aria-label="Next student leader"
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '46%',
                  transform: 'translateY(-50%)',
                  zIndex: 10001,
                  background: 'rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  width: '42px',
                  height: '42px',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
