import Link from 'next/link';
import { GITHUB_ORG_URL, INSTAGRAM_URL, SITE_NAME } from '@/data/site';

export default function SiteHeader() {
  return (
    <header className="page-x flex h-16 items-center justify-between gap-6 sm:h-20">
      <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold">
        <span aria-hidden className="brand-mark" />
        <span className="text-[15px] sm:text-base">{SITE_NAME}</span>
      </Link>
      <nav aria-label="바깥 링크" className="hidden items-center gap-6 text-[15px] font-medium sm:flex">
        <a className="link" href={INSTAGRAM_URL}>
          Instagram
        </a>
        <a className="link" href={GITHUB_ORG_URL}>
          GitHub
        </a>
      </nav>
    </header>
  );
}
