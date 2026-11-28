/** Portfolio projects. Only set githubUrl for repositories meant to be linked. */
export interface Project {
  title: string;
  description: string;
  githubUrl?: string;
  websiteUrl?: string;
  license?: string;
  collaborators?: string[];
  category?: string;
  /** Show this project in the homepage spotlight. */
  isFeatured?: boolean;
  isNew?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Lyra',
    websiteUrl: 'https://lyraedu.app',
    category: 'AI & learning · Primary focus',
    description:
      'An AI learning system that helps students work through problems and develop their reasoning. Built around guided learning, independent thinking, and feedback from students and educators.',
    isFeatured: true,
  },
  {
    title: 'Blab',
    category: 'Linux dictation · Rust',
    description:
      'Your mouth just got a keybinding. Hold, speak, release. A small, performance-first Linux dictation tool built in Rust with Groq Whisper. No floating overlay, just your words on the clipboard.',
    githubUrl: 'https://github.com/akshay-abraham/blab',
    websiteUrl: 'https://crates.io/crates/blab',
    license: 'GPL v3',
    isFeatured: true,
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
