export default function Footer() {
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Booking', href: '#booking' },
    { label: 'Privacy Policy', href: '#' },
  ];

  const handleClick = (e, href) => {
    if (href === '#') return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-brand">
          Velorah<sup style={{ fontSize: '0.5rem', verticalAlign: 'super' }}>®</sup>
        </span>

        <div className="footer-links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <span className="footer-copy">
          © 2026 Velorah. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
