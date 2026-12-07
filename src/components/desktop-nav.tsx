'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { navLinks } from './nav-links';

export default function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation" className="desktop-nav">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={
            pathname === link.href ||
            (pathname === '/site' && link.href === '/')
              ? 'page'
              : undefined
          }
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
