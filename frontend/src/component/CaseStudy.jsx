import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { BrowserFrame } from './ProjectShowcase';
import Reveal from './Reveal';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const other = idx >= 0 ? PROJECTS[(idx + 1) % PROJECTS.length] : null;

  if (!project) {
    return (
      <section className="rs-section rs-case">
        <div className="rs-container">
          <h1 className="rs-heading">Project not found</h1>
          <p className="rs-subheading">That case study does not exist.</p>
          <Link to="/work" className="rs-pill-cta rs-pill-cta-small">
            <ArrowLeft size={15} aria-hidden="true" /> Back to work
          </Link>
        </div>
      </section>
    );
  }

  const indexLabel = String(idx + 1).padStart(2, '0');
  const totalLabel = String(PROJECTS.length).padStart(2, '0');
  const giantWord = project.title.split(' ')[0];

  return (
    <section className="rs-section rs-case rsp-case-hero">
      <div className="rsp-case-glow" aria-hidden="true" />
      <span className="rsp-case-word" aria-hidden="true">{giantWord}</span>
      <div className="rs-container rsp-case-hero-inner">
        <Reveal>
          <Link to="/work" className="rs-back-link">
            <ArrowLeft size={16} aria-hidden="true" /> All work
          </Link>
          <div className="rsp-case-meta">
            <span className="rsp-case-index">
              {indexLabel} <span>/ {totalLabel}</span>
            </span>
            <p className="rs-kicker rsp-case-kicker">
              <i aria-hidden="true" /> {project.category}
            </p>
            <span className="rsp-live-pill"><i aria-hidden="true" /> Live site</span>
          </div>
          <h1 className="rs-heading">{project.title}</h1>
          <p className="rs-subheading">{project.description}</p>
          <div className="rsp-case-stack" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <span key={tech} className="rs-pill">{tech}</span>
            ))}
          </div>
          <a className="rsp-scroll-cue" href="#case-detail">
            Scroll to the build <i aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal delay={100}>
          <div className="rsp-case-shot" id="case-detail">
            <BrowserFrame image={project.image} alt={project.title} url={project.site} />
          </div>
        </Reveal>
        <div className="rs-case-grid">
          <Reveal>
            <article className="rs-card spotlight">
              <h3>About this build</h3>
              <p>{project.detail}</p>
              {project.points && (
                <ul className="rs-check-list">
                  {project.points.map((point) => (
                    <li key={point}><Check size={16} aria-hidden="true" /> {point}</li>
                  ))}
                </ul>
              )}
              <div className="rs-pills">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rs-pill">{tech}</span>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="rs-card rs-card-cta spotlight">
              <h3>Want something like this?</h3>
              <p>
                Business websites start from ₹9,000. Tell us your idea and get a
                quote within 6 hours.
              </p>
              <div className="rs-wcard-actions">
                <a
                  href={project.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rs-ghost-cta rs-ghost-small"
                >
                  Visit live site <ExternalLink size={15} aria-hidden="true" />
                </a>
                <Link to="/contact" className="rs-pill-cta rs-pill-cta-small">
                  Start your project <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
        {other && other.slug !== project.slug && (
          <Reveal delay={80}>
            <Link to={`/work/${other.slug}`} className="rsp-next-case rsp-glass spotlight">
              <span>
                <small>
                  Next case study · {String(PROJECTS.indexOf(other) + 1).padStart(2, '0')} / {totalLabel}
                </small>
                <strong>{other.title}</strong>
                <span>{other.category}</span>
              </span>
              <span className="rsp-next-arrow" aria-hidden="true">
                <ArrowRight size={24} />
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
