import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
  const skills = [
    'JavaScript/TypeScript',
    'React & Next.js',
    'Node.js & Express',
    'PostgreSQL & MongoDB',
    'Tailwind CSS',
    'Git & GitHub',
    'Docker',
    'AWS',
  ];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
      <h1 className="mb-10 font-display text-5xl font-semibold text-cinna-900">Sobre Mí</h1>

      <div className="mb-16 grid items-center gap-10 md:grid-cols-3">
        <div className="md:col-span-1">
          <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-cinna-400/30">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>

        <div className="glass rounded-3xl p-8 md:col-span-2">
          <h2 className="mb-4 font-display text-3xl font-semibold text-cinna-900">
            ¡Hola! Soy <span className="text-gradient">{personalInfo.name}</span>
          </h2>
          <div className="space-y-4 text-cinna-800/85">
            <p>
              Soy una desarrolladora full stack apasionada por crear experiencias
              web excepcionales. Estudio en TECSUP y me especializo en construir
              aplicaciones modernas y escalables.
            </p>
            <p>
              Mi enfoque está en escribir código limpio, mantenible y eficiente,
              siempre buscando las mejores prácticas y las últimas tecnologías
              para entregar productos de alta calidad.
            </p>
            <p>
              Cuando no estoy programando, me gusta contribuir a proyectos de
              código abierto, escribir artículos técnicos y aprender nuevas
              tecnologías.
            </p>
          </div>
        </div>
      </div>

      {/* Skills Section con lazy loading implícito */}
      <section className="mb-12">
        <h2 className="mb-6 font-display text-3xl font-semibold text-cinna-900">
          Habilidades Técnicas
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="glass rounded-2xl p-5 text-center transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cinna-400/20"
            >
              <p className="font-semibold text-cinna-800">{skill}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
