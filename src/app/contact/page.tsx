import { Metadata } from 'next';
import { personalInfo } from '@/lib/data';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Ponte en contacto con ${personalInfo.name}, ${personalInfo.title}. Cuéntame sobre tu proyecto.`,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contacto - ${personalInfo.name}`,
    description: '¿Tienes un proyecto en mente? Escríbeme y conversemos.',
    url: '/contact',
    images: ['/og-image.jpg'],
  },
};

export default function ContactPage() {
  const channels = [
    { icon: '✉️', label: 'Correo', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: '🐙', label: 'GitHub', value: personalInfo.github.replace('https://', ''), href: personalInfo.github },
    { icon: '💼', label: 'LinkedIn', value: 'Conectemos en LinkedIn', href: personalInfo.linkedin },
  ];

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mb-12 text-center md:text-left">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cinna-500">
          Contacto
        </p>
        <h1 className="mb-4 font-display text-5xl font-semibold text-cinna-900">
          Hablemos <span className="text-gradient">☁️</span>
        </h1>
        <p className="max-w-2xl text-lg text-cinna-800/80">
          ¿Tienes un proyecto en mente, una oportunidad de prácticas o simplemente
          quieres saludar? Escríbeme y te respondo lo antes posible.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <aside className="space-y-4">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="glass flex items-center gap-4 rounded-3xl p-5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cinna-400/20"
            >
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-cinna-100 text-2xl" aria-hidden="true">
                {c.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-cinna-500">{c.label}</span>
                <span className="block truncate font-medium text-cinna-900">{c.value}</span>
              </span>
            </a>
          ))}
          <div className="rounded-3xl bg-linear-to-br from-cinna-600 to-cinna-400 p-6 text-white shadow-xl shadow-cinna-500/25">
            <p className="mb-1 font-display text-xl font-semibold">📍 Lima, Perú</p>
            <p className="text-cinna-50/90">Disponible para trabajo remoto y prácticas pre-profesionales.</p>
          </div>
        </aside>

        <ContactForm email={personalInfo.email} />
      </div>
    </div>
  );
}
