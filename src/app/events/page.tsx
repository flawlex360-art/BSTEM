import { getDb } from '@/lib/db';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import CardSlideshow from '@/components/CardSlideshow';
import { Calendar, MapPin, History } from 'lucide-react';

export const metadata = {
  title: 'Upcoming Events',
  description:
    'Stay updated with the latest events, excursions, and launches at the Kpando Anglican STEM Club.',
};

export default async function EventsPage() {
  const db = getDb();
  const events = db.events || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Field Trips & Gatherings"
        title="Upcoming Events"
        subtitle="Check out our planned educational excursions, facility tours, and upcoming club activities."
        backgroundImage="/hero.jpg"
      >
        <div style={{ display: 'inline-flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/events" className="btn btn-accent btn-sm">
            <Calendar size={15} />
            <span>Upcoming Events ({events.length})</span>
          </Link>
          <Link href="/events/past" className="btn btn-ghost-light btn-sm">
            <History size={15} />
            <span>Past Events ({db.pastEvents?.length || 0})</span>
          </Link>
        </div>
      </PageHeader>

      <section className="section bg-light">
        <div className="container" style={{ maxWidth: '960px' }}>
          {events.length === 0 ? (
            <div className="card-static center" style={{ padding: '3rem 2rem' }}>
              <p className="text-muted">Check back soon for upcoming events!</p>
            </div>
          ) : (
            <div className="events-list" style={{ gap: '2.25rem' }}>
              {events.map((event) => (
                <article key={event.id} className="card-static" style={{ padding: '2rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span className="badge badge-accent">
                      <Calendar size={14} />
                      <span>{event.date}</span>
                    </span>
                    <span className="badge">
                      <MapPin size={14} />
                      <span>{event.location}</span>
                    </span>
                  </div>

                  <h2 style={{ color: 'var(--foreground)', fontSize: '1.75rem', marginBottom: '0.75rem' }}>
                    {event.title}
                  </h2>
                  <p
                    className="text-muted"
                    style={{ fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.75rem' }}
                  >
                    {event.description}
                  </p>

                  {event.imageUrls && event.imageUrls.length > 0 && (
                    <div
                      style={{
                        width: '100%',
                        height: '380px',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <CardSlideshow
                        images={event.imageUrls}
                        alt={event.title}
                        showDots
                        style={{ width: '100%', height: '100%' }}
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
