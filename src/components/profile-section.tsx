import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import GlassSurface from './glass/glass-surface';

export default function ProfileSection() {
  return (
    <section
      className="hero hero-grid"
      data-enter
      aria-labelledby="intro-heading"
    >
      <div className="hero-copy">
        <p className="eyebrow">Student &amp; builder · Kottayam, India</p>
        <h1 id="intro-heading" className="hero-title">
          Akshay
          <br />
          <span>Abraham.</span>
        </h1>
        <p className="hero-tagline">Building Lyra. Making things I use.</p>
        <p className="hero-lead">
          I build software for learning, care, and my everyday Linux desktop.
          Here are the projects, the code, and the people along the way.
        </p>
        <div className="hero-actions btn-row">
          <Link href="/projects" className="btn btn--primary action-primary">
            See projects{' '}
            <ArrowUpRight className="m-arrow" size={18} aria-hidden="true" />
          </Link>
          <Link href="/about" className="btn btn--secondary action-text">
            Read my story <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="hero-portrait" data-enter-media>
        <div className="portrait-glass glass-surface">
          <GlassSurface variant="clear" />
          <Link
            href="/about#journey"
            className="portrait-link m-zoom"
            aria-label="See Akshay’s journey"
          >
            <Image
              src="/akshay-abraham-aiboomi-portrait.webp"
              alt="Akshay speaking about Lyra at AIBoomi Startup Weekend Kochi"
              width={640}
              height={640}
              sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, 85vw"
              preload
              className="portrait-image"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
