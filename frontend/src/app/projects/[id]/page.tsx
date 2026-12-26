import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectImageGallery from '@/components/projects/ProjectImageGallery';
import BackLink from '@/components/BackLink';
import { PROJECT_PERIOD, projects, type ProjectSummary } from '@/data/projects';
import { SITE_NAME } from '@/data/site';

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: String(project.id) }));
}

function findProject(rawId: string) {
  return projects.find((project) => String(project.id) === rawId);
}

function ProjectPreview({
  project,
  direction,
}: {
  project: ProjectSummary;
  direction: 'previous' | 'next';
}) {
  const isPrevious = direction === 'previous';

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group grid min-w-0 grid-cols-[88px_minmax(0,1fr)] items-center gap-4 rounded-xl border border-white/10 p-3 outline-none transition-colors hover:border-white/25 hover:bg-white/[0.025] focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none sm:grid-cols-[104px_minmax(0,1fr)]"
      aria-label={`${isPrevious ? '이전' : '다음'} 프로젝트: ${project.title}`}
    >
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-[#0d0d0d]">
        {/* 목록의 원본 이미지를 작은 미리보기에서도 자르지 않는다. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.representativeImageUrl}
          alt=""
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-white/40">{isPrevious ? '← 이전 프로젝트' : '다음 프로젝트 →'}</p>
        <p className="mt-1.5 truncate font-semibold text-white transition-colors group-hover:text-accent motion-reduce:transition-none">
          {project.title}
        </p>
        <p className="mt-1 line-clamp-1 text-xs text-white/45">{project.summary}</p>
      </div>
    </Link>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).id);
  if (!project) return {};

  const image = { url: `/og/${project.slug}.png`, width: 1200, height: 630, alt: project.title };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      siteName: SITE_NAME,
      title: project.title,
      description: project.summary,
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.summary,
      images: [image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = findProject((await params).id);
  if (!project) notFound();

  const projectIndex = projects.indexOf(project);
  const previousProject = projects[projectIndex - 1] ?? null;
  const nextProject = projects[projectIndex + 1] ?? null;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-6 sm:px-8 sm:pt-10 lg:px-10">
      <BackLink href="/projects">프로젝트 목록</BackLink>

      <div className="mt-4 grid gap-8 sm:mt-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(340px,0.7fr)] lg:items-start lg:gap-12 xl:gap-16">
        <section className="min-w-0 lg:sticky lg:top-24" aria-labelledby="project-images">
          <h2 id="project-images" className="sr-only">
            프로젝트 이미지
          </h2>
          <ProjectImageGallery title={project.title} images={project.images} />
        </section>

        <article className="min-w-0 lg:pt-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/50">
            <span>{project.cohort}기</span>
            <span aria-hidden className="text-white/20">·</span>
            <span>{PROJECT_PERIOD}</span>
          </div>

          <h1 className="mt-3 break-words text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-[44px]">
            {project.title}
          </h1>
          <p className="mt-4 break-keep break-words text-base leading-7 text-white/70 sm:text-lg sm:leading-8 lg:text-base lg:leading-7 xl:text-lg xl:leading-8">
            {project.summary}
          </p>

          <section className="mt-8 border-t border-white/15 pt-5" aria-labelledby="project-about">
            <h2 id="project-about" className="text-sm font-semibold text-white">
              프로젝트 소개
            </h2>
            {project.about.map((paragraph) => (
              <p key={paragraph} className="mt-3 break-keep text-sm leading-7 text-white/60 sm:text-[15px]">
                {paragraph}
              </p>
            ))}
          </section>

          <section className="mt-8 border-t border-white/15 pt-5" aria-labelledby="project-team">
            <h2 id="project-team" className="text-sm font-semibold text-white">
              만든 팀
            </h2>
            <p className="mt-3 text-sm font-medium text-white">{project.team}</p>
            <p className="mt-1 text-xs leading-5 text-white/45">{project.makeup}</p>
          </section>
        </article>
      </div>

      {previousProject || nextProject ? (
        <nav className="mt-14 border-t border-white/15 pt-6 sm:mt-16" aria-label="다른 프로젝트">
          <div className="grid gap-3 sm:grid-cols-2">
            {previousProject ? (
              <ProjectPreview project={previousProject} direction="previous" />
            ) : (
              <div className="hidden sm:block" />
            )}
            {nextProject ? <ProjectPreview project={nextProject} direction="next" /> : null}
          </div>
        </nav>
      ) : null}
    </main>
  );
}
