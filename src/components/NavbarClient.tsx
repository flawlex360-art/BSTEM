'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  Calendar,
  History,
  Users,
  Award,
  MessageSquareQuote,
  Info,
  Mail,
} from 'lucide-react';
import './Navbar.css';

export default function NavbarClient({ siteName }: { siteName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isLeadershipActive =
    pathname.startsWith('/general-student-leadership') ||
    pathname.startsWith('/stem-student-leadership');

  const isEventsActive = pathname.startsWith('/events');
  const isAboutActive = pathname === '/about' || pathname === '/testimonials';

  const toggleMobileSection = (key: string) => {
    setMobileSection((prev) => (prev === key ? null : key));
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link href="/" className="navbar-brand" aria-label={siteName}>
          <span className="brand-emblem">
            <img src="/logo-mark.png" alt="KASC Emblem" className="brand-logo-img logo-for-light" />
            <img src="/logo-mark-white.png" alt="KASC Emblem" className="brand-logo-img logo-for-dark" />
          </span>
          <span className="brand-text">
            <span className="brand-title">Kpando Anglican</span>
            <span className="brand-sub">STEM Club</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-desktop" aria-label="Primary Navigation">
          <Link href="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>

          <div className="nav-dropdown">
            <Link href="/about" className={`nav-link dropbtn ${isAboutActive ? 'active' : ''}`}>
              About <ChevronDown size={15} className="chevron" />
            </Link>
            <div className="dropdown-menu">
              <Link href="/about" className={`dropdown-item ${pathname === '/about' ? 'active' : ''}`}>
                <Info size={16} />
                <span>About the Club</span>
              </Link>
              <Link href="/testimonials" className={`dropdown-item ${pathname === '/testimonials' ? 'active' : ''}`}>
                <MessageSquareQuote size={16} />
                <span>Testimonials</span>
              </Link>
            </div>
          </div>

          <Link href="/services" className={`nav-link ${isActive('/services') ? 'active' : ''}`}>
            Services
          </Link>

          <Link href="/projects" className={`nav-link ${isActive('/projects') ? 'active' : ''}`}>
            Projects
          </Link>

          <div className="nav-dropdown">
            <button type="button" className={`nav-link dropbtn ${isLeadershipActive ? 'active' : ''}`}>
              Leadership <ChevronDown size={15} className="chevron" />
            </button>
            <div className="dropdown-menu">
              <Link
                href="/general-student-leadership"
                className={`dropdown-item ${pathname === '/general-student-leadership' ? 'active' : ''}`}
              >
                <Users size={16} />
                <span>Student Prefects</span>
              </Link>
              <Link
                href="/stem-student-leadership"
                className={`dropdown-item ${pathname === '/stem-student-leadership' ? 'active' : ''}`}
              >
                <Award size={16} />
                <span>STEM Leadership</span>
              </Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <button type="button" className={`nav-link dropbtn ${isEventsActive ? 'active' : ''}`}>
              Events <ChevronDown size={15} className="chevron" />
            </button>
            <div className="dropdown-menu">
              <Link href="/events" className={`dropdown-item ${pathname === '/events' ? 'active' : ''}`}>
                <Calendar size={16} />
                <span>Upcoming Events</span>
              </Link>
              <Link href="/events/past" className={`dropdown-item ${pathname === '/events/past' ? 'active' : ''}`}>
                <History size={16} />
                <span>Past Events</span>
              </Link>
            </div>
          </div>

          <Link href="/gallery" className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}>
            Gallery
          </Link>

          <Link href="/blog" className={`nav-link ${isActive('/blog') ? 'active' : ''}`}>
            Blog
          </Link>
        </nav>

        {/* Right Utility Actions */}
        <div className="navbar-actions">
          <Link href="/contact" className="btn btn-primary btn-sm nav-cta-desktop">
            <Mail size={15} />
            <span>Contact Us</span>
          </Link>

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="theme-toggle-btn"
              aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <nav className="mobile-drawer-nav" aria-label="Mobile Navigation">
          <Link href="/" className={`mobile-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link href="/about" className={`mobile-link ${pathname === '/about' ? 'active' : ''}`}>
            About Us
          </Link>
          <Link href="/services" className={`mobile-link ${isActive('/services') ? 'active' : ''}`}>
            Services
          </Link>
          <Link href="/projects" className={`mobile-link ${isActive('/projects') ? 'active' : ''}`}>
            Projects
          </Link>

          <div className="mobile-accordion">
            <button
              type="button"
              className={`mobile-link mobile-accordion-btn ${isLeadershipActive ? 'active' : ''}`}
              onClick={() => toggleMobileSection('leadership')}
              aria-expanded={mobileSection === 'leadership'}
            >
              <span>Student Leadership</span>
              <ChevronDown
                size={18}
                style={{
                  transform: mobileSection === 'leadership' ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>
            {mobileSection === 'leadership' && (
              <div className="mobile-submenu">
                <Link href="/general-student-leadership" className="mobile-sublink">
                  <Users size={16} /> Student Prefects
                </Link>
                <Link href="/stem-student-leadership" className="mobile-sublink">
                  <Award size={16} /> STEM Leadership
                </Link>
              </div>
            )}
          </div>

          <div className="mobile-accordion">
            <button
              type="button"
              className={`mobile-link mobile-accordion-btn ${isEventsActive ? 'active' : ''}`}
              onClick={() => toggleMobileSection('events')}
              aria-expanded={mobileSection === 'events'}
            >
              <span>Events</span>
              <ChevronDown
                size={18}
                style={{
                  transform: mobileSection === 'events' ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>
            {mobileSection === 'events' && (
              <div className="mobile-submenu">
                <Link href="/events" className="mobile-sublink">
                  <Calendar size={16} /> Upcoming Events
                </Link>
                <Link href="/events/past" className="mobile-sublink">
                  <History size={16} /> Past Events
                </Link>
              </div>
            )}
          </div>

          <Link href="/gallery" className={`mobile-link ${isActive('/gallery') ? 'active' : ''}`}>
            Photo Gallery
          </Link>
          <Link href="/blog" className={`mobile-link ${isActive('/blog') ? 'active' : ''}`}>
            Learners&apos; Blog
          </Link>
          <Link href="/testimonials" className={`mobile-link ${isActive('/testimonials') ? 'active' : ''}`}>
            Testimonials
          </Link>

          <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
            <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>
              <Mail size={16} />
              <span>Contact Us</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
