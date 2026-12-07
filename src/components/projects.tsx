import { projects } from '@/lib/projects-data';
import { ArrowUpRight, Braces, Cpu, ScanEye, FolderCode } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import GlassSurface from './glass/glass-surface';

const artwork: Record<string, { src: string; alt: string }> = {
  lyra: { src: '/projects/lyra.svg', alt: 'Lyra logo' },
  blab: { src: '/projects/blab.svg', alt: 'Blab logo' },
  rustle: { src: '/projects/rustle.svg', alt: 'Rustle logo' },
  m57: { src: '/projects/m57.png', alt: 'M57 logo' },
  mnemo: {
    src: '/projects/obsidian.svg',
    alt: 'Obsidian, the notes app MNEMO works with',
  },
  mitra: {
    src: '/events/akshay-abraham-hacktvm-access-point-2026.webp',
    alt: 'Akshay and Chris at HackTVM, where Mitra and MNEMO began',
  },
  'personal-website': {
    src: '/akshay-abraham-portfolio.png',
    alt: 'Quantalink portfolio artwork',
  },
};

export default function Projects({
  featuredOnly = false,
}: {
  featuredOnly?: boolean;
}) {
  const shown = featuredOnly
    ? projects.filter((project) => project.isFeatured)
    : projects;
  return (
    <section
      className={`projects-section ${featuredOnly ? 'featured-section' : 'project-archive'}`}
      aria-label={featuredOnly ? 'Featured projects' : 'All projects'}
    >
      {featuredOnly && (
        <div className="section-heading">
          <h2>Featured projects</h2>
          <Link href="/projects" className="action-text link">
            See all projects <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
      <div className="project-gallery">
        {shown.map((project) => {
          const image = artwork[project.id];
          const isPhoto = ['mitra', 'personal-website'].includes(project.id);
          const Icon =
            project.id === 'nephra'
              ? Cpu
              : project.id === 'driver-guard'
                ? ScanEye
                : project.id === 'tachyon-dots'
                  ? FolderCode
                  : Braces;
          const href = project.websiteUrl || project.githubUrl;
          const visual = (
            <>
              {image ? (
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={isPhoto ? 1200 : 240}
                  height={isPhoto ? 800 : 240}
                  sizes={isPhoto ? '(min-width: 1024px) 600px, 90vw' : '180px'}
                  className={isPhoto ? 'project-photo' : 'project-logo'}
                />
              ) : (
                <div className="project-technical-art" aria-hidden="true">
                  <Icon size={76} strokeWidth={1} />
                  <span>{project.tags.slice(0, 3).join(' / ')}</span>
                </div>
              )}
            </>
          );
          return (
            <article
              id={project.id}
              key={project.id}
              className={`project-feature project-feature--${project.id} glass-surface card`}
            >
              <GlassSurface />
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`project-art m-zoom ${isPhoto ? 'project-art--photo' : ''}`}
                  aria-label={`Open ${project.title}`}
                >
                  {visual}
                  <span className="project-art-arrow">
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <div
                  className={`project-art ${isPhoto ? 'project-art--photo' : ''}`}
                >
                  {visual}
                </div>
              )}
              <div className="project-feature-copy">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-technologies">
                  {project.tags.slice(0, 4).join(' · ')}
                </p>
                {!!project.collaborators?.length && (
                  <p className="project-collaborators">
                    With {project.collaborators.join(', ')}
                  </p>
                )}
                <div className="project-actions">
                  {project.websiteUrl && (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-text link"
                    >
                      {project.id === 'blab' ? 'Get Blab' : 'Visit website'}{' '}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-text link"
                      aria-label={`Read ${project.title} source on GitHub`}
                    >
                      Read source <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {project.license && (
                    <span className="project-license">{project.license}</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
