import "./Navbar.css";

export default function Navbar({ links }) {
  const navigationLinks = links ?? [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' }
  ]

  return (
    <header className="portfolio-navbar">
      <a className="portfolio-navbar__brand" href="#home" aria-label="Geeth, home">
        GEETH.
      </a>

      <nav className="portfolio-navbar__links" aria-label="Main navigation">
        {navigationLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="portfolio-navbar__actions">
        <a className="portfolio-navbar__button portfolio-navbar__button--contact" href="mailto:">
          Let&apos;s Talk
        </a>
        <button
          className="portfolio-navbar__button portfolio-navbar__button--download"
          type="button"
          disabled
          title="CV coming soon"
        >
          Download CV
        </button>
      </div>
    </header>
  );
}