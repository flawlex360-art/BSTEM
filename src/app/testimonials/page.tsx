import Link from 'next/link';
import { getDb } from '@/lib/db';
import PageHeader from '@/components/PageHeader';
import { Quote, Mail } from 'lucide-react';

export const metadata = {
  title: 'Testimonials',
  description: 'Hear from students, parents, and community members about the Kpando Anglican STEM Club.',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export default async function TestimonialsPage() {
  const db = getDb();
  const testimonials = db.testimonials || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Community Voices"
        title="What People Say"
        subtitle="Hear directly from our learners, parents, and community members experiencing the impact of hands-on STEM."
        backgroundImage="/project-2.jpg"
      />

      <section className="section bg-light">
        <div className="container">
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <article key={t.id} className="card testimonial-card">
                <div>
                  <Quote
                    size={32}
                    style={{ color: 'var(--primary)', opacity: 0.25, marginBottom: '0.85rem' }}
                  />
                  <p style={{ fontSize: '1.02rem', lineHeight: 1.75, fontStyle: 'italic', margin: 0 }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="testimonial-author">
                  <span className="testimonial-initials">{getInitials(t.author)}</span>
                  <div>
                    <div style={{ fontSize: '0.96rem', lineHeight: 1.2 }}>{t.author}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                      Kpando STEM Community
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="center" style={{ marginTop: '3.5rem' }}>
            <Link href="/contact" className="btn btn-primary">
              <Mail size={16} />
              <span>Share Your Story or Connect With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
