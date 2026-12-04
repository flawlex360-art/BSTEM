import { getDb } from '@/lib/db';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import LeaderGrid from '@/components/LeaderGrid';
import { ArrowLeft, Users } from 'lucide-react';

export const metadata = {
  title: 'STEM Student Leadership',
  description:
    'Meet the dynamic students leading the next generation of innovators at Kpando Anglican STEM Club.',
};

export default async function StemStudentLeadershipPage() {
  const db = getDb();
  const studentLeadership = db.stemStudentLeadership || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Club Executives"
        title="STEM Student Leadership"
        subtitle="Meet the dynamic student innovators guiding the Kpando Anglican STEM Club's labs, projects, and peer mentorship."
        backgroundImage="/hero.jpg"
      />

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

            <Link href="/general-student-leadership" className="btn btn-primary btn-sm">
              <Users size={15} />
              <span>Meet School Prefects ({db.generalStudentLeadership?.length || 0})</span>
            </Link>
          </div>

          <LeaderGrid
            leaders={studentLeadership}
            emptyTitle="STEM Student Executives Coming Soon"
            emptyDescription="We are preparing the official portraits and profiles for our STEM Club student executives. In the meantime, meet our full school prefect council!"
          />
        </div>
      </section>
    </div>
  );
}
