# Quantalink

[Akshay Abraham’s website](https://akshayabraham.vercel.app), built with Next.js, React, and TypeScript.

The site presents projects, technical skills, a photo journey, and a professional [résumé](https://akshayabraham.vercel.app/resume). At desktop widths the homepage opens the Tahoe desktop in an isolated frame. Safari loads the website internally from `/site`; mobile visitors receive the normal homepage. `/site` and `/os` are excluded from the sitemap and marked `noindex`.

Projects, descriptions, skills, and résumé facts share one source in `src/tahoe/data/portfolio.json`. See [content maintenance](docs/content-maintenance.md). `public/Portfolio.pdf` is a generated, one-page résumé; its existing URL remains compatible with desktop documents and downloads.

The website and desktop share a progressive liquid-glass layer. The existing frosted material is the fallback, with SVG rim refraction in Chromium. See [the research and browser limitations](docs/liquid-glass-research.md). The skills’ hover interaction remains intact. Tahoe’s dynamic wallpaper follows the visitor’s local time.

## Development

```sh
npm install
npm run dev
```

Open `http://localhost:9002`. Before pushing:

```sh
npm run check
npm run build
```

`npm run resume:generate` updates the PDF after content changes; builds also generate it automatically. The checks reject a stale PDF.

The Tahoe desktop is based on MIT-licensed `portfolio-os`; its notice is in [LICENSES](LICENSES/portfolio-os-MIT.txt). Quantalink remains licensed under [GPL v3](LICENSE). Original project logos remain their owners’ trademarks; icon sources are recorded in `public/assets/icons/icons-credits.json`.
