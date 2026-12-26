import Link from 'next/link';
import ProjectCarousel from '@/components/projects/ProjectCarousel';
import { projects } from '@/data/projects';

export default function Project() {
  return (
    <section
      id="project"
      className="project-section relative flex min-h-[760px] flex-col justify-center overflow-hidden bg-[#131313] px-5 sm:px-10 lg:min-h-[820px] lg:px-16"
    >
      <div className="project-section-inner relative mx-auto w-full max-w-[1440px]">
        <div className="project-section-header scroll-reveal grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="landing-section-kicker">
              Our projects
            </p>
            <h2 className="landing-section-title mt-3 max-w-4xl break-keep">
              아이디어부터 서비스까지
            </h2>
            <p className="landing-section-copy mt-4 max-w-3xl break-keep">
              아이디어 대회 기획부터 직접 개발한 서비스까지, 멋쟁이사자처럼 경희대
              멤버들이 함께 만든 프로젝트를 소개합니다.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex min-h-11 w-fit items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[12px] font-semibold text-white/70 outline-none transition-colors hover:border-accent/50 hover:text-white focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            모든 프로젝트
            <span aria-hidden className="text-base leading-none text-accent transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <div className="project-carousel-shell scroll-reveal" style={{ '--reveal-y': '28px' } as React.CSSProperties}>
          <ProjectCarousel projects={projects} />
        </div>
      </div>
    </section>
  );
}
