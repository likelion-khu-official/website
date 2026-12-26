import type { ProjectSummary } from '@/data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectsGallery({ projects }: { projects: ProjectSummary[] }) {
  return (
    <>
      <h2 id="projects-heading" className="sr-only">
        전체 프로젝트
      </h2>

      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} priority={index < 3} />
        ))}
      </div>
    </>
  );
}
