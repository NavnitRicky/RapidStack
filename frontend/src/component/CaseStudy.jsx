import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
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

  return (
    <section className="rs-section rs-case">
      <div className="rs-container">
        <Reveal>
          <Link to="/work" className="rs-back-link">
            <ArrowLeft size={16} aria-hidden="true" /> All work
          </Link>
          <p className="rs-kicker">{project.category}</p>
          <h1 className="rs-heading">{project.title}</h1>
          <p className="rs-subheading">{project.description}</p>
        </Reveal>
        <Reveal delay={100}>
          <BrowserFrame image={project.image} alt={project.title} url={project.site} />
        </Reveal>
        <div className="rs-case-grid">
          <Reveal>
            <article className="rs-card spotlight">
              <h3>About this build</h3>
              <p>{project.detail}</p>
              {project.points && (
                <ul className="rs-check-list">
                  {project.points.map((point) => <li key={point}>{point}</li>)}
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
              {other && other.slug !== project.slug && (
                <Link to={`/work/${other.slug}`} className="rs-case-next-card">
                  <small>Next case study</small>
                  <strong>{other.title} <ArrowRight size={16} aria-hidden="true" /></strong>
                  <span>{other.category}</span>
                </Link>
              )}
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
