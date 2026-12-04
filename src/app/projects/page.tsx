import { getDb } from '@/lib/db';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import CardSlideshow from '@/components/CardSlideshow';
import { Calendar, ArrowRight, Camera } from 'lucide-react';

export const metadata = {
  title: 'Our Projects',
  description: 'Explore the innovative STEM projects and solutions created by our club members.',
};

export default async function ProjectsPage() {
  const db = getDb();
  const projects = db.projects || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Hands-On Innovation"
        title="Our Projects"
        subtitle="Discover the creative builds, electronics prototypes, educator workshops, and live science experiments led by our students."
        backgroundImage="/hero.jpg"
      />

      <section className="section bg-light">
        <div className="container">
          {projects.length === 0 ? (
            <div className="card-static center" style={{ maxWidth: '520px', margin: '0 auto' }}>
              <p className="text-muted">Check back soon for new projects!</p>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem',
              }}
            >
              {projects.map((project) => (
                <article key={project.id} className="card project-card">
                  <div className="project-media" style={{ height: '250px' }}>
                    {project.imageUrls && project.imageUrls.length > 0 ? (
                      <CardSlideshow
                        images={project.imageUrls}
                        alt={project.title}
                        showDots
                        style={{ width: '100%', height: '100%' }}
                      />
                    ) : (
                      project.imageUrl && (
                        <img src={project.imageUrl} alt={project.title} className="project-image" />
                      )
                    )}
                    {project.date && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '0.9rem',
                          left: '0.9rem',
                          zIndex: 2,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          background: 'rgba(6, 28, 29, 0.8)',
                          color: '#ccfbf1',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          padding: '0.3rem 0.8rem',
                          borderRadius: '9999px',
                          border: '1px solid rgba(255,255,255,0.18)',
                        }}
                      >
                        <Calendar size={13} />
                        <span>{project.date}</span>
                      </span>
                    )}
                  </div>

                  <div className="project-body">
                    <h3 style={{ marginBottom: '0.55rem' }}>{project.title}</h3>
                    <p className="text-muted" style={{ lineHeight: 1.7, margin: 0 }}>
                      {project.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div
            className="center"
            style={{
              marginTop: '3.5rem',
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <Link href="/gallery" className="btn btn-primary">
              <Camera size={16} />
              <span>Browse Photo Gallery</span>
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              <span>Support a Project</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
