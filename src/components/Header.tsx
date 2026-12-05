import Link from 'next/link';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';
import NavLink from './NavLink';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="glass container mx-auto max-w-6xl rounded-full px-3 py-2 sm:px-4">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" aria-label={`${personalInfo.name} - Inicio`} className="flex items-center gap-2.5 text-cinna-900">
            <Image
              src={personalInfo.avatar}
              alt=""
              width={36}
              height={36}
              className="rounded-full ring-2 ring-cinna-200"
            />
            <span className="hidden font-display text-xl font-semibold sm:inline">
              {personalInfo.name}
            </span>
          </Link>
          <ul className="flex gap-1">
            <li>
              <NavLink href="/">Inicio</NavLink>
            </li>
            <li>
              <NavLink href="/projects">Proyectos</NavLink>
            </li>
            <li>
              <NavLink href="/about">Sobre Mí</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
