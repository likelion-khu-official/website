import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Closing from '@/components/Closing';
import Poster from '@/components/Poster';
import SiteHeader from '@/components/SiteHeader';
import { projects } from '@/data/projects';
import { FULLSTACK_URL, REPO_URL, season, tracks } from '@/data/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

function Hero() {
  return (
    <div className="flex min-h-[100svh] flex-col bg-wall text-ink">
      <SiteHeader />
      <section className="flex flex-1 flex-col justify-between gap-10 pt-6 sm:pt-8" aria-labelledby="hero-title">
        <div className="page-x grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-end xl:gap-12">
          <h1 id="hero-title" className="hero-title rise whitespace-nowrap">
            우리가 만든 것은
            <br />
            여기 남습니다 <span aria-hidden>);</span>
          </h1>
          <p className="rise break-keep max-w-[40em] text-[17px] font-medium leading-[1.65] sm:text-lg xl:pb-4" style={{ '--i': 1 } as React.CSSProperties}>
            멋쟁이사자처럼 경희대학교는 2026년 14기를 끝으로 활동을 마쳤습니다. 마지막 기수의 여섯 팀이
            직접 기획하고 만든 포스터를 이곳에 걸어 둡니다.
          </p>
        </div>
        <ul className="poster-rail page-x pb-10 sm:pb-12" aria-label="프로젝트 포스터">
          {projects.map((project, index) => (
            <li key={project.id} className="rise" style={{ '--i': index + 2 } as React.CSSProperties}>
              <Link href={`/projects/${project.id}`} className="poster-card">
                <Poster project={project} side="front" sizes="(max-width: 767px) 74vw, 16vw" eager />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Questions() {
  return (
    <section id="projects" className="bg-black pb-20 pt-20 sm:pb-28 sm:pt-28" aria-labelledby="questions-title">
      <div className="page-x">
        <h2 id="questions-title" className="break-keep text-[32px] font-semibold leading-tight sm:text-5xl">
          여섯 팀이 붙잡은 질문
        </h2>
      </div>
      <ul className="mt-10 border-b border-white/15 sm:mt-14">
        {projects.map((project) => (
          <li key={project.id}>
            <Link href={`/projects/${project.id}`} className="question-row">
              <div className="page-x grid gap-3 py-8 lg:min-h-[172px] lg:grid-cols-[minmax(200px,300px)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:py-6">
                <div>
                  <p className="question-name text-[32px] leading-none sm:text-[40px]">{project.title}</p>
                  <p className="mt-2 text-[15px] text-white/60">팀 {project.team}</p>
                </div>
                <div
                  className="question-text"
                  style={{ '--mark-width': `${Math.round((project.mark.width / project.mark.height) * 132)}px` } as CSSProperties}
                >
                  <p className="max-w-[22em] text-balance break-keep text-[21px] font-medium leading-[1.45] text-white sm:text-[28px] lg:text-[32px]">
                    {project.question}
                  </p>
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/projects/${project.slug}-mark.webp`}
                alt=""
                width={project.mark.width}
                height={project.mark.height}
                loading="lazy"
                className="question-mark"
                style={project.mark.bleed ? undefined : { right: 'clamp(20px, 2.4vw, 40px)' }}
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Season() {
  return (
    <section id="season" className="bg-paper py-20 text-ink sm:py-28" aria-labelledby="season-title">
      <div className="page-x">
        <h2 id="season-title" className="break-keep text-[32px] font-semibold leading-tight sm:text-5xl sm:leading-[1.15]">
          배우던 것은 달라도
          <br />
          한 팀이었습니다
        </h2>
        <dl className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {tracks.map((track) => (
            <div key={track.name} className="border-t-2 border-ink pt-4">
              <dt className="text-xl font-semibold">{track.name}</dt>
              <dd className="mt-2 break-keep text-[17px] leading-relaxed text-ink/75">{track.line}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-20 text-xl font-semibold sm:mt-24">14기 연간 일정</h3>
        <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
          {season.map((item) => (
            <li key={item.month}>
              <p className={`font-latin text-[56px] leading-none lg:text-[72px] ${item.highlight ? 'text-wall' : ''}`}>
                {item.month}
                <span className="ml-1 font-sans text-lg font-semibold">월</span>
              </p>
              <p className="mt-3 break-keep text-[17px] font-medium">{item.event}</p>
              {item.highlight ? (
                <p className="mt-1 break-keep text-[15px] leading-snug text-ink/70">위 포스터가 이때 나왔습니다</p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BuiltHere() {
  return (
    <section className="bg-black py-20 sm:py-28" aria-labelledby="built-title">
      <div className="page-x grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <h2 id="built-title" className="max-w-[14ch] break-keep text-[32px] font-semibold leading-tight sm:text-5xl sm:leading-[1.15]">
          이 사이트도 부원들이 직접 만들었습니다
        </h2>
        <div className="max-w-[58ch] break-keep text-[17px] leading-[1.75] text-white/80 sm:text-lg sm:leading-[1.75]">
          <p>
            2026년 6월부터 여덟 명이 기획, 디자인, 프론트엔드, 백엔드, 인프라를 나눠 맡았습니다. 부원이
            로그인해 글을 쓰고 운영진이 모집을 관리하는 서비스로 만들어 운영했고, 활동을 마치면서 지금의
            정적 페이지로 옮겼습니다.
          </p>
          <p className="mt-4">
            서비스로 운영하던 때의 코드는 지우지 않고 공개해 두었습니다. 동아리 사이트를 처음 만드는
            분에게 참고가 되면 좋겠습니다.
          </p>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-medium text-white">
            <a className="link underline" href={FULLSTACK_URL}>
              서비스 시절의 코드
            </a>
            <a className="link underline" href={REPO_URL}>
              지금 이 페이지의 코드
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Questions />
        <Season />
        <BuiltHere />
      </main>
      <Closing />
    </>
  );
}
