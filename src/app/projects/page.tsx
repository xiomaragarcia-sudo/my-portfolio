import { Metadata } from 'next';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Explora mi colección de proyectos de desarrollo web y aplicaciones',
  openGraph: {
    title: 'Proyectos - Portafolio',
    description: 'Explora mi colección de proyectos de desarrollo web',
    images: ['/og-projects.jpg'],
  },
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mb-12 text-center md:text-left">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cinna-500">
          {projects.length} proyectos
        </p>
        <h1 className="mb-4 font-display text-5xl font-semibold text-cinna-900">Mis Proyectos</h1>
        <p className="text-lg text-cinna-800/80">
          Una colección de proyectos en los que he trabajado
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
