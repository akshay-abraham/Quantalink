import type { Metadata } from 'next';
import './resume.css';
import Link from 'next/link';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import portfolio from '@/tahoe/data/portfolio.json';
import { pageSocialMetadata, personJsonLd, siteUrl } from '@/lib/seo';
import PageFooter from '@/components/page-footer';

export const metadata: Metadata = {
  title: 'Résumé | Akshay Abraham — Software Developer & Student',
  description:
    'Professional résumé of Akshay Abraham: Lyra, Rustle, Blab, Mitra, and M57; software skills, education, and hackathon awards.',
  alternates: { canonical: '/resume' },
  ...pageSocialMetadata(
    'Résumé | Akshay Abraham',
    'Software projects, technical skills, education, and awards of Akshay Abraham in Kottayam, India.',
    '/resume'
  ),
};

export default function ResumePage() {
  const { profile, resume, awards, skills } = portfolio;
  const projects = resume.selectedProjects.map((id) =>
    portfolio.projects.find((project) => project.id === id)!
  );
  return (
    <div className="site-shell inner-page relative z-10 resume-page">
      <div className="resume-toolbar">
        <Link href="/projects" className="action-text">
          See projects <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <a
          href={profile.cv}
          download="Akshay-Abraham-Resume.pdf"
          className="action-primary"
        >
          Download résumé <ArrowDownToLine size={18} aria-hidden="true" />
        </a>
      </div>
      <article className="resume-document" aria-label="Professional résumé">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfilePage',
              '@id': `${siteUrl}/resume#profile`,
              url: `${siteUrl}/resume`,
              mainEntity: personJsonLd,
            }),
          }}
        />
        <header className="resume-header">
          <h1>{profile.name}</h1>
          <p className="resume-role">{resume.headline}</p>
          <p>Kottayam, Kerala, India</p>
          <div className="resume-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </header>
        <section>
          <h2>Profile</h2>
          <p>{resume.summary}</p>
        </section>
        <section>
          <h2>Selected projects</h2>
          <div className="resume-projects">
            {projects.map((project) => (
              <div key={project.id} className="resume-project">
                <div className="resume-line">
                  <h3>{project.name}</h3>
                  <span>{project.company.replace(' · Primary focus', '')}</span>
                </div>
                <p>{project.description}</p>
                <p className="resume-meta">
                  {project.tags.join(' · ')}
                  {'collaborators' in project && project.collaborators?.length
                    ? ` · With ${project.collaborators.join(', ')}`
                    : ''}
                </p>
                {(project.github || project.link) && (
                  <a
                    href={project.github ?? project.link}
                    className="resume-project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {(project.github ?? project.link)?.replace(
                      /^https?:\/\//,
                      ''
                    )}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Technical skills</h2>
          <dl className="resume-skills">
            {Object.entries(skills).map(([category, names]) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{names.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>Education</h2>
          <h3>{resume.education.school}</h3>
          <p>{resume.education.qualification}</p>
          <p>{resume.education.activities}</p>
          <p className="resume-meta">
            Coursework: {resume.coursework.join(' · ')}
          </p>
        </section>
        <section>
          <h2>Awards</h2>
          <ul className="resume-awards">
            {awards.map((award) => (
              <li key={award.title}>
                <span>{award.title}</span>
                <time>{award.date}</time>
              </li>
            ))}
            <li>
              <span>Attended Y Combinator Startup School India</span>
              <time>April 2026</time>
            </li>
          </ul>
        </section>
        <section>
          <h2>Languages</h2>
          <p>{resume.languages.join(' / ')}</p>
        </section>
      </article>
      <PageFooter />
    </div>
  );
}
