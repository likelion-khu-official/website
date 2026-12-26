import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Closing from '@/components/Closing';
import Poster from '@/components/Poster';
import SiteHeader from '@/components/SiteHeader';
import { IDEATHON_PERIOD, projects } from '@/data/projects';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: String(project.id) }));
}

async function findProject(params: Props['params']) {
  const { id } = await params;
  return projects.find((project) => String(project.id) === id);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  if (!project) return {};
  const image = { url: `/og/${project.slug}.png`, width: 1200, height: 630, alt: `${project.title} 포스터` };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: { type: 'article', title: project.title, description: project.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const facts = [
    ['팀', project.team],
    ['기간', IDEATHON_PERIOD],
    ['구성', project.makeup],
  ];

  return (
    <>
      <SiteHeader />
      <main className="page-x pb-20 pt-4 sm:pb-28 sm:pt-8">
        <Link href="/#projects" className="link inline-flex min-h-11 items-center text-[15px] text-white/70">
          모든 프로젝트
        </Link>
        <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,1fr)] lg:gap-14">
          <div className="grid gap-4 sm:grid-cols-2">
            <Poster project={project} side="front" sizes="(max-width: 639px) 92vw, 32vw" eager className="border border-white/15" />
            <Poster project={project} side="about" sizes="(max-width: 639px) 92vw, 32vw" className="border border-white/15" />
          </div>
          <article className="lg:sticky lg:top-10 lg:self-start">
            <h1 className="question-name text-[56px] leading-[1.05] sm:text-[72px]">{project.title}</h1>
            {project.titleEn ? <p className="mt-1 text-lg text-white/60">{project.titleEn}</p> : null}
            <p className="mt-6 text-balance break-keep text-2xl font-medium leading-[1.45] sm:text-[28px]">{project.question}</p>
            <div className="mt-6 space-y-4 break-keep text-[17px] leading-[1.75] text-white/80">
              {project.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-10 border-t border-white/15">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[64px_1fr] gap-4 border-b border-white/15 py-3.5 text-[15px] leading-6">
                  <dt className="text-white/60">{label}</dt>
                  <dd className="break-keep">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </main>
      <Link href={`/projects/${next.id}`} className="question-row">
        <div className="page-x flex min-h-[172px] flex-col justify-center py-8">
          <p className="text-[15px] text-white/60">다음 프로젝트</p>
          <p className="question-name mt-2 text-[40px] leading-none sm:text-[56px]">{next.title}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/projects/${next.slug}-mark.webp`}
          alt=""
          width={next.mark.width}
          height={next.mark.height}
          loading="lazy"
          className="question-mark"
          style={next.mark.bleed ? undefined : { right: 'clamp(20px, 2.4vw, 40px)' }}
        />
      </Link>
      <Closing />
    </>
  );
}
