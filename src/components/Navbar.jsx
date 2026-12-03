export default function Navbar({
  brandName,
  navItems,
  activeSection,
  isScrolled,
  scrollProgress = 0,
}) {
  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <a href="#summary" className="navbar-brand">
        {brandName}
      </a>

      <nav className="navbar-links" aria-label="Navigasi Utama">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`navbar-link ${activeSection === item.id ? 'is-active' : ''}`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div
        className="navbar-progress-track"
        aria-hidden="true"
      >
        <div
          className="navbar-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
