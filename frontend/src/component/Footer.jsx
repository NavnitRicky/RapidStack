import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from './HomeSections';

export default function Footer() {
  return (
    <footer className="rs-footer rs-footer-parity">
      <div className="rs-container">
        <div className="rs-footer-top">
          <div className="rs-footer-brand">
            <p className="rs-monogram rs-footer-mono">RS</p>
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
          <nav aria-label="Pages">
            <h4>Pages</h4>
            <ul>
              <li><Link to="/work">Work</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/training">Training</Link></li>
              <li><Link to="/videos">Videos</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/team">Team</Link></li>
            </ul>
          </nav>
          <nav aria-label="Elsewhere">
            <h4>Elsewhere</h4>
            <ul>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a></li>
              <li><a href={`mailto:${EMAIL}`}>Email <ArrowUpRight size={13} aria-hidden="true" /></a></li>
              <li><Link to="/schedule-call">Schedule a call</Link></li>
              <li><Link to="/services#pricing">Pricing</Link></li>
            </ul>
          </nav>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><Link to="/contact">Get a quote in 6 hours</Link></li>
            </ul>
          </div>
        </div>
        <p className="rs-footer-bigword" aria-hidden="true">RapidStack</p>
        <div className="rs-footer-bottom">
          <p>© {new Date().getFullYear()} RapidStack. All rights reserved.</p>
          <p>Websites from ₹9,000 · Quote within 6 hours · 24/7</p>
        </div>
      </div>
    </footer>
  );
}
