import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

export const metadata: Metadata = { title: '없는 페이지' };

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col bg-wall text-ink">
      <SiteHeader />
      <main className="page-x flex flex-1 flex-col justify-center pb-24">
        <h1 className="hero-title whitespace-nowrap">
          이 페이지는
          <br />
          이제 없습니다 <span aria-hidden>);</span>
        </h1>
        <p className="mt-6 max-w-[44ch] break-keep text-lg font-medium leading-[1.65]">
          활동을 마치면서 블로그, 부원 소개, 모집 페이지를 내렸습니다. 여섯 팀이 만든 프로젝트는 첫 화면에
          그대로 있습니다.
        </p>
        <Link href="/" className="btn mt-8 w-fit">
          첫 화면으로
        </Link>
      </main>
    </div>
  );
}
