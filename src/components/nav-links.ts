import type { LucideIcon } from 'lucide-react';
import { Home, User, Code, Star, FileText } from 'lucide-react';

export interface NavLink {
  href: string;
  /** Full label -- used on desktop, where there's room. */
  label: string;
  /** Compact label -- used on mobile's fanned-out icons. */
  shortLabel: string;
  icon: LucideIcon;
}

export const navLinks: NavLink[] = [
  { href: '/', label: 'Home', shortLabel: 'Home', icon: Home },
  { href: '/about', label: 'Journey', shortLabel: 'Journey', icon: User },
  {
    href: '/skills',
    label: 'Skills',
    shortLabel: 'Skills',
    icon: Code,
  },
  { href: '/projects', label: 'Projects', shortLabel: 'Projects', icon: Star },
  { href: '/resume', label: 'Résumé', shortLabel: 'Résumé', icon: FileText },
];
