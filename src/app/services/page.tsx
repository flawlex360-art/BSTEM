import { getDb } from '@/lib/db';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import ServiceIcon from '@/components/ServiceIcon';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';

export const metadata = {
  title: 'Our Services',
  description:
    'Explore the educational programs, workshops, and STEM services we offer to empower our community.',
};

export default async function ServicesPage() {
  const db = getDb();
  const services = db.services || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Programs & Outreach"
        title="Our Services"
        subtitle="Comprehensive STEM education programs, educator training, and practical workshops built for students and schools."
        backgroundImage="/hero.jpg"
      />

      {/* Services Grid */}
      <section className="section bg-light">
        <div className="container">
          {services.length === 0 ? (
            <div className="card-static center" style={{ maxWidth: '520px', margin: '0 auto' }}>
              <p className="text-muted">Check back soon for our updated services!</p>
            </div>
          ) : (
            <div className="services-grid">
              {services.map((service, index) => (
                <article key={service.id} className="card service-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div className="icon-badge">
                      <ServiceIcon title={service.title} icon={service.icon} size={25} />
                    </div>
                    <span className="badge">0{index + 1}</span>
                  </div>
                  <h3 style={{ marginBottom: '0.6rem' }}>{service.title}</h3>
                  <p className="text-muted" style={{ lineHeight: 1.7, margin: 0 }}>
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          )}

          {/* Partnership Callout */}
          <div
            className="card-static"
            style={{
              marginTop: '3.5rem',
              padding: '2.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2rem',
              alignItems: 'center',
            }}
          >
            <div>
              <span className="section-eyebrow">Collaborate With Us</span>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
                Bring Practical STEM to Your Learners
              </h2>
              <p className="text-muted" style={{ margin: 0, lineHeight: 1.7 }}>
                We welcome school visits, educator capacity-building workshops, equipment donations, and STEM mentorship partnerships across Kpando and the Volta Region.
              </p>
            </div>
            <div>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                  marginBottom: '1.5rem',
                }}
              >
                {[
                  'Low-cost teaching aids & locally sourced science kits',
                  'Hands-on basic electronics and breadboard clinics',
                  'Student-led STEM demonstrations and exhibitions',
                ].map((pt) => (
                  <li
                    key={pt}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.95rem' }}
                  >
                    <CheckCircle2
                      size={18}
                      style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '3px' }}
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-primary">
                  <Mail size={16} />
                  <span>Contact Us to Learn More</span>
                </Link>
                <Link href="/projects" className="btn btn-secondary">
                  <span>View Our Projects</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
