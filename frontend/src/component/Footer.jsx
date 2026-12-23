import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, Rocket } from 'lucide-react';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from './HomeSections';

export default function Footer() {
  return (
    <footer className="rs-footer">
      <div className="rs-container rs-footer-grid">
        <div>
          <p className="rs-logo rs-footer-logo">
            <span className="rs-logo-icon"><Rocket size={20} aria-hidden="true" /></span>
            <span>Rapid<em>Stack</em></span>
          </p>
          <p className="rs-footer-text">
            Freelance web development team. Business websites from ₹9,000,
            quote within 6 hours, available 24/7.
          </p>
          <div className="rs-footer-quick">
            <a href={PHONE_TEL} aria-label={`Call ${PHONE_DISPLAY}`}><Phone size={18} aria-hidden="true" /></a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={18} aria-hidden="true" /></a>
            <a href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}><Mail size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <nav aria-label="Footer">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/#work">Work</Link></li>
            <li><Link to="/#services">Services</Link></li>
            <li><Link to="/#training">Training</Link></li>
            <li><Link to="/#pricing">Pricing</Link></li>
            <li><Link to="/team">Team</Link></li>
            <li><Link to="/schedule-call">Schedule a Call</Link></li>
          </ul>
        </nav>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li><Link to="/#contact">Get a quote in 6 hours</Link></li>
          </ul>
        </div>
      </div>
      <div className="rs-footer-bottom">
        <p>© {new Date().getFullYear()} RapidStack. All rights reserved.</p>
      </div>
    </footer>
  );
}
