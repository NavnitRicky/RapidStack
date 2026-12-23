import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Rocket, Sun, X } from 'lucide-react';

const NAV = [
  { label: 'Work', hash: 'work' },
  { label: 'Services', hash: 'services' },
  { label: 'Training', hash: 'training' },
  { label: 'Pricing', hash: 'pricing' },
  { label: 'About', hash: 'about' },
  { label: 'Contact', hash: 'contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('rs-theme') || 'dark'; } catch { return 'dark'; }
  });
  const navigate = useNavigate();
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

  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);

  const goSection = (hash) => {
    setOpen(false);
    if (location.pathname !== '/') navigate(`/#${hash}`);
    else document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`rs-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="rs-header-inner">
        <button type="button" className="rs-logo" onClick={() => { setOpen(false); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="RapidStack home">
          <span className="rs-logo-icon"><Rocket size={20} aria-hidden="true" /></span>
          <span>Rapid<em>Stack</em></span>
        </button>

        <nav className={`rs-nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <button key={item.hash} type="button" className="rs-nav-link" onClick={() => goSection(item.hash)}>
              {item.label}
            </button>
          ))}
          <Link to="/team" className="rs-nav-link" onClick={() => setOpen(false)}>Team</Link>
          <Link to="/schedule-call" className="rs-nav-cta" onClick={() => setOpen(false)}>
            Schedule a Call
          </Link>
        </nav>

        <div className="rs-header-actions">
          <button
            type="button"
            className="rs-icon-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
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
