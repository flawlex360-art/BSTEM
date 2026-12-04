import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import {
  Wrench,
  Cpu,
  Magnet,
  Code2,
  Target,
  Sparkles,
  Users,
  ArrowRight,
  Mail,
} from 'lucide-react';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about the Kpando Anglican STEM Club — our mission, practical engineering disciplines, annual Science Fun Day, and leadership.',
};

const DISCIPLINES = [
  {
    icon: Wrench,
    title: 'Practical Engineering & Upcycling',
    description:
      "We believe innovation doesn't require expensive lab equipment. Our members specialize in repurposing everyday materials into functional technology. Past and ongoing projects include constructing wind turbines from recycled blender motors and engineering makeshift rice cookers using foil.",
  },
  {
    icon: Cpu,
    title: 'Electronics & Circuitry',
    description:
      'Students learn the fundamentals of electrical engineering by assembling DIY electronics. Members gain experience working with components like FM radio kits, USB mini humidifiers, and fog volume modules, bringing abstract physics concepts to life.',
  },
  {
    icon: Magnet,
    title: 'Applied Physics',
    description:
      'We move beyond the whiteboard to explore mechanics and magnetism through interactive, hands-on experiments that prove how the physical world operates.',
  },
  {
    icon: Code2,
    title: 'Computing & Software',
    description:
      'Recognizing the importance of digital literacy, the club introduces members to computer programming, with a specific focus on Python and web-based technologies, laying the groundwork for future software development skills.',
  },
];

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Kpando Anglican Basic School"
        title="About the Innovators STEM Club"
        subtitle="The premier science, technology, engineering, and mathematics organization empowering young creators in Kpando, Ghana."
      />

      {/* Intro & Mission */}
      <section className="section bg-white">
        <div className="container" style={{ maxWidth: '980px' }}>
          <div style={{ marginBottom: '3rem' }}>
            <p style={{ fontSize: '1.18rem', lineHeight: 1.85, color: 'var(--foreground)' }}>
              Designed for curious and driven students in the Basic 7, 8, and 9 levels, the club bridges the gap between theoretical textbook science and real-world application. We provide a collaborative space where students transform from passive consumers of technology into active creators, problem-solvers, and critical thinkers.
            </p>
          </div>

          {/* Mission Callout */}
          <div
            className="card-static"
            style={{
              marginBottom: '4rem',
              padding: '2.5rem',
              background: 'var(--surface-subtle)',
              borderLeft: '5px solid var(--primary-solid)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
              <Target size={22} style={{ color: 'var(--primary)' }} />
              <h2 style={{ color: 'var(--primary)', margin: 0, fontSize: '1.5rem' }}>Our Mission</h2>
            </div>
            <p
              style={{
                fontSize: '1.22rem',
                fontStyle: 'italic',
                lineHeight: 1.75,
                margin: 0,
                color: 'var(--foreground)',
              }}
            >
              &ldquo;To demystify science and technology through hands-on learning, empowering the next generation of Ghanaian innovators to solve local problems using practical engineering, computing, and creative resourcefulness.&rdquo;
            </p>
          </div>

          {/* Core Disciplines */}
          <div style={{ marginBottom: '4rem' }}>
            <div className="section-header" style={{ marginBottom: '2rem' }}>
              <span className="section-eyebrow">What Members Learn</span>
              <h2>Core Activities &amp; Disciplines</h2>
              <p>
                Our approach is highly practical, ensuring every member gets their hands dirty building, coding, and experimenting.
              </p>
            </div>

            <div className="two-col-grid">
              {DISCIPLINES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="card service-card">
                    <div className="icon-badge">
                      <Icon size={24} />
                    </div>
                    <h3 style={{ marginBottom: '0.6rem' }}>{item.title}</h3>
                    <p className="text-muted" style={{ fontSize: '0.96rem', lineHeight: 1.7, margin: 0 }}>
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Science Fun Day & Leadership Split */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.75rem',
              marginBottom: '3.5rem',
            }}
          >
            <div
              className="card-static"
              style={{
                background: 'linear-gradient(145deg, #072f2d 0%, #0f5c58 100%)',
                color: '#ffffff',
                border: 'none',
                padding: '2.25rem',
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255,255,255,0.14)',
                  color: '#fcd34d',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.1rem',
                }}
              >
                <Sparkles size={22} />
              </div>
              <h2 style={{ color: '#ffffff', fontSize: '1.65rem', marginBottom: '0.85rem' }}>
                The Science Fun Day
              </h2>
              <p style={{ color: 'rgba(240, 253, 250, 0.9)', lineHeight: 1.75, margin: 0 }}>
                The highlight of our academic calendar is the annual Science Fun Day. This exhibition allows our young innovators to showcase their projects, experiments, and DIY builds to the rest of the school and the Kpando community. It is a celebration of curiosity that encourages public speaking, project management, and peer-to-peer learning.
              </p>
            </div>

            <div className="card-static" style={{ padding: '2.25rem', background: 'var(--surface-subtle)' }}>
              <div className="icon-badge">
                <Users size={22} />
              </div>
              <h2 style={{ fontSize: '1.65rem', marginBottom: '0.85rem' }}>
                Leadership &amp; Guidance
              </h2>
              <p className="text-muted" style={{ lineHeight: 1.75, marginBottom: '1.5rem' }}>
                The Innovators STEM Club is driven by student enthusiasm and structured by dedicated educational leadership. The club operates under the constitution of the JHS Science Innovators Club and is closely guided by its founding Patron <strong>Mr. Eli Nugbemado</strong> and Co-Patron <strong>Mr. Kornutsey Prince</strong>. Together, the leadership team ensures a safe, encouraging, and highly technical environment where every student has the resources and mentorship needed to bring their ideas to life.
              </p>
              <Link
                href="/general-student-leadership"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  color: 'var(--primary)',
                }}
              >
                <span>Meet Our Student Leaders</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Bottom Action Row */}
          <div className="center" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/projects" className="btn btn-primary">
              <span>Explore Student Projects</span>
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              <Mail size={16} />
              <span>Contact the Club</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
