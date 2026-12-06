import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

// Lucide no longer ships brand icons, so the GitHub mark is inlined here
// (standard GitHub logo path, fill=currentColor).
const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.545 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.92 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>RapidStack</h2>
          <p>Building modern, scalable, and beautiful digital solutions.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Company</h4>
            <ul>
              {/* Hash links use react-router so they work from any route:
                  ScrollToHash in App.jsx scrolls to the section after
                  navigation. Plain <a href="#..."> links do not work from
                  other routes (e.g. /team) and caused full page reloads. */}
              <li><Link to="/#projects">Projects</Link></li>
              <li><Link to="/#pricing">Pricing</Link></li>
              <li><Link to="/team">Team</Link></li>
              <li><Link to="/#contact">Contact</Link></li>
            </ul>
          </div>
          {/* NOTE: the old "Resources" column (Blog, Careers, Privacy Policy,
              Terms of Service) was removed — every link was a dead "#".
              Restore it only when those pages actually exist. */}
        </div>
        <div className="footer-contact">
          <h4>Contact Us</h4>
          {/* NOTE: email/phone below are shown as-is. The site contains
              several different addresses/numbers — the official ones still
              need the owner's confirmation (see README). */}
          <p>Email: info@rapidstack.com</p>
          <p>Phone: +91 7667761697</p>
          <div className="footer-socials">
            {/* GitHub points to the owner's public profile. LinkedIn and
                Twitter icons were removed — no verified profile URLs exist
                yet. Add them back once the URLs are confirmed. */}
            <a href="https://github.com/NavnitRicky" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} RapidStack. All rights reserved.</p>
      </div>
    </footer>
  );
}
