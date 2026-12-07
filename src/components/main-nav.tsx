import Link from 'next/link';
import DesktopNav from './desktop-nav';
import MobileNav from './mobile-nav';
import GlassSurface from './glass/glass-surface';

export default function MainNav() {
  return (
    <header className="site-header nav glass-surface">
      <GlassSurface />
      <div className="wrap">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Link href="/" className="site-brand" aria-label="Akshay Abraham, home">
          Akshay Abraham<span aria-hidden="true">↗</span>
        </Link>
        <div className="desktop-nav-anchor">
          <DesktopNav />
        </div>
        <div className="mobile-nav-anchor">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
