import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group glass block overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cinna-400/25"
    >
      <div className="relative h-52 overflow-hidden">
        {/* Imágenes con lazy loading */}
        <Image
          src={project.image}
          alt={project.title}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-cinna-900/40 via-transparent to-transparent" />
        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-cinna-700">
            ✦ Destacado
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="mb-2 font-display text-xl font-semibold text-cinna-900 transition-colors group-hover:text-cinna-600">
          {project.title}
        </h3>
        <p className="mb-5 line-clamp-2 text-cinna-800/75">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-cinna-100 px-3 py-1 text-xs font-medium text-cinna-700"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="rounded-full bg-blush/60 px-3 py-1 text-xs font-medium text-cinna-800">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
