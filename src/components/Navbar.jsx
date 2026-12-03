const NAV_LINKS = [
  { id: 'thermo', label: 'About' },
  { id: 'meso', label: 'Stack' },
  { id: 'strato', label: 'Experience' },
  { id: 'tropo', label: 'Work' },
];

export function Navbar({ initials, cvHref, activeSectionId, onCvMissing }) {
  const handleCvClick = (e) => {
    if (!cvHref || cvHref === '#cv-file.pdf' || cvHref === '#') {
      e.preventDefault();
      onCvMissing?.('CV link not attached yet — update cvHref in portfolioData.js');
    }
  };

  return (
    <nav className="glass" aria-label="Main">
      <a className="logo" href="#exo">
        {initials}
      </a>
      {NAV_LINKS.map((link) => (
        <a
          key={link.id}
          className={`l${activeSectionId === link.id ? ' on' : ''}`}
          href={`#${link.id}`}
        >
          {link.label}
        </a>
      ))}
      <a className="btn p" href="#under">
        Contact
      </a>
    </nav>
  );
}
