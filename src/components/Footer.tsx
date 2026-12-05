import { personalInfo } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="mt-24 bg-cinna-900 py-10 text-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-sm text-cinna-200 md:text-left">
            © {new Date().getFullYear()} {personalInfo.name}. Todos los derechos
            reservados. <span aria-hidden="true">☁️</span>
          </p>
          <div className="flex gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-2 text-sm text-cinna-200 ring-1 ring-white/15 transition hover:bg-white/10 hover:text-white"
              aria-label="GitHub"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-2 text-sm text-cinna-200 ring-1 ring-white/15 transition hover:bg-white/10 hover:text-white"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="rounded-full px-4 py-2 text-sm text-cinna-200 ring-1 ring-white/15 transition hover:bg-white/10 hover:text-white"
              aria-label="Email"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
