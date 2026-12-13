/** Portfolio projects. Only set githubUrl for repositories meant to be linked. */
export interface Project {
  title: string;
  iconUrl?: string;
  description: string;
  githubUrl?: string;
  websiteUrl?: string;
  license?: string;
  collaborators?: string[];
  category?: string;
  /** Show this project in the homepage spotlight. */
  isFeatured?: boolean;
  isNew?: boolean;
  performance?: {
    idle: string;
    active: string;
    detail: string;
    href: string;
  };
}

export const projects: Project[] = [
  {
    title: 'Lyra',
    iconUrl: '/projects/lyra.svg',
    websiteUrl: 'https://lyraedu.app',
    category: 'AI & learning · Primary focus',
    description:
      'An AI learning system that helps students work through problems and develop their reasoning. Built around guided learning, independent thinking, and feedback from students and educators.',
    isFeatured: true,
  },
  {
    title: 'Blab',
    iconUrl: '/projects/blab.svg',
    category: 'Linux dictation · Rust',
    description:
      'Your mouth just got a keybinding. Hold, speak, release. 100% Rust, performance-first Linux dictation. Groq by default, pause-aware chunks while you talk, and no floating overlay. Copy your words or opt into automatic paste.',
    performance: {
      idle: '5.9 MiB',
      active: '24.4 MiB',
      detail: 'Experimental 0.3 · RSS · 33s Groq takes',
      href: 'https://github.com/akshay-abraham/blab/blob/cac7902/docs/PERFORMANCE.md',
    },
    githubUrl: 'https://github.com/akshay-abraham/blab',
    websiteUrl: 'https://crates.io/crates/blab',
    license: 'GPL v3',
    isFeatured: false,
    isNew: true,
  },
  {
    title: 'Mitra',
    category: 'Memory & care',
    collaborators: ['Chris V Jacob'],
    description:
      'A complete caretaker system for people in the later stages of memory loss and those who care for them.',
    isFeatured: true,
  },
  {
    title: 'Rustle',
    iconUrl: '/projects/rustle.svg',
    category: 'Offline reading & listening · Rust',
    description:
      'A native, offline Linux reader for your own editions of The Economist. Import EPUBs and audio, read and listen together, and pick up where you left off.',
    githubUrl: 'https://github.com/akshay-abraham/rustle',
    license: 'GPL v3',
  },
  {
    title: 'Driver Guard',
    description:
      'A local driver-monitoring dashboard built with Python, OpenCV, MediaPipe, and FastAPI. Uses webcam-based eye and mouth tracking to detect fatigue signs and issue alerts, with optional ESP32 integration.',
    githubUrl: 'https://github.com/akshay-abraham/driver_guard',
    license: 'MIT License',
  },
  {
    title: 'M57',
    isFeatured: true,
    description:
      'A native Android app exploring focused digital habits through configurable AI-app redirection to Lyra, short-video controls, and on-device family browsing filters.',
    githubUrl: 'https://github.com/lyraedu/m57',
    license: 'AGPL v3 / GPL v3',
  },
  {
    title: 'MNEMO',
    category: 'Memory & care',
    collaborators: ['Chris V Jacob'],
    description: 'Designed for people in the early stages of memory loss.',
  },
  {
    title: 'NEPHRA  ·  Smart Water Bottle System',
    collaborators: ['Adwaith R Krishna US'],
    description:
      'A smart water bottle system with ESP32, copper tape sensor, and MPU6050, featuring mobile app integration, hydration tracking, and cloud AI analytics.',
    githubUrl: 'https://github.com/akshay-abraham/NEPHRA',
    license: 'MIT License',
  },
  {
    title: 'Personal website',
    description:
      'My personal portfolio, built with Next.js and TypeScript. Brings together projects, skills, and my journey with an interactive background and a responsive interface.',
    githubUrl: 'https://github.com/akshay-abraham/Quantalink',
    license: 'GPL v3',
  },
];
