import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import BackLink from '@/components/BackLink';

export const metadata: Metadata = { title: '없는 페이지' };

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] w-full flex-col bg-background text-white">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-24 pt-10 sm:px-8 lg:px-10">
        <p className="landing-section-kicker">404</p>
        <h1 className="landing-section-title mt-3 break-keep">없는 페이지입니다</h1>
        <p className="landing-section-copy mt-4 max-w-xl break-keep">
          활동을 마치면서 블로그와 멤버 소개, 모집 페이지를 내렸습니다. 14기가 만든 프로젝트는 그대로 볼 수
          있습니다.
        </p>
        <div className="mt-6 flex gap-6">
          <BackLink />
          <BackLink href="/projects">프로젝트 목록</BackLink>
        </div>
      </main>
    </div>
  );
}
