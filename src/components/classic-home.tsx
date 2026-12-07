import ProfileSection from '@/components/profile-section';
import LinkCards from '@/components/link-cards';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageFooter from '@/components/page-footer';
import Skills from '@/components/skills';
import Projects from '@/components/projects';

export default function Home() {
  return (
    <div className="site-shell">
      <ProfileSection />
      <Projects featuredOnly />
      <section
        className="journey-preview"
        aria-labelledby="journey-preview-heading"
      >
        <div className="journey-preview-grid">
          <div className="journey-preview-copy">
            <h2 id="journey-preview-heading">Learning by making</h2>
            <p>
              Lyra started with a question about how students learn. It’s taken
              me to hackathons, Startup School India, and AIBoomi Startup
              Weekend Kochi.
            </p>
            <p>
              I’m also working with Chris V Jacob on Mitra and MNEMO, and
              building Linux tools I use myself.
            </p>
            <Link href="/about" className="link">
              Read my story <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <figure
            className="journey-visual frame frame--photo"
            data-moment="liquid-hover"
            data-moment-opts='{"strength":0.15}'
          >
            <Image
              src="/events/akshay-abraham-aiboomi-kochi.webp"
              alt="Akshay receiving first prize at AIBoomi Startup Weekend Kochi"
              width={1600}
              height={1067}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </figure>
        </div>
      </section>
      <div className="home-section">
        <Skills />
      </div>
      <LinkCards />
      <PageFooter />
    </div>
  );
}
