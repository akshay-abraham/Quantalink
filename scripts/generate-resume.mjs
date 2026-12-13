import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// A deterministic, selectable-text PDF. The web résumé reads the same facts.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(
  fs.readFileSync(path.join(root, 'src/tahoe/data/portfolio.json'), 'utf8')
);
const { profile, resume, skills, awards } = data;
const output = path.join(root, 'public/Portfolio.pdf');
const ascii = (text) =>
  text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–·]/g, '-')
    .replace(/[^\x20-\x7e]/g, '');
const escape = (text) => ascii(text).replace(/([\\()])/g, '\\$1');
const commands = [];
const links = [];
let y = 794;
const color = '0.10 0.15 0.14';
function text(value, size = 9.5, font = 'F1', ink = color, x = 44) {
  commands.push(
    `BT /${font} ${size} Tf ${ink} rg 1 0 0 1 ${x} ${y} Tm (${escape(value)}) Tj ET`
  );
}
function lines(value, size = 9.5, max = 105, leading = 13) {
  const words = ascii(value).split(/\s+/);
  let line = '';
  for (const word of words) {
    if ((line + ' ' + word).trim().length > max && line) {
      text(line, size);
      y -= leading;
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) {
    text(line, size);
    y -= leading;
  }
}
function heading(value) {
  y -= 10;
  text(value, 10.5, 'F2', '0 0.35 0.30');
  y -= 6;
  commands.push(`0.78 0.83 0.80 RG 0.5 w 44 ${y} m 551 ${y} l S`);
  y -= 16;
}
function link(label, url, x = 44) {
  text(label, 8, 'F1', '0 0.32 0.29', x);
  links.push({
    url,
    x,
    y: y - 2,
    width: Math.min(507, ascii(label).length * 4.2),
  });
  y -= 11;
}
text(profile.name, 27, 'F2');
y -= 24;
text(`${resume.headline} | Kottayam, India`, 11);
y -= 18;
link(profile.email, `mailto:${profile.email}`);
y += 11;
link('akshayabraham.vercel.app', profile.links.website, 285);
link('github.com/akshay-abraham', profile.links.github);
y += 11;
link('linkedin.com/in/akshayabraham37', profile.links.linkedin, 285);
y -= 5;
lines(resume.summary, 9.5, 104, 13);
heading('SELECTED PROJECTS');
for (const id of resume.selectedProjects.slice(0, 4)) {
  const project = data.projects.find((item) => item.id === id);
  text(
    `${project.name} - ${project.company.replace(' · Primary focus', '')}`,
    10,
    'F2'
  );
  y -= 14;
  lines(project.description, 9, 110, 12);
  text(
    `${project.tags.slice(0, 4).join(' / ')}${project.collaborators?.length ? ` | With ${project.collaborators.join(', ')}` : ''}`,
    8,
    'F1',
    '0.30 0.36 0.33'
  );
  y -= 12;
  const url = project.github ?? project.link;
  if (url) link(url.replace(/^https?:\/\//, ''), url);
  y -= 5;
}
heading('TECHNICAL SKILLS');
for (const [category, names] of Object.entries(skills))
  lines(`${category}: ${names.join(', ')}`, 8.5, 118, 12);
heading('EDUCATION');
text(resume.education.school, 9.5, 'F2');
y -= 13;
lines(
  `${resume.education.qualification} | ${resume.education.activities}`,
  9,
  112,
  12
);
text(`Coursework: ${resume.coursework.join(' / ')}`, 8.5);
y -= 13;
heading('AWARDS');
for (const award of awards) {
  text(`${award.title} | ${award.date}`, 8.5);
  y -= 12;
}
text('Attended Y Combinator Startup School India | April 2026', 8.5);
y -= 16;
if (y < 32)
  throw new Error(
    `Resume exceeds one page: bottom ${y}. Shorten content before publishing.`
  );
const objects = [];
const add = (value) => {
  objects.push(value);
  return objects.length;
};
add('<< /Type /Catalog /Pages 2 0 R >>');
add('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
const annotationIds = links.map((_, index) => `${7 + index} 0 R`).join(' ');
add(
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R /Annots [${annotationIds}] >>`
);
add(
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
);
add(
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'
);
const stream = commands.join('\n');
add(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
for (const item of links)
  add(
    `<< /Type /Annot /Subtype /Link /Rect [${item.x} ${item.y} ${item.x + item.width} ${item.y + 12}] /Border [0 0 0] /A << /S /URI /URI (${escape(item.url)}) >> >>`
  );
const info = add(
  `<< /Title (${escape(`${profile.name} - Resume`)}) /Author (${escape(profile.name)}) /Subject (Software development, projects, skills and education) >>`
);
let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const [index, object] of objects.entries()) {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
}
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets
  .slice(1)
  .map((offset) => `${String(offset).padStart(10, '0')} 00000 n `)
  .join(
    '\n'
  )}\ntrailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
const bytes = Buffer.from(pdf);
if (process.argv.includes('--check')) {
  if (!fs.existsSync(output) || !fs.readFileSync(output).equals(bytes))
    throw new Error('Portfolio.pdf is stale. Run npm run resume:generate.');
  console.log(`Resume current: 1 page, ${bytes.length} bytes.`);
} else {
  fs.writeFileSync(output, bytes);
  console.log(
    `Wrote Portfolio.pdf: 1 page, ${bytes.length} bytes; content ends at y=${y}.`
  );
}
