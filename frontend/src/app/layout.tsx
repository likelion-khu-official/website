import type { Metadata, Viewport } from 'next';
import { Anton, Black_Han_Sans } from 'next/font/google';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/data/site';
import './globals.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton' });
const blackHan = Black_Han_Sans({ weight: '400', subsets: ['latin'], variable: '--font-black-han' });

const isProduction = process.env.VERCEL_ENV === 'production';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: ['LIKELION KHU'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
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
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: isProduction, follow: isProduction },
};

export const viewport: Viewport = { themeColor: '#ff5000' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${anton.variable} ${blackHan.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
