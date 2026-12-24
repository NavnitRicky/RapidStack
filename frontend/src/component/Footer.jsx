import { Link } from 'react-router-dom';
import { ArrowUpRight, AtSign, CalendarCheck, Mail, MessageCircle, Phone } from 'lucide-react';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from './HomeSections';

export default function Footer() {
  return (
    <footer className="rs-footer rs-footer-parity">
      <div className="rs-container">
        <div className="rs-footer-top">
          <div className="rs-footer-brand">
            <p className="rs-monogram rs-footer-mono">
              <span aria-hidden="true">RS</span>
              <span className="rs-wordmark">RapidStack</span>
            </p>
            <p className="rs-footer-text">
              Freelance web development team. Business websites from ₹9,000,
              quote within 6 hours, available 24/7.
            </p>
            <ul className="rs-footer-contact-rows">
              <li>
                <AtSign size={16} aria-hidden="true" />
                <span>RapidStack</span>
                <small>Web development team</small>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                <small>24/7</small>
              </li>
            </ul>
            <div className="rs-footer-quick" aria-label="Reach RapidStack">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with RapidStack on WhatsApp" title="WhatsApp">
                <MessageCircle size={18} aria-hidden="true" /><span>WhatsApp</span>
              </a>
              <a href={PHONE_TEL} aria-label={`Call RapidStack on ${PHONE_DISPLAY}`} title="Call">
                <Phone size={18} aria-hidden="true" /><span>Call</span>
              </a>
              <a href={`mailto:${EMAIL}`} aria-label={`Email RapidStack at ${EMAIL}`} title="Email">
                <Mail size={18} aria-hidden="true" /><span>Email</span>
              </a>
              <Link to="/schedule-call" aria-label="Schedule a call with RapidStack" title="Schedule a call">
                <CalendarCheck size={18} aria-hidden="true" /><span>Book a call</span>
              </Link>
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
              <li><Link to="/contact">Contact</Link></li>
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
