import { getDb } from '@/lib/db';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, School, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Kpando Anglican STEM Club in Kpando, Volta Region, Ghana for inquiries, partnerships, and support.',
};

export default async function ContactPage() {
  const db = getDb();
  const phoneDisplay = db.settings.contactPhone || '+233 59 266 4865';
  const phoneHref = '+233592664865';
  const email = db.settings.contactEmail || 'info@kpandoanglicanstem.org';
  const address = db.settings.address || 'Kpando, Volta Region, Ghana';

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Have questions about our STEM programs, upcoming excursions, or how to partner with Kpando Anglican Basic School? We'd love to hear from you."
      />

      <section className="section bg-light">
        <div className="container">
          <div className="contact-grid">
            {/* Direct Contact Channels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <a
                href={`tel:${phoneHref}`}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.15rem',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div className="icon-badge" style={{ marginBottom: 0, flexShrink: 0 }}>
                  <Phone size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--primary)' }}>
                    Phone &amp; Call
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700 }}>
                    {phoneDisplay}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.86rem' }}>
                    Tap to dial directly
                  </div>
                </div>
              </a>

              <a
                href={`https://wa.me/${phoneHref.replace(/[^\d]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.15rem',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div className="icon-badge" style={{ marginBottom: 0, flexShrink: 0 }}>
                  <MessageCircle size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--primary)' }}>
                    WhatsApp
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.12rem', fontWeight: 700 }}>
                    Chat With Club Patrons
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.86rem' }}>
                    Quick responses for parents &amp; partners
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${email}`}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.15rem',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div className="icon-badge" style={{ marginBottom: 0, flexShrink: 0 }}>
                  <Mail size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--primary)' }}>
                    Email
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: 700, wordBreak: 'break-word' }}>
                    {email}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.86rem' }}>
                    For official correspondence &amp; sponsorship
                  </div>
                </div>
              </a>

              <div className="card-static" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.15rem' }}>
                <div className="icon-badge icon-badge-accent" style={{ marginBottom: 0, flexShrink: 0 }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)' }}>
                    School Campus
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700 }}>
                    Kpando Anglican Basic School
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.92rem', marginTop: '0.15rem' }}>
                    {address}
                  </div>
                  <div
                    className="text-muted"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.84rem',
                      marginTop: '0.55rem',
                    }}
                  >
                    <School size={14} />
                    <span>Junior High School (Basic 7–9) STEM Club</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <ContactForm email={email} phoneNumber={phoneHref} />
          </div>
        </div>
      </section>
    </div>
  );
}
