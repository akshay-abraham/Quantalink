import Link from 'next/link';

export default function PageFooter() {
  return (
    <footer className="page-footer">
      <div className="wrap">
        <span>Akshay Abraham © {new Date().getFullYear()}</span>
        <div>
          <Link href="/resume">Read résumé</Link>
          <Link href="/os">Open desktop</Link>
          <a
            href="https://github.com/akshay-abraham/Quantalink"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website source ↗
          </a>
        </div>
      </div>
      <p className="trademark-note">
        Product names and logos are trademarks of their owners.
      </p>
    </footer>
  );
}
