# Portfolio content

`src/tahoe/data/portfolio.json` holds the project order, descriptions, links, icons, skills, and résumé facts shared by the website and desktop. `src/lib/projects-data.ts` adapts it for the existing project cards. `featured` controls the homepage: Lyra, Mitra, and M57 are selected; Blab and Rustle remain in the full project list.

Experience entries list project names instead of copying descriptions. Finder and Spotlight skip experience projects whose IDs already appear in Projects. Public repositories have separate entries in Open Source. Notes contains individual project briefs, and projects without a public link open their note.

`/resume` displays the résumé. `npm run resume:generate` creates the selectable-text, one-page `public/Portfolio.pdf` from the same content; the first four selected projects fit the PDF, while the web page lists all selected projects. Builds regenerate the PDF, and `npm run check` detects stale output. Keep the existing PDF path so desktop Preview and downloads continue to work.

The restored résumé facts come from the earlier portfolio revision. Coursework does not claim certification or completion dates. HackTVM is described as first by points among Phase 2 qualifiers.
