import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/data';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Proyecto no encontrado',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <Link
        href="/projects"
        className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-cinna-700 transition hover:bg-white"
      >
        ← Volver a Proyectos
      </Link>

      <article>
        <h1 className="mb-3 font-display text-4xl font-semibold text-cinna-900 md:text-5xl">
          {project.title}
        </h1>
        <p className="mb-8 text-lg text-cinna-800/80">{project.description}</p>

        <div className="relative mb-10 h-72 w-full overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-cinna-400/25 md:h-[28rem]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="glass rounded-3xl p-6">
            <h2 className="mb-4 font-display text-2xl font-semibold text-cinna-900">
              Tecnologías Utilizadas
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-cinna-100 px-4 py-1.5 text-sm font-medium text-cinna-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="glass flex flex-col justify-center gap-3 rounded-3xl p-6">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-cinna-600 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-cinna-600/30 transition hover:bg-cinna-700"
              >
                Ver Demo ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-cinna-900 px-6 py-3 text-center font-semibold text-white transition hover:bg-cinna-800"
              >
                Ver Código
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
