import PageFooter from '@/components/page-footer';
import Projects from '@/components/projects';
import type { Metadata } from 'next';
import { pageSocialMetadata, personJsonLd, siteUrl } from '@/lib/seo';
import { projects } from '@/lib/projects-data';

export const metadata: Metadata = {
  title: 'Projects by Akshay Abraham',
  description:
    'Explore projects by Akshay Abraham (Akshay K Rooben Abraham), including Lyra, Mitra, Blab, Rustle, Driver Guard, M57, MNEMO, and NEPHRA.',
  alternates: { canonical: '/projects' },
  ...pageSocialMetadata(
    'Projects by Akshay Abraham',
    'See Lyra, Mitra, Blab, Rustle, and other projects built by Akshay Abraham.',
    '/projects'
  ),
};

export default function ProjectsPage() {
  return (
    <div className="site-shell inner-page relative z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Projects by Akshay Abraham',
            itemListElement: projects.map((project, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'CreativeWork',
                name: project.title,
                description: project.description,
                url: `${siteUrl}/projects#${project.id}`,
                creator: { '@id': personJsonLd['@id'] },
                ...(project.githubUrl ? { sameAs: project.githubUrl } : {}),
              },
            })),
          }),
        }}
      />
      <header className="journey-header">
        <p className="eyebrow">Software, hardware, and the code behind them</p>
        <h1>Projects.</h1>
        <p className="page-intro">
          Learning tools, care systems, and native Linux apps. Public source
          code is linked where available.
        </p>
      </header>
      <Projects />
      <PageFooter />
    </div>
  );
}
