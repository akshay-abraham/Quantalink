import { ArrowUpRight } from 'lucide-react';

const links = [
  { href: 'https://www.linkedin.com/in/akshayabraham37/', title: 'LinkedIn' },
  { href: 'https://github.com/akshay-abraham/', title: 'GitHub' },
  { href: 'https://www.instagram.com/akshay.abraham/', title: 'Instagram' },
];

export default function LinkCards() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="contact-grid">
        <div>
          <h2 id="contact-heading">Contact</h2>
          <p>For a project, a question, or a conversation.</p>
          <a href="mailto:akshay@lyraedu.app" className="btn btn--primary">
            Email Akshay{' '}
            <ArrowUpRight className="m-arrow" size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-links">
          {links.map(({ href, title }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {title}
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          ))}
          <a href="/Portfolio.pdf" target="_blank" rel="noopener noreferrer">
            Download portfolio
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
