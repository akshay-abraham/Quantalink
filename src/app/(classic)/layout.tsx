/**
 * @file src/app/layout.tsx
 * @description The root layout for the entire application.
 *              This component wraps all pages, providing a consistent HTML structure,
 *              loading global stylesheets and fonts, and setting up metadata for SEO.
 */
import React from 'react';
import Script from 'next/script';
import type { Metadata, Viewport } from 'next';
import '../../../public/assets/motion/motion.css';
import '../../../public/assets/icons/icon.css';
import '../globals.css';
import '../site-redesign.css';
import '@/components/glass/glass.css';
import MainNav from '@/components/main-nav';
import EmbeddedHomeNavigation from '@/components/embedded-home-navigation';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import {
  pageSocialMetadata,
  personJsonLd,
  siteUrl,
  websiteJsonLd,
} from '@/lib/seo';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4fbfa',
};

// Define metadata for the website, used for SEO and browser tab information.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Akshay Abraham | Student & Builder',
  description:
    'Akshay Abraham (Akshay K Rooben Abraham) is a student and builder in Kottayam building Lyra, Mitra, Blab, and Rustle. See his software projects and source code.',
  authors: [{ name: 'Akshay Abraham', url: siteUrl }],
  creator: 'Akshay Abraham',
  keywords: [
    'Akshay Abraham',
    'Akshay K Rooben Abraham',
    'Portfolio',
    'Next.js',
    'React',
    'TypeScript',
    'PCMB Student',
    'Open Source',
    'Lyra',
    'AI Builder',
  ],
  ...pageSocialMetadata(
    'Akshay Abraham | Student & Builder',
    'Explore the projects, skills, and journey of Akshay Abraham, a student and builder from Kottayam.',
    '/'
  ),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Sets the canonical URL for the root of the site.
  alternates: {
    canonical: '/',
  },
};

// JSON-LD structured data for rich search results (Google).
const jsonLd = personJsonLd;

/**
 * RootLayout component that serves as the main template for all pages.
 * @param {Readonly<{ children: React.ReactNode }>} props - The props object.
 * @param {React.ReactNode} props.children - The child components to be rendered within this layout (i.e., the page content).
 * @returns {JSX.Element} The root HTML structure of the application.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-buttons="solid"
      data-motion
      suppressHydrationWarning
    >
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <link
          rel="preload"
          href="/fonts/Geist-Latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <meta
          name="google-site-verification"
          content="-ggF-eMSfmD9YH-4yLzcQDEjUmv9WBmZuwxjsFAHifA"
        />
        {/* Add JSON-LD to the head to provide structured data to search engines. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <EmbeddedHomeNavigation />
        <div className="classic-chrome">
          <MainNav />
        </div>
        {/* Renders the active page content. */}
        <main id="main-content">{children}</main>
        <Script
          src="/assets/motion/motion.js"
          type="module"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/moments/moments.js"
          type="module"
          strategy="afterInteractive"
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
