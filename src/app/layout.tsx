import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll/SmoothScroll';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500'],
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['500', '600', '700'],
});

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'MH — Frontend Developer',
  description: 'M Harys Rusty Wibawa — Frontend Developer building cinematic, immersive digital experiences.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    title: 'MH — Frontend Developer',
    description: 'M Harys Rusty Wibawa — Frontend Developer building digital experiences.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <a href="#main-content" className="skipLink">
          Lewati ke konten utama
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
