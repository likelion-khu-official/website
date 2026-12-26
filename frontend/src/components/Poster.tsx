import type { Project } from '@/data/projects';

type Props = {
  project: Project;
  side: 'front' | 'about';
  sizes: string;
  eager?: boolean;
  className?: string;
};

// 포스터 원본은 2160×2700(4:5)이다. 자르지 않고 비율 그대로 보여 준다.
export default function Poster({ project, side, sizes, eager = false, className = '' }: Props) {
  const base = `/projects/${project.slug}-${side}`;
  const alt =
    side === 'front'
      ? `${project.title} 포스터 앞면, 팀 ${project.team}`
      : `${project.title} 포스터 뒷면, 서비스 소개`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}-1080.webp`}
      srcSet={`${base}-540.webp 540w, ${base}-1080.webp 1080w`}
      sizes={sizes}
      width={1080}
      height={1350}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-auto w-full bg-black ${className}`}
    />
  );
}
