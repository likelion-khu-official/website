import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Inter } from 'next/font/google';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import Footer from '@/components/sections/Footer';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/data/site';
import { gremlinTrial } from '@/fonts/gremlin';
import { pretendardSite } from '@/fonts/pretendard';
import './globals.css';

const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

const isProduction = process.env.VERCEL_ENV === 'production';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: ['LIKELION KHU'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  dissolutionDate: '2026-12',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ['멋쟁이사자처럼', '멋쟁이사자처럼 경희대', 'LIKELION KHU', '경희대학교', '아이디어톤'],
  verification: { google: 'LNb8vExEsWAZgi-anKmwebNPuUfrvToSq461zpcVroQ' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: SITE_NAME,
    title: `LIKELION KHU | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: isProduction, follow: isProduction },
};

export const viewport: Viewport = { themeColor: '#131313' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ko"
      className={`${geistMono.variable} ${inter.variable} ${gremlinTrial.variable} ${pretendardSite.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
