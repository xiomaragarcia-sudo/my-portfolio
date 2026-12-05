'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`rounded-full px-3 py-2 text-sm font-medium transition sm:px-4 ${
        active
          ? 'bg-cinna-600 text-white shadow-md shadow-cinna-600/25'
          : 'text-cinna-800 hover:bg-cinna-100 hover:text-cinna-600'
      }`}
    >
      {children}
    </Link>
  );
}
