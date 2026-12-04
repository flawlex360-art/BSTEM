import { getDb } from '@/lib/db';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  MapPin,
  Calendar,
  Users,
  Cpu,
  BookOpen,
  Camera,
  Quote,
  Award,
  History,
  Mail,
} from 'lucide-react';

import HeroSlideshow from '@/components/HeroSlideshow';
import CardSlideshow from '@/components/CardSlideshow';
import GalleryMarquee from '@/components/GalleryMarquee';
import ServiceIcon from '@/components/ServiceIcon';

const GENERAL_LEADERSHIP_SLIDES = [
  '/general-slide-1.jpg',
  '/general-slide-2.jpg',
  '/general-slide-3.jpg',
  '/general-slide-4.jpg',
  '/general-slide-5.jpg',
  '/general-slide-6.jpg',
  '/general-slide-7.jpg',
  '/general-slide-8.jpg',
  '/general-slide-9.jpg',
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default async function Home() {
  const db = getDb();

  const heroBlock = db.pageBlocks.find((b) => b.pageSlug === 'home' && b.section === 'hero');
  const aboutBlock = db.pageBlocks.find((b) => b.pageSlug === 'home' && b.section === 'about');

  const services = db.services.slice(0, 6);
  const projects = db.projects.slice(0, 3);
  const events = db.events.slice(0, 4);
  const gallery = db.gallery || [];
  const leadership = db.leadership || [];
  const testimonials = db.testimonials || [];
  const generalLeadersCount = db.generalStudentLeadership?.length || 0;
  const stemSlides =
    db.stemStudentLeadership && db.stemStudentLeadership.length > 0
      ? db.stemStudentLeadership.map((s) => s.imageUrl)
      : ['/event-placeholder.jpg'];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <HeroSlideshow>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-eyebrow">
            <Sparkles size={14} />
            <span>Kpando Anglican Basic School • Volta Region, Ghana</span>
          </div>
          <h1>{heroBlock?.title || 'Empowering Learners Through STEM'}</h1>
          <p className="hero-subtitle">
            {heroBlock?.subtitle ||
              'We bridge the digital divide by providing hands-on STEM education, practical engineering, mentorship, and innovation programs.'}
          </p>
          <div className="hero-actions">
            <Link href="/about" className="btn btn-primary">
              <span>Explore Our Mission</span>
              <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="btn btn-ghost-light">
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </HeroSlideshow>

      {/* Impact Stats Strip */}
      <div className="container stats-strip-wrapper">
        <div className="stats-strip">
          <div className="stat-item">
            <div className="stat-icon">
              <BookOpen size={20} />
            </div>
            <div>
              <div className="stat-value">Basic 7–9</div>
              <div className="stat-label">Active JHS Learners</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Cpu size={20} />
            </div>
            <div>
              <div className="stat-value">4+ Fields</div>
              <div className="stat-label">Robotics, Physics &amp; Code</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Users size={20} />
            </div>
            <div>
              <div className="stat-value">{generalLeadersCount} Prefects</div>
              <div className="stat-label">Student Leadership</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Camera size={20} />
            </div>
            <div>
              <div className="stat-value">{gallery.length}+ Photos</div>
              <div className="stat-label">Labs &amp; Excursions</div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="section bg-white">
        <div className="container about-grid">
          <div className="about-text">
            <span className="section-eyebrow">About Us</span>
            <h2>{aboutBlock?.title || 'Building the Next Generation of Innovators'}</h2>
            <p className="text-muted" style={{ fontSize: '1.08rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              {aboutBlock?.content ||
                'Kpando Anglican STEM Club is a youth-driven, impact-focused organization advancing digital equity, hands-on STEM education, and innovation leadership across our school and community.'}
            </p>

            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                marginBottom: '2rem',
              }}
            >
              {[
                'Practical breadboard circuitry, electronics, and DIY engineering',
                'Upcycling everyday materials into working scientific prototypes',
                'Annual Science Fun Day exhibitions & educational field excursions',
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.65rem',
                    fontSize: '0.98rem',
                    fontWeight: 500,
                  }}
                >
                  <CheckCircle2
                    size={19}
                    style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '3px' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link href="/about" className="btn btn-primary">
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="btn btn-secondary">
                <span>See Projects</span>
              </Link>
            </div>
          </div>

          <div className="about-media-frame">
            <img
              src={aboutBlock?.imageUrl || '/default-about.jpg'}
              alt="Kpando Anglican STEM Club students collaborating on a circuit experiment"
              className="about-media-img"
            />
            <div className="about-floating-tag">
              <MapPin size={15} style={{ color: '#5eead4' }} />
              <span>Kpando, Volta Region, Ghana</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services / What We Do */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header center">
            <span className="section-eyebrow">What We Do</span>
            <h2>Hands-On Programs That Spark Curiosity</h2>
            <p>
              Moving beyond textbook theory to cultivate confident problem-solvers, creators, and educators.
            </p>
          </div>

          <div className="services-grid">
            {services.length > 0 ? (
              services.map((service) => (
                <div key={service.id} className="card service-card">
                  <div className="icon-badge">
                    <ServiceIcon title={service.title} icon={service.icon} size={24} />
                  </div>
                  <h3>{service.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.97rem', flex: 1 }}>
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      marginTop: '1.25rem',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: 'var(--primary)',
                    }}
                  >
                    <span>Explore program</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              ))
            ) : (
              <p className="center text-muted">No services listed yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Student Innovation</span>
              <h2 style={{ marginBottom: 0 }}>Featured Projects</h2>
              <p>Real-world experiments, builds, and educator initiatives led by our club.</p>
            </div>
            <Link href="/projects" className="btn btn-secondary">
              <span>View All Projects ({db.projects.length})</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.id} className="card project-card">
                <div className="project-media">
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
                        top: '0.85rem',
                        left: '0.85rem',
                        zIndex: 2,
                        background: 'rgba(6, 28, 29, 0.78)',
                        color: '#ccfbf1',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        padding: '0.28rem 0.7rem',
                        borderRadius: '9999px',
                        border: '1px solid rgba(255,255,255,0.18)',
                      }}
                    >
                      {project.date}
                    </span>
                  )}
                </div>

                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.96rem', margin: 0 }}>
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events (Deep Institutional Teal Band) */}
      <section className="section bg-dark text-white" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="page-header-pattern" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow section-eyebrow-dark">Field Trips &amp; Gatherings</span>
              <h2 style={{ color: '#ffffff', marginBottom: 0 }}>Upcoming Events</h2>
              <p style={{ color: 'rgba(224, 242, 241, 0.8)' }}>
                Educational excursions connecting classroom science to industry and nature.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link href="/events" className="btn btn-accent btn-sm">
                <Calendar size={15} />
                <span>Upcoming Events</span>
              </Link>
              <Link href="/events/past" className="btn btn-ghost-light btn-sm">
                <History size={15} />
                <span>Past Excursions</span>
              </Link>
            </div>
          </div>

          <div className="events-list">
            {events.map((event) => (
              <article key={event.id} className="event-item event-card-dark">
                {(event.imageUrl || (event.imageUrls && event.imageUrls.length > 0)) && (
                  <div
                    style={{
                      width: '210px',
                      height: '148px',
                      flexShrink: 0,
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: '1px solid rgba(255,255,255,0.14)',
                    }}
                  >
                    {event.imageUrls && event.imageUrls.length > 0 ? (
                      <CardSlideshow
                        images={event.imageUrls}
                        alt={event.title}
                        style={{ width: '100%', height: '100%' }}
                      />
                    ) : (
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    )}
                  </div>
                )}

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.85rem',
                      marginBottom: '0.65rem',
                    }}
                  >
                    <span className="event-date-pill">
                      <Calendar size={14} />
                      <span>{event.date || 'TBD'}</span>
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.88rem',
                        color: '#99f6e4',
                        fontWeight: 500,
                      }}
                    >
                      <MapPin size={15} />
                      <span>{event.location}</span>
                    </span>
                  </div>

                  <h3 style={{ color: '#ffffff', marginBottom: '0.5rem' }}>{event.title}</h3>
                  <p style={{ color: 'rgba(224, 242, 241, 0.82)', fontSize: '0.96rem', margin: 0 }}>
                    {event.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery Marquee */}
      <section className="section bg-white" style={{ overflow: 'hidden' }}>
        <div className="container">
          <div className="section-header center" style={{ marginBottom: '1.75rem' }}>
            <span className="section-eyebrow">In Action</span>
            <h2>Our Photo Gallery</h2>
            <p>Moments captured from our labs, workshops, and educational excursions — click any photo to enlarge.</p>
          </div>
        </div>

        {gallery.length > 0 ? (
          <GalleryMarquee images={gallery} />
        ) : (
          <p className="center text-muted">No photos available yet.</p>
        )}

        <div className="container center" style={{ marginTop: '2rem' }}>
          <Link href="/gallery" className="btn btn-primary">
            <Camera size={16} />
            <span>View Full Gallery ({gallery.length} Photos)</span>
          </Link>
        </div>
      </section>

      {/* School & Club Leadership Team */}
      <section className="section bg-subtle">
        <div className="container">
          <div className="section-header center">
            <span className="section-eyebrow">Mentorship &amp; Governance</span>
            <h2>Our Leadership</h2>
            <p>Meet the dedicated school leaders and patrons guiding Kpando Anglican STEM Club.</p>
          </div>

          <div className="leadership-grid">
            {leadership.map((leader) => (
              <article key={leader.id} className="card leader-card center">
                <div className="leader-image-container">
                  <Image
                    src={leader.imageUrl}
                    alt={leader.name}
                    width={124}
                    height={124}
                    className="leader-image"
                  />
                </div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>{leader.name}</h3>
                <div style={{ marginBottom: '0.85rem' }}>
                  <span className="badge">{leader.role}</span>
                </div>
                <p
                  className="text-muted"
                  style={{ fontSize: '0.92rem', lineHeight: 1.6, fontStyle: 'italic', margin: 0 }}
                >
                  &ldquo;{leader.message}&rdquo;
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Student Leadership Showcase */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header center">
            <span className="section-eyebrow">Youth Voices</span>
            <h2>Our Student Leaders</h2>
            <p>Meet the dynamic students leading our STEM Club and serving across Kpando Anglican Basic School.</p>
          </div>

          <div className="student-leadership-showcase">
            {/* STEM Student Leadership */}
            <Link
              href="/stem-student-leadership"
              className="card project-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ position: 'relative', height: '270px', width: '100%' }}>
                <CardSlideshow
                  images={stemSlides}
                  alt="STEM Student Leadership"
                  interval={2500}
                  shuffle
                  objectPosition="center 20%"
                  style={{ width: '100%', height: '100%' }}
                />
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
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <Award size={14} />
                  <span>Club Executives</span>
                </span>
              </div>
              <div className="project-body center" style={{ alignItems: 'center' }}>
                <h3 style={{ color: 'var(--primary)', marginBottom: '0.4rem' }}>STEM Student Leadership</h3>
                <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '1.1rem' }}>
                  Discover the student innovators guiding our club projects, labs, and peer mentorship.
                </p>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: 'var(--primary)',
                  }}
                >
                  <span>View STEM Leaders</span>
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            {/* General Student Leadership */}
            <Link
              href="/general-student-leadership"
              className="card project-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ position: 'relative', height: '270px', width: '100%' }}>
                <CardSlideshow
                  images={GENERAL_LEADERSHIP_SLIDES}
                  alt="Student Leadership"
                  interval={2400}
                  shuffle
                  objectPosition="center 20%"
                  style={{ width: '100%', height: '100%' }}
                />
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
                    color: '#fcd34d',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    padding: '0.3rem 0.8rem',
                    borderRadius: '9999px',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <Users size={14} />
                  <span>{generalLeadersCount} School Prefects</span>
                </span>
              </div>
              <div className="project-body center" style={{ alignItems: 'center' }}>
                <h3 style={{ color: 'var(--primary)', marginBottom: '0.4rem' }}>Student Leadership</h3>
                <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '1.1rem' }}>
                  Meet our full school prefect council championing excellence, discipline, and service.
                </p>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: 'var(--primary)',
                  }}
                >
                  <span>Meet All Prefects</span>
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Community Voices</span>
              <h2 style={{ marginBottom: 0 }}>What People Say</h2>
              <p>Reflections from students, parents, and members of our Kpando community.</p>
            </div>
            <Link href="/testimonials" className="btn btn-secondary">
              <span>All Testimonials</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="testimonials-grid">
            {testimonials.slice(0, 3).map((t) => (
              <article key={t.id} className="card testimonial-card">
                <div>
                  <Quote
                    size={30}
                    style={{ color: 'var(--primary)', opacity: 0.25, marginBottom: '0.85rem' }}
                  />
                  <p style={{ fontSize: '0.98rem', lineHeight: 1.7, color: 'var(--foreground)' }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="testimonial-author">
                  <span className="testimonial-initials">{getInitials(t.author)}</span>
                  <div>
                    <div style={{ fontSize: '0.95rem', lineHeight: 1.2 }}>{t.author}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                      Kpando STEM Community
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partner / Contact CTA Section */}
      <section className="section-compact bg-white">
        <div className="container">
          <div className="cta-banner">
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '680px', margin: '0 auto' }}>
              <span className="section-eyebrow section-eyebrow-dark">Join the Movement</span>
              <h2 style={{ color: '#ffffff', marginBottom: '0.85rem' }}>
                Support Young Innovators in Kpando
              </h2>
              <p
                style={{
                  color: 'rgba(240, 253, 250, 0.88)',
                  fontSize: '1.08rem',
                  marginBottom: '2rem',
                }}
              >
                Whether you&apos;re a parent, alumnus, educator, or partner organization, we welcome your collaboration in equipping our learners with modern STEM tools and opportunities.
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="btn btn-accent">
                  <Mail size={17} />
                  <span>Get in Touch</span>
                </Link>
                <Link href="/blog" className="btn btn-ghost-light">
                  <span>Read Learners&apos; Blog</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
