import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 md:py-20">
      {/* Hero Section */}
      <section className="mb-24 grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="text-center md:text-left">
          <span className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-cinna-700">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Disponible para nuevos proyectos
          </span>
          <h1 className="mb-4 font-display text-5xl font-semibold leading-tight text-cinna-900 md:text-7xl">
            Hola, soy <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          <p className="mb-4 text-xl font-medium text-cinna-600 md:text-2xl">
            {personalInfo.title}
          </p>
          <p className="mx-auto mb-8 max-w-xl text-lg text-cinna-800/80 md:mx-0">
            {personalInfo.description}
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <Link
              href="/projects"
              className="rounded-full bg-cinna-600 px-7 py-3 font-semibold text-white shadow-lg shadow-cinna-600/30 transition hover:-translate-y-0.5 hover:bg-cinna-700"
            >
              Ver Proyectos →
            </Link>
            <Link
              href="/about"
              className="glass rounded-full px-7 py-3 font-semibold text-cinna-800 transition hover:-translate-y-0.5 hover:bg-white"
            >
              Sobre Mí
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-64 md:w-80">
          <div className="absolute -inset-6 rounded-full bg-linear-to-br from-cinna-200 via-white to-blush blur-2xl" />
          <div className="animate-float relative aspect-square overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl shadow-cinna-400/30">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 256px, 320px"
            />
          </div>
          <span className="glass animate-float-slow absolute -left-8 top-8 rounded-2xl px-4 py-2 text-sm font-semibold text-cinna-700">
            ⚡ Next.js
          </span>
          <span className="glass animate-float-slow absolute -right-6 bottom-10 rounded-2xl px-4 py-2 text-sm font-semibold text-cinna-700">
            💙 TypeScript
          </span>
        </div>
      </section>

      {/* Featured Projects */}
      <section>
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cinna-500">
            Portafolio
          </p>
          <h2 className="font-display text-4xl font-semibold text-cinna-900">
            Proyectos Destacados
          </h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
