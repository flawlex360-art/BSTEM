import Link from 'next/link';
import { getDb } from '@/lib/db';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import './Footer.css';

export default async function Footer() {
  const db = getDb();
  const year = new Date().getFullYear();
  const phone = db.settings.contactPhone || '+233 59 266 4865';
  const email = db.settings.contactEmail || 'info@kpandoanglicanstem.org';
  const address = db.settings.address || 'Kpando, Volta Region, Ghana';

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-col footer-brand-col">
          <Link href="/" className="footer-brand-lockup">
            <img
              src="/logo-mark-white.png"
              alt="Kpando Anglican STEM Club emblem"
              className="footer-logo-mark"
            />
            <div>
              <h3 className="footer-brand">{db.settings.siteName}</h3>
              <span className="footer-tagline">Kpando Anglican Basic School</span>
            </div>
          </Link>
          <p className="footer-text">
            {db.settings.footerText ||
              'Advancing digital equity, hands-on STEM education, and youth innovation leadership in Kpando, Volta Region, Ghana.'}
          </p>
          <Link href="/contact" className="footer-cta-link">
            <span>Partner or Support Us</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Explore Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Explore</h4>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About the Club</Link></li>
            <li><Link href="/services">Our Services</Link></li>
            <li><Link href="/projects">Student Projects</Link></li>
            <li><Link href="/gallery">Photo Gallery</Link></li>
            <li><Link href="/blog">Learners&apos; Blog</Link></li>
          </ul>
        </div>

        {/* Community Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Community</h4>
          <ul className="footer-links">
            <li><Link href="/general-student-leadership">Student Prefects</Link></li>
            <li><Link href="/stem-student-leadership">STEM Leadership</Link></li>
            <li><Link href="/events">Upcoming Events</Link></li>
            <li><Link href="/events/past">Past Excursions</Link></li>
            <li><Link href="/testimonials">Testimonials</Link></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact Us</h4>
          <address className="footer-address">
            <p className="footer-contact-row">
              <MapPin size={17} className="footer-contact-icon" />
              <span>{address}</span>
            </p>
            <p className="footer-contact-row">
              <Phone size={17} className="footer-contact-icon" />
              <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
            </p>
            <p className="footer-contact-row">
              <Mail size={17} className="footer-contact-icon" />
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {year} {db.settings.siteName}. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <Link href="/privacy">Privacy Policy</Link>
            <span aria-hidden="true">•</span>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
