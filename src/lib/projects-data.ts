import portfolio from '@/tahoe/data/portfolio.json';

/** The website and desktop use the same project facts and ordering. */
export interface Project {
  id: string;
  title: string;
  iconUrl?: string;
  description: string;
  githubUrl?: string;
  websiteUrl?: string;
  license?: string;
  collaborators?: string[];
  category: string;
  tags: string[];
  isFeatured: boolean;
}

export const projects: Project[] = portfolio.projects.map((project) => ({
  id: project.id,
  title: project.name,
  iconUrl: project.icon,
  description: project.description,
  githubUrl: project.github,
  websiteUrl: project.link === project.github ? undefined : project.link,
  license: project.license ?? undefined,
  collaborators: project.collaborators,
  category: project.company,
  tags: project.tags,
  isFeatured: project.featured ?? false,
}));
