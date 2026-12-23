import './Project.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import WebsiteModal from './WebsiteModal';
import Reveal from './Reveal';
import { PROJECTS } from '../data/projects';

export function BrowserFrame({ image, alt, url }) {
  return (
    <div className="rs-browser">
      <div className="rs-browser-bar" aria-hidden="true">
        <span className="rs-dot rs-dot-r" />
        <span className="rs-dot rs-dot-y" />
        <span className="rs-dot rs-dot-g" />
        <span className="rs-browser-url">{url.replace('https://', '')}</span>
      </div>
      <img src={image} alt={alt} loading="lazy" />
    </div>
  );
}

export default function ProjectShowcase() {
  const [modalUrl, setModalUrl] = useState(null);
  return (
    <section id="work" className="project-showcase rs-work">
      <div className="container rs-container">
        <Reveal>
          <p className="rs-kicker">Selected work</p>
          <h2 className="rs-heading">
            Real projects, <em className="rs-accent-violet">live on the web</em>
          </h2>
          <p className="rs-subheading">
            A selection of platforms our team has built and shipped — open a case
            study or visit the live site.
          </p>
        </Reveal>
        <div className="projects-grid rs-work-grid">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={i * 100}>
              <article className="project-card rs-wcard spotlight tilt">
                <BrowserFrame image={project.image} alt={project.title} url={project.site} />
                <div className="project-content">
                  <p className="rs-wcard-cat">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag rs-pill">{tech}</span>
                    ))}
                  </div>
                  <div className="rs-wcard-actions">
                    <Link to={`/work/${project.slug}`} className="rs-pill-cta rs-pill-cta-small">
                      Case study <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      className="rs-ghost-cta rs-ghost-small"
                      onClick={() => setModalUrl(project.site)}
                    >
                      View website <ExternalLink size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <WebsiteModal url={modalUrl} open={!!modalUrl} onClose={() => setModalUrl(null)} />
      </div>
    </section>
  );
}
