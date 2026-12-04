import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDb } from '@/lib/db';
import BlogSlideshow from '@/components/BlogSlideshow';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';

export async function generateStaticParams() {
  const db = getDb();
  return (
    db.blogPosts?.map((post) => ({
      id: post.id,
    })) || []
  );
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const db = getDb();
  const resolved = await params;
  const post = db.blogPosts?.find((p) => p.id === resolved.id);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: post.title,
    description: post.content.slice(0, 155),
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const db = getDb();
  const resolvedParams = await params;
  const post = db.blogPosts?.find((p) => p.id === resolvedParams.id);

  if (!post) {
    notFound();
  }

  const images = post.imageUrls && post.imageUrls.length > 0
    ? post.imageUrls
    : post.imageUrl
      ? [post.imageUrl]
      : [];
  const coverImage = images[0] || '/blog-banner.jpg';
  const wordCount = post.content.trim().split(/\s+/).length;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 180));
  const otherPosts = (db.blogPosts || []).filter((p) => p.id !== post.id);

  return (
    <div className="animate-fade-in">
      {/* Article Hero */}
      <section className="page-header" style={{ textAlign: 'left', padding: '5rem 0 4.25rem' }}>
        <div
          className="page-header-bg"
          style={{ backgroundImage: `url(${coverImage})` }}
        />
        <div
          className="page-header-overlay"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 28, 29, 0.78) 0%, rgba(6, 28, 29, 0.92) 100%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '840px' }}>
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              marginBottom: '1.75rem',
              color: '#5eead4',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.92rem',
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Learners&apos; Blog</span>
          </Link>

          <h1 style={{ color: '#ffffff', marginBottom: '1.5rem' }}>{post.title}</h1>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '1.25rem',
              color: 'rgba(240, 253, 250, 0.88)',
              fontSize: '0.94rem',
            }}
          >
            {post.author && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
                <User size={16} style={{ color: '#5eead4' }} />
                <span>{post.author}</span>
              </span>
            )}
            {post.date && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Calendar size={16} style={{ color: '#5eead4' }} />
                <span>{post.date}</span>
              </span>
            )}
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Clock size={16} style={{ color: '#5eead4' }} />
              <span>{readMinutes} min read</span>
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="section bg-white">
        <div className="container" style={{ maxWidth: '840px' }}>
          <article>
            {images.length > 0 && (
              <div style={{ marginBottom: '2.75rem' }}>
                <BlogSlideshow images={images} />
              </div>
            )}

            <div
              className="card-static"
              style={{
                padding: '2.25rem',
                whiteSpace: 'pre-line',
                lineHeight: 1.9,
                fontSize: '1.12rem',
                color: 'var(--foreground)',
              }}
            >
              {post.content}
            </div>
          </article>

          {otherPosts.length > 0 && (
            <div style={{ marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border)' }}>
              <h3 style={{ marginBottom: '1.25rem' }}>More from Learners&apos; Blog</h3>
              <div className="blog-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                {otherPosts.map((other) => (
                  <Link
                    key={other.id}
                    href={`/blog/${other.id}`}
                    className="card"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '0.35rem' }}>
                      {other.date}
                    </div>
                    <h4 style={{ marginBottom: '0.35rem' }}>{other.title}</h4>
                    {other.author && (
                      <div className="text-muted" style={{ fontSize: '0.88rem' }}>
                        By {other.author}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
