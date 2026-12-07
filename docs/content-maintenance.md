# Portfolio content

`src/tahoe/data/portfolio.json` is the shared source for project order, descriptions, technologies, and résumé facts. The website adapts it through `src/lib/projects-data.ts`; the desktop API validates it through the content schema. Experience entries refer to project names instead of repeating their descriptions.

The project order begins Lyra, Mitra, Blab, Rustle. `featured` controls the homepage selection. Blab and Rustle remain in the complete project list. Public repository entries belong in Open Source; project entries belong in Projects. Finder and Spotlight skip duplicate project IDs from experience. Notes contains individual project briefs. Unlinked projects open their brief rather than doing nothing.

The original logos in `public/projects/` were taken from the owner’s local Lyra, M57, Blab, and Rustle repositories. The HackTVM image is an event photograph, not a product screenshot. MNEMO’s visual is the Obsidian mark identifying its integration. Driver Guard, NEPHRA, and Tachyon Dots use technology illustrations rather than invented product photographs.

The résumé’s summary was based on the full LinkedIn About text supplied by the owner in this session. Education and course names were cross-checked against the public profile. Coursework does not imply a certificate or completion date. HackTVM is described as first by points among Phase 2 qualifiers. The résumé does not add an employment history, age, grades, testimonials, or performance claims.

`/resume` renders the résumé in HTML. `npm run resume:generate` creates the one-page, selectable-text A4 `public/Portfolio.pdf` from the same data. `npm run check` detects a stale PDF; the prebuild step regenerates it. The PDF keeps its existing path so desktop documents, downloads, and existing links stay valid. Update the shared data and run the generator when facts change.
