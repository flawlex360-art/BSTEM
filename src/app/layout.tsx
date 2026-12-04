import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0F5C58' },
    { media: '(prefers-color-scheme: dark)', color: '#071113' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'Kpando Anglican STEM Club | Empowering Learners Through STEM',
    template: '%s | Kpando Anglican STEM Club',
  },
  description:
    'Empowering African Youth Through STEM. Advancing digital equity, hands-on science education, robotics, and innovation leadership at Kpando Anglican Basic School in Kpando, Volta Region, Ghana.',
  keywords: [
    'STEM',
    'Kpando',
    'Ghana',
    'Volta Region',
    'Education',
    'Robotics',
    'Science Club',
    'Anglican',
    'Youth',
    'Technology',
    'Innovation',
  ],
  openGraph: {
    title: 'Kpando Anglican STEM Club',
    description:
      'Empowering learners through hands-on science, technology, engineering, and mathematics in Kpando, Ghana.',
    url: 'https://bstem.vercel.app',
    siteName: 'Kpando Anglican STEM Club',
    images: [
      {
        url: 'https://bstem.vercel.app/logo.png',
        width: 1024,
        height: 559,
      },
    ],
    locale: 'en_GH',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${plusJakarta.variable}`}>
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main style={{ flex: 1 }}>
            {children}
          </main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
