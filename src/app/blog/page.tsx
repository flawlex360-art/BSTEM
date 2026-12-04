import Link from 'next/link';
import { getDb } from '@/lib/db';
import PageHeader from '@/components/PageHeader';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

export const metadata = {
  title: "Learners' Blog",
  description:
    'Stories, poems, robotics journeys, and STEM reflections written by learners of Kpando Anglican STEM Club.',
};

function makeExcerpt(content: string, maxLen = 135): string {
  const clean = content.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trimEnd()}...`;
}

export default async function BlogPage() {
  const db = getDb();
  const blogPosts = db.blogPosts || [];

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Student Voices & Stories"
        title="Learners' Blog"
        subtitle="Creative reflections, project logs, and inspiring experiences written by our brilliant young innovators."
        backgroundImage="/blog-banner.jpg"
      />

      <section className="section bg-light">
        <div className="container">
          {blogPosts.length === 0 ? (
            <div className="card-static center" style={{ maxWidth: '520px', margin: '0 auto', padding: '3.5rem 2rem' }}>
              <div className="icon-badge" style={{ margin: '0 auto 1rem' }}>
                <BookOpen size={24} />
              </div>
              <h3>Coming Soon!</h3>
              <p className="text-muted">
                Check back later to read amazing stories and projects from our STEM club learners.
              </p>
            </div>
          ) : (
            <div className="blog-grid">
              {blogPosts.map((post) => {
                const coverImage = post.imageUrls?.[0] || post.imageUrl || '/default-about.jpg';
                const excerpt = post.excerpt || makeExcerpt(post.content);

                return (
                  <Link
                    href={`/blog/${post.id}`}
                    key={post.id}
                    className="card project-card"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div className="project-media" style={{ height: '235px' }}>
                      <img src={coverImage} alt={post.title} className="project-image" />
                      {post.date && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '0.85rem',
                            left: '0.85rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            background: 'rgba(6, 28, 29, 0.8)',
                            color: '#ccfbf1',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            padding: '0.28rem 0.75rem',
                            borderRadius: '9999px',
                          }}
                        >
                          <Calendar size={13} />
                          <span>{post.date}</span>
                        </span>
                      )}
                    </div>

                    <div className="project-body">
                      {post.author && (
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            fontSize: '0.84rem',
                            fontWeight: 600,
                            color: 'var(--primary)',
                            marginBottom: '0.5rem',
                          }}
                        >
                          <User size={14} />
                          <span>{post.author}</span>
                        </div>
                      )}

                      <h3 style={{ marginBottom: '0.6rem', lineHeight: 1.3 }}>{post.title}</h3>
                      <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.65, flex: 1 }}>
                        {excerpt}
                      </p>

                      <div
                        style={{
                          marginTop: '1.25rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          color: 'var(--primary)',
                        }}
                      >
                        <span>Read Full Story</span>
                        <ArrowRight size={15} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
