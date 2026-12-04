import React from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  backgroundPosition?: string;
  children?: React.ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
  backgroundPosition = 'center',
  children,
}: PageHeaderProps) {
  return (
    <section className="page-header">
      {backgroundImage && (
        <>
          <div
            className="page-header-bg"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundPosition,
            }}
          />
          <div className="page-header-overlay" />
        </>
      )}
      <div className="page-header-pattern" />
      <div className="container page-header-inner">
        {eyebrow && <div className="hero-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children && <div style={{ marginTop: '1.75rem' }}>{children}</div>}
      </div>
    </section>
  );
}
