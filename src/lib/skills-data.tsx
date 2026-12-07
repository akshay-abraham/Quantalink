import Image from 'next/image';
import { Code2, Cpu, Database, Languages, Monitor } from 'lucide-react';
import type { ReactNode } from 'react';
import portfolio from '@/tahoe/data/portfolio.json';

export interface Skill {
  name: string;
  icon: ReactNode;
  projects: string[];
}
export interface SkillCategory {
  title: string;
  subtitle: string;
  icon: ReactNode;
  skills: Skill[];
}

const usage: Record<string, string[]> = {
  Rust: ['Blab', 'Rustle'],
  C: ['CS50', 'NEPHRA', 'Mitra'],
  Python: ['Driver Guard'],
  JavaScript: ['Quantalink', 'MNEMO'],
  TypeScript: ['Lyra', 'Mitra', 'MNEMO', 'Quantalink'],
  Kotlin: ['M57', 'Mitra'],
  HTML: ['Quantalink', 'MNEMO'],
  CSS: ['Quantalink', 'Mitra', 'MNEMO'],
  'Next.js': ['Lyra', 'Quantalink'],
  React: ['Lyra', 'Mitra', 'Quantalink'],
  'Tailwind CSS': ['Lyra', 'Quantalink'],
  'Node.js': ['Lyra', 'Mitra', 'MNEMO'],
  Vite: ['Mitra'],
  FastAPI: ['Driver Guard'],
  Android: ['M57', 'Mitra'],
  GPUI: ['Rustle'],
  Ratatui: ['Blab'],
  Tokio: ['Blab'],
  libmpv: ['Rustle'],
  Wayland: ['Blab'],
  LangChain: ['Lyra'],
  OpenCV: ['Driver Guard'],
  MediaPipe: ['Driver Guard'],
  Supabase: ['Lyra'],
  PostgreSQL: ['Lyra'],
  SQLite: ['Rustle', 'MNEMO', 'Mitra'],
  Arduino: ['NEPHRA', 'Mitra'],
  'ESP32 / ESP8266': ['NEPHRA', 'Mitra', 'Driver Guard'],
  Git: ['All projects'],
  Docker: ['MNEMO'],
  Vercel: ['Lyra', 'Quantalink'],
  'Arch Linux': ['Linux experiments'],
  'Fedora Linux': ['Blab', 'Rustle', 'Tachyon Dots'],
  'KDE Plasma': ['Blab', 'Rustle', 'Tachyon Dots'],
};
const iconIds: Record<string, string> = {
  HTML: 'html',
  Vite: 'vitejs',
  PostgreSQL: 'postgres',
  Rust: 'rust',
  Python: 'python',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  Kotlin: 'kotlin',
  CSS: 'css',
  'Next.js': 'nextjs',
  React: 'react',
  'Tailwind CSS': 'tailwindcss',
  'Node.js': 'nodejs',
  FastAPI: 'fastapi',
  Android: 'android',
  Supabase: 'supabase',
  SQLite: 'sqlite',
  Arduino: 'arduino',
  Git: 'git',
  Docker: 'docker',
  Vercel: 'vercel',
  'Arch Linux': 'archlinux',
  'Fedora Linux': 'fedora',
  LangChain: 'langchain',
};
const subtitles: Record<string, string> = {
  Languages: 'From browser interfaces to native desktop apps and firmware.',
  'Web & apps': 'The application stack for Lyra, Mitra, and this website.',
  'Native & Linux':
    'Desktop interfaces, audio playback, and Linux integration in Blab and Rustle.',
  'AI & data': 'Learning tools, computer vision, and local or hosted storage.',
  'Hardware & tools':
    'Sensors, development tools, and the platforms I work on.',
};

/** Skill names share the desktop’s content source; usage stays visible. */
export const skillsData: SkillCategory[] = Object.entries(portfolio.skills).map(
  ([title, names]) => ({
    title,
    subtitle: subtitles[title],
    icon: (
      {
        Languages: <Languages size={28} />,
        'Web & apps': <Code2 size={28} />,
        'Native & Linux': <Monitor size={28} />,
        'AI & data': <Database size={28} />,
        'Hardware & tools': <Cpu size={28} />,
      } as Record<string, ReactNode>
    )[title],
    skills: names.map((name) => ({
      name,
      projects: usage[name] ?? [],
      icon: iconIds[name] ? (
        <Image
          src={`/assets/icons/${iconIds[name]}.svg`}
          width={28}
          height={28}
          alt=""
          className="ic"
        />
      ) : null,
    })),
  })
);
