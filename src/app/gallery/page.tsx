import { getDb } from '@/lib/db';
import PageHeader from '@/components/PageHeader';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata = {
  title: 'Photo Gallery',
  description:
    'Browse photos from hands-on STEM labs, workshops, projects, and educational excursions of Kpando Anglican STEM Club.',
};

export default async function GalleryPage() {
  const db = getDb();
  const gallery = db.gallery || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={`${gallery.length} Captured Moments`}
        title="Photo Gallery"
        subtitle="A glimpse into the hands-on STEM activities, projects, and educational excursions of the Kpando Anglican STEM Club. Click any photo to enlarge."
      />

      <section className="section bg-light">
        <div className="container">
          {gallery.length > 0 ? (
            <GalleryGrid images={gallery} enableFilters />
          ) : (
            <div className="card-static center" style={{ maxWidth: '480px', margin: '0 auto' }}>
              <p className="text-muted">No photos available in the gallery yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
