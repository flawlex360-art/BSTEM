import { getDb } from '@/lib/db';
import Link from 'next/link';
import LeaderGrid from '@/components/LeaderGrid';
import { ArrowLeft, Award, Users } from 'lucide-react';

export const metadata = {
  title: 'Student Leadership',
  description: 'Meet the student council and prefects leading Kpando Anglican Basic School.',
};

export default async function GeneralStudentLeadershipPage() {
  const db = getDb();
  const studentLeadership = db.generalStudentLeadership || [];

  return (
    <div className="animate-fade-in">
      {/* Preserves user-approved top-centered group banner framing on desktop & mobile */}
      <section
        className="hero leadership-hero"
        style={{
          backgroundImage: 'url(/student-leadership-banner.jpg)',
          backgroundPosition: 'center top',
        }}
      >
        <div
          className="hero-overlay"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 28, 29, 0.08) 0%, rgba(6, 28, 29, 0.25) 45%, rgba(6, 28, 29, 0.88) 100%)',
          }}
        />
        <div className="container hero-content center">
          <div className="hero-eyebrow">
            <Users size={14} />
            <span>{studentLeadership.length} Student Prefects</span>
          </div>
          <h1 style={{ marginBottom: '0.5rem' }}>Student Leadership</h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Meet the student council and prefects leading Kpando Anglican Basic School with discipline and excellence.
          </p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.85rem',
            }}
          >
            <Link href="/" className="btn btn-secondary btn-sm">
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </Link>

            <Link href="/stem-student-leadership" className="btn btn-primary btn-sm">
              <Award size={15} />
              <span>View STEM Student Leadership</span>
            </Link>
          </div>

          <LeaderGrid leaders={studentLeadership} />
        </div>
      </section>
    </div>
  );
}
