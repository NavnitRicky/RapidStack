import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';

const NAV = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Training', to: '/training' },
  { label: 'Videos', to: '/videos' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('rs-theme') || 'dark'; } catch { return 'dark'; }
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('rs-theme', theme); } catch { /* private mode */ }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header className={`rs-header rs-header-parity ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="rs-header-inner">
        <Link to="/" className="rs-monogram" aria-label="RapidStack home" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span aria-hidden="true">RS</span>
          <span className="rs-wordmark" aria-hidden="true">RapidStack</span>
        </Link>

        <nav className={`rs-nav rs-pill-nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `rs-nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/schedule-call" className="rs-nav-cta rs-nav-cta-mobile" onClick={() => setOpen(false)}>
            Schedule a Call
          </Link>
        </nav>

        <div className="rs-header-actions">
          <Link to="/schedule-call" className="rs-nav-cta rs-nav-cta-desktop magnetic">
            Schedule a call
          </Link>
          <Link to="/contact" className="rs-nav-quote rs-nav-cta-desktop">
            Get quote
          </Link>
          <button
            type="button"
            className="rs-icon-btn rs-theme-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'light'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {/* Icon shows the theme you switch TO: sun in dark, moon in light. */}
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="rs-icon-btn rs-menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
