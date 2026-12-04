import { getDb } from '@/lib/db';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import GalleryGrid from '@/components/GalleryGrid';
import { Calendar, MapPin, History } from 'lucide-react';

export const metadata = {
  title: 'Past Events',
  description: 'View the successful launches, excursions, and activities we have held in the past.',
};

export default async function PastEventsPage() {
  const db = getDb();
  const events = db.pastEvents || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Memories & Milestones"
        title="Past Events & Excursions"
        subtitle="Take a look back at our previous educational tours, club launches, and community highlights."
        backgroundImage="/excursion-1.jpg"
      >
        <div style={{ display: 'inline-flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/events" className="btn btn-ghost-light btn-sm">
            <Calendar size={15} />
            <span>Upcoming Events ({db.events?.length || 0})</span>
          </Link>
          <Link href="/events/past" className="btn btn-accent btn-sm">
            <History size={15} />
            <span>Past Events ({events.length})</span>
          </Link>
        </div>
      </PageHeader>

      <section className="section bg-light">
        <div className="container">
          {events.length === 0 ? (
            <div className="card-static center" style={{ maxWidth: '520px', margin: '0 auto' }}>
              <p className="text-muted">Check back soon for past events!</p>
            </div>
          ) : (
            <div className="events-list" style={{ gap: '2.5rem' }}>
              {events.map((event) => {
                // Avoid rendering 3 identical copies if placeholder image was repeated
                const uniqueUrls = event.imageUrls
                  ? Array.from(new Set(event.imageUrls))
                  : [];

                return (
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

                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{event.title}</h2>
                    <p
                      className="text-muted"
                      style={{ fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.75rem' }}
                    >
                      {event.description}
                    </p>

                    {uniqueUrls.length > 0 && (
                      <GalleryGrid
                        images={uniqueUrls.map((url, idx) => ({
                          id: `${event.id}-img-${idx}`,
                          imageUrl: url,
                        }))}
                      />
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
