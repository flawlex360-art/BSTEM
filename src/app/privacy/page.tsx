import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy',
  description:
    'Comprehensive Privacy Policy and Data Protection standards for the Kpando Anglican STEM Club.',
};

const POLICY_SECTIONS = [
  {
    num: '1',
    title: 'Information We Collect',
    paragraphs: [
      'We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our activities, when you participate in activities on the website, or otherwise when you contact us. The personal information that we collect depends on the context of your interactions with us and the website.',
    ],
    bullets: [
      {
        label: 'Personal Information Provided by You:',
        text: 'We collect names, phone numbers, email addresses, mailing addresses, contact preferences, educational affiliations, and other similar information.',
      },
      {
        label: 'Media and Photography:',
        text: 'During club events, meetings, and activities, we may capture photographs and video recordings for promotional, educational, and reporting purposes.',
      },
      {
        label: 'Automatically Collected Data:',
        text: 'We automatically collect certain information when you visit, use, or navigate the website. This information does not reveal your specific identity but may include device and usage information, such as your IP address, browser and device characteristics, operating system, language preferences, and referring URLs.',
      },
    ],
  },
  {
    num: '2',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use personal information collected via our website for organizational purposes in reliance on our legitimate educational interests, with your consent, and/or for compliance with our legal obligations.',
    ],
    bullets: [
      {
        label: 'To facilitate account creation and logon process:',
        text: 'If you choose to link your account with a third-party account, we use the authorized information to facilitate sign-in.',
      },
      {
        label: 'To post testimonials and leadership profiles:',
        text: 'We publish testimonials, leadership roles, and club achievements on our website with appropriate consent.',
      },
      {
        label: 'To communicate with you:',
        text: 'We may send updates regarding club meetings, STEM project deadlines, new initiatives, and administrative information.',
      },
      {
        label: 'To protect our website and improve services:',
        text: 'We use operational diagnostics and aggregated usage insights to keep our site secure and improve user experience.',
      },
    ],
  },
  {
    num: '3',
    title: 'Information Sharing and Disclosure',
    paragraphs: [
      'We do not sell, rent, or trade your personal information. We may process or share data only under the following bases:',
    ],
    bullets: [
      { label: 'Consent:', text: 'When you have given specific consent to use your personal information for a stated purpose.' },
      { label: 'Legitimate Interests:', text: 'When reasonably necessary to achieve legitimate educational and organizational goals.' },
      { label: 'Legal Obligations:', text: 'Where legally required to comply with applicable law, governmental requests, or court processes.' },
      { label: 'Vital Interests:', text: 'When necessary to investigate, prevent, or address threats to the safety of any person or policy violations.' },
    ],
  },
  {
    num: '4',
    title: 'Cookies and Web Beacons',
    paragraphs: [
      'We may use cookies and similar technologies to remember preferences (such as dark/light theme selection), administer our site, and improve your browsing experience.',
    ],
  },
  {
    num: '5',
    title: 'Data Retention and Security',
    paragraphs: [
      'We retain personal information only for as long as necessary for the educational and administrative purposes set out in this policy, unless a longer retention period is required by law.',
      'We implement appropriate technical and organizational safeguards designed to protect personal information we process. However, no electronic transmission over the Internet can be guaranteed to be 100% secure.',
    ],
  },
  {
    num: '6',
    title: "Children's Privacy and Educational Data",
    paragraphs: [
      'Given our nature as a school-based club, we frequently interact with students and strictly adhere to regional and national educational data protection standards. We do not knowingly solicit personal data from children under 13 years of age without verifiable parental or school consent. If we learn that such data was collected without proper consent, we will promptly remove it from our records.',
    ],
  },
  {
    num: '7',
    title: 'What Are Your Privacy Rights?',
    paragraphs: [
      'Depending on your location, you may have rights regarding your personal information, including requesting access, correction, restriction, or erasure of your data. To make such a request, please reach out using the contact details below.',
    ],
  },
  {
    num: '8',
    title: 'Updates to This Policy',
    paragraphs: [
      'We may update this privacy policy from time to time. Any updated version will be effective as soon as it is published on this page. We encourage you to review this policy periodically.',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Data Protection"
        title="Privacy Policy"
        subtitle="Comprehensive data protection and student privacy guidelines for the Kpando Anglican STEM Club."
      />

      <section className="section bg-light">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="card-static" style={{ padding: '2.75rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                paddingBottom: '1.5rem',
                marginBottom: '2rem',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <ShieldCheck size={22} style={{ color: 'var(--primary)' }} />
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                Effective Date: June 30, 2024
              </span>
            </div>

            <p style={{ lineHeight: 1.8, marginBottom: '2rem', color: 'var(--foreground)' }}>
              Welcome to the Kpando Anglican STEM Club (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). We are committed to protecting your personal information and your right to privacy. This Privacy Policy governs the practices of our website and associated digital platforms.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
              {POLICY_SECTIONS.map((sec) => (
                <section key={sec.num}>
                  <h2
                    style={{
                      color: 'var(--primary)',
                      fontSize: '1.35rem',
                      paddingBottom: '0.55rem',
                      marginBottom: '1rem',
                      borderBottom: '1.5px solid var(--border)',
                    }}
                  >
                    {sec.num}. {sec.title}
                  </h2>
                  {sec.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-muted"
                      style={{ lineHeight: 1.8, marginBottom: i < sec.paragraphs.length - 1 ? '0.9rem' : 0 }}
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul
                      style={{
                        paddingLeft: '1.35rem',
                        marginTop: '0.9rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem',
                        lineHeight: 1.75,
                        color: 'var(--text-muted)',
                      }}
                    >
                      {sec.bullets.map((b) => (
                        <li key={b.label}>
                          <strong style={{ color: 'var(--foreground)' }}>{b.label}</strong> {b.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <section>
                <h2
                  style={{
                    color: 'var(--primary)',
                    fontSize: '1.35rem',
                    paddingBottom: '0.55rem',
                    marginBottom: '1rem',
                    borderBottom: '1.5px solid var(--border)',
                  }}
                >
                  9. Contact Us
                </h2>
                <p className="text-muted" style={{ lineHeight: 1.8, marginBottom: '1rem' }}>
                  If you have questions or comments about this policy, please email{' '}
                  <a href="mailto:info@kpandoanglicanstem.org" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                    info@kpandoanglicanstem.org
                  </a>{' '}
                  or write to:
                </p>
                <div
                  style={{
                    padding: '1.15rem 1.4rem',
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    display: 'inline-block',
                    lineHeight: 1.7,
                  }}
                >
                  <strong>Kpando Anglican STEM Club</strong>
                  <br />
                  Kpando Anglican Junior High School
                  <br />
                  Volta Region, Ghana
                </div>
              </section>
            </div>

            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
              <Link href="/" className="btn btn-primary">
                <ArrowLeft size={16} />
                <span>Return to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
