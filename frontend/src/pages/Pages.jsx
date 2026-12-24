import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MessageCircle,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Reveal from '../component/Reveal';
import { SceneCanvas, SplitTitle } from '../component/Effects';
import { BrowserFrame } from '../component/ProjectShowcase';
import PricingSection from '../component/PricingSection';
import QuoteRequest from '../component/QuoteRequest';
import {
  BriefBuilder,
  CtaBand,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICES,
  TEAM,
  TECH,
  TRAINING,
  WHY,
  WHATSAPP_URL,
} from '../component/HomeSections';
import { PROJECTS } from '../data/projects';

function PageHero({ kicker, title, sub, variant }) {
  return (
    <section className="rs-page-hero">
      {variant && (
        <div className="rs-page-hero-scene" aria-hidden="true">
          <SceneCanvas variant={variant} />
        </div>
      )}
      <div className="rs-container rs-page-hero-inner">
        <Reveal>
          <p className="rs-kicker">{kicker}</p>
          <SplitTitle text={title} as="h1" className="rs-page-title" />
          {sub && <p className="rs-subheading">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- /work ---------------- */
const WORK_FILTERS = ['All', 'E-commerce', 'Platform', 'Web App', 'Website'];
export function WorkPage() {
  const [filter, setFilter] = useState('All');
  const shown = PROJECTS.filter((p) => filter === 'All' || p.tags.includes(filter));
  return (
    <>
      <PageHero
        kicker="Selected work"
        title="Real projects, live on the web"
        sub="Platforms our team has built and shipped — open a case study or visit the live site. No mockups passed off as clients."
        variant="work"
      />
      <section className="rs-section rs-page-body">
        <div className="rs-container">
          <Reveal>
            <div className="rs-filters" role="tablist" aria-label="Filter projects">
              {WORK_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  className={`rs-chip ${filter === f ? 'is-active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
          <div className="rs-work-grid" key={filter}>
            {shown.map((project, i) => (
              <Reveal key={project.slug} delay={i * 90}>
                <article className="rs-wcard spotlight tilt">
                  <BrowserFrame image={project.image} alt={project.title} url={project.site} />
                  <div className="rs-wcard-body">
                    <p className="rs-wcard-cat">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="rs-pills">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rs-pill">{tech}</span>
                      ))}
                    </div>
                    <div className="rs-wcard-actions">
                      <Link to={`/work/${project.slug}`} className="rs-pill-cta rs-pill-cta-small">
                        Case study <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      <a href={project.site} target="_blank" rel="noopener noreferrer" className="rs-ghost-cta rs-ghost-small">
                        Visit live site
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          {shown.length === 0 && <p className="rs-subheading">No projects in this category yet.</p>}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/* ---------------- shared svx tabbed explorer ---------------- */
function SvcTabs({ tabs, ariaLabel }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div className="rs-svx">
      <div className="rs-svx-tabs" role="tablist" aria-label={ariaLabel}>
        {tabs.map((t, i) => (
          <button
            key={t.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? 'is-active' : ''}
            onClick={() => setActive(i)}
          >
            {t.icon && <t.icon size={17} aria-hidden="true" />}
            {t.title}
          </button>
        ))}
      </div>
      <article className="rs-svx-panel spotlight" key={tab.title}>
        <h3>{tab.title}</h3>
        <p>{tab.text}</p>
        <ul className="rs-check-list">
          {tab.points.map((point) => (
            <li key={point}><Check size={16} aria-hidden="true" /> {point}</li>
          ))}
        </ul>
        {tab.price && <p className="rs-card-price">{tab.price}</p>}
        <Link to="/contact" className="rs-pill-cta rs-pill-cta-small magnetic">
          Get a quote in 6 hours <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </article>
    </div>
  );
}

const PROCESS = [
  { step: '01', title: 'Discover', text: 'We talk about your business, customers and goals — then send a clear quote within 6 hours. No jargon, no pressure.' },
  { step: '02', title: 'Design', text: 'You see the look and structure first: pages, colours and content flow, designed mobile-first for your customers.' },
  { step: '03', title: 'Build', text: 'Frontend, backend, payments and admin — built by our four specialists and tested as we go, not at the end.' },
  { step: '04', title: 'Launch', text: 'We deploy, connect your domain and hand over with support. Reach us 24/7 on call or WhatsApp after launch too.' },
];

export function ProcessSection({ title = 'How we work' }) {
  return (
    <section className="rs-section">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Process</p>
          <SplitTitle text={title} className="rs-heading rs-split-center" />
          <p className="rs-subheading">Discover, design, build, launch — a simple path from first call to live website.</p>
        </Reveal>
        <div className="rs-process-grid">
          {PROCESS.map((item, i) => (
            <Reveal key={item.step} delay={i * 90}>
              <article className="rs-process-card spotlight tilt">
                <span className="rs-process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- /services ---------------- */
export function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Everything your business needs online"
        sub="Business websites from ₹9,000, web apps, e-commerce and AI features — design, development, deployment and support from one small team."
        variant="float"
      />
      <Reveal><PricingSection /></Reveal>
      <section className="rs-section rs-section-alt">
        <div className="rs-container">
          <Reveal>
            <p className="rs-kicker">Grow your business</p>
            <SplitTitle text="Why a website pays for itself" className="rs-heading rs-split-center" />
          </Reveal>
          <div className="rs-why-grid">
            {WHY.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 90}>
                <article className="rs-card spotlight tilt">
                  <div className="rs-card-icon"><item.icon size={24} aria-hidden="true" /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="rs-section">
        <div className="rs-container">
          <Reveal>
            <p className="rs-kicker">Explore services</p>
            <SplitTitle text="Pick what you need" className="rs-heading rs-split-center" />
            <p className="rs-subheading">Tap a service to see what is included. Not sure? Build a brief below and we will suggest the simplest option that works.</p>
          </Reveal>
          <Reveal delay={80}>
            <SvcTabs tabs={SERVICES} ariaLabel="Services explorer" />
          </Reveal>
        </div>
      </section>
      <ProcessSection />
      <BriefBuilder />
      <CtaBand />
    </>
  );
}

/* ---------------- /training ---------------- */
const TRAINING_TABS = TRAINING.map((t) => ({
  ...t,
  icon: GraduationCap,
  text: 'Practical, project-based guidance from developers who ship real products — for students and early-career developers.',
  price: 'Custom quote',
}));
export function TrainingPage() {
  return (
    <>
      <PageHero
        kicker="Training & mentorship"
        title="Learn by building real projects"
        sub="React, backend and full-stack mentorship from the RapidStack team — hands-on, project-based, with code reviews and doubt sessions."
        variant="float"
      />
      <section className="rs-section rs-page-body">
        <div className="rs-container">
          <Reveal>
            <p className="rs-kicker">Training tracks</p>
            <SplitTitle text="Choose your track" className="rs-heading rs-split-center" />
          </Reveal>
          <Reveal delay={80}>
            <SvcTabs tabs={TRAINING_TABS} ariaLabel="Training tracks" />
          </Reveal>
        </div>
      </section>
      <ProcessSection title="How training works" />
      <CtaBand />
    </>
  );
}

/* ---------------- /videos ---------------- */
const VIDEO_TOPICS = [
  { title: 'Why your business needs a website', length: 'Coming soon' },
  { title: 'What a ₹9,000 website actually includes', length: 'Coming soon' },
  { title: 'WhatsApp enquiries from your website', length: 'Coming soon' },
  { title: 'React basics for beginners', length: 'Coming soon' },
];
export function VideosPage() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <PageHero
        kicker="Videos"
        title="Why a website, explained simply"
        sub="Short, practical videos for business owners and students. The first series is in production — here is what is coming."
        variant="float"
      />
      <section className="rs-section rs-page-body">
        <div className="rs-container">
          <div className="rs-why-grid">
            {WHY.slice(0, 2).map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <article className="rs-card spotlight">
                  <div className="rs-card-icon"><item.icon size={24} aria-hidden="true" /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="rs-player spotlight">
              <div className="rs-player-screen">
                <span className="rs-player-badge"><Sparkles size={14} aria-hidden="true" /> Coming soon</span>
                <button
                  type="button"
                  className="rs-player-play magnetic"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause preview' : 'Play preview'}
                >
                  {playing ? <Pause size={30} aria-hidden="true" /> : <Play size={30} aria-hidden="true" />}
                </button>
                <p className="rs-player-title">
                  {playing ? 'Preview playing — full videos launching soon' : 'RapidStack video series'}
                </p>
                <div className={`rs-player-bars ${playing ? 'is-playing' : ''}`} aria-hidden="true">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <span key={i} style={{ animationDelay: `${(i % 9) * 90}ms` }} />
                  ))}
                </div>
              </div>
              <div className="rs-player-controls" aria-hidden="true">
                <span className="rs-player-time">{playing ? '00:07' : '00:00'}</span>
                <span className="rs-player-progress"><i className={playing ? 'is-playing' : ''} /></span>
                <span className="rs-player-time">--:--</span>
              </div>
              <ul className="rs-player-list">
                {VIDEO_TOPICS.map((video, i) => (
                  <li key={video.title} className={i === 0 ? 'is-next' : ''}>
                    <span className="rs-player-num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{video.title}</span>
                    <small>{video.length}</small>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal>
            <p className="rs-subheading">
              Want us to cover a topic?{' '}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Tell us on WhatsApp</a>{' '}
              — or skip the wait and{' '}
              <Link to="/contact">get your quote within 6 hours</Link>.
            </p>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/* ---------------- /about ---------------- */
const TIMELINE = [
  { title: 'Frontend Lead — Navnit Kumar', text: 'Interfaces people enjoy using: React, responsive design and the look and feel of every RapidStack build.' },
  { title: 'Backend — Rohit Kumar Singh', text: 'APIs, databases, authentication and payments that keep products fast and secure behind the scenes.' },
  { title: 'DevOps / Tester — Priyanka Kumari', text: 'Deployments, hosting and testing, so launches stay up and releases ship without surprises.' },
  { title: 'Debugger — Raushan Kumar', text: 'Hunting issues before your users see them, and keeping every release clean.' },
];
const VALUES = [
  { title: 'Honest pricing', text: 'Websites from ₹9,000 with a clear quote within 6 hours — no hidden charges appearing later.' },
  { title: 'Direct access', text: 'You talk to the people building your project, 24/7 on call and WhatsApp. No hand-offs.' },
  { title: 'Real work only', text: 'We show live projects we actually built — PadhaiXpress, Innovience and this site.' },
];
export function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About RapidStack"
        title="A small team that ships"
        sub="Four specialists covering frontend, backend, DevOps/testing and debugging — building websites, web apps and e-commerce for growing businesses."
        variant="float"
      />
      <section className="rs-section rs-page-body">
        <div className="rs-container rs-about-grid">
          <Reveal>
            <div className="rs-portrait rs-portrait-glow">
              <img src="/images/navnit.jpg" alt="Navnit Kumar, Frontend Lead at RapidStack" loading="lazy" />
              <p><strong>Navnit Kumar</strong><span>Frontend Lead, RapidStack</span></p>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="rs-kicker rs-kicker-left">Meet the team</p>
              <SplitTitle text="Every skill covered" className="rs-deck-title" />
              <p className="rs-subheading rs-subheading-left">
                RapidStack is a freelance web development team. You deal directly
                with the builders, get a quote within 6 hours, and can reach us
                24/7 on call or WhatsApp at {PHONE_DISPLAY}.
              </p>
            </Reveal>
            <div className="rs-team-grid rs-team-grid-2">
              {TEAM.map((member, i) => (
                <Reveal key={member.name} delay={i * 80}>
                  <article className="rs-team-card spotlight tilt">
                    <img src={member.image} alt={member.name} loading="lazy" />
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <div className="rs-center">
                <Link to="/team" className="rs-ghost-cta">Full team profiles <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="rs-section rs-section-alt">
        <div className="rs-container">
          <Reveal>
            <p className="rs-kicker">Who does what</p>
            <SplitTitle text="One team, four roles" className="rs-heading rs-split-center" />
          </Reveal>
          <div className="rs-timeline">
            {TIMELINE.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="rs-timeline-item spotlight">
                  <span className="rs-timeline-dot" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="rs-section">
        <div className="rs-container">
          <Reveal>
            <p className="rs-kicker">Our stack</p>
            <SplitTitle text="Tools we build with" className="rs-heading rs-split-center" />
          </Reveal>
          <div className="rs-tech-grid">
            {TECH.map((group, i) => (
              <Reveal key={group.group} delay={i * 90}>
                <article className="rs-card spotlight">
                  <span className="rs-skill-orb" aria-hidden="true" />
                  <h3>{group.group}</h3>
                  <div className="rs-pills">
                    {group.items.map((item) => <span key={item} className="rs-pill">{item}</span>)}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="rs-why-grid rs-values-grid">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 80}>
                <article className="rs-card spotlight">
                  <div className="rs-card-icon"><ShieldCheck size={24} aria-hidden="true" /></div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/* ---------------- /contact ---------------- */
export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Tell us about your project"
        sub="Get a quote within 6 hours. Call, WhatsApp, email — or use the form below and we will come back to you."
        variant="plane"
      />
      <section className="rs-section rs-page-body">
        <div className="rs-container">
          <Reveal>
            <p className="rs-status-pulse">
              <span className="rs-pulse-dot" aria-hidden="true" />
              Available now · 24/7 · Quote within 6 hours
            </p>
          </Reveal>
          <div className="rs-contact-grid">
            <Reveal>
              <a className="rs-contact-card spotlight tilt" href={PHONE_TEL}>
                <span className="rs-card-icon"><Phone size={24} aria-hidden="true" /></span>
                <h3>Quick call</h3>
                <p>{PHONE_DISPLAY}</p>
                <small>Tap to call now</small>
              </a>
            </Reveal>
            <Reveal delay={80}>
              <a className="rs-contact-card spotlight tilt" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <span className="rs-card-icon"><MessageCircle size={24} aria-hidden="true" /></span>
                <h3>WhatsApp</h3>
                <p>{PHONE_DISPLAY}</p>
                <small>Fastest reply, 24/7</small>
              </a>
            </Reveal>
            <Reveal delay={160}>
              <div className="rs-contact-card spotlight tilt">
                <span className="rs-card-icon"><Mail size={24} aria-hidden="true" /></span>
                <h3>Email</h3>
                <p>{EMAIL}</p>
                <button type="button" className="rs-copy-btn" onClick={copyEmail}>
                  {copied ? <><Check size={15} aria-hidden="true" /> Copied!</> : <><Copy size={15} aria-hidden="true" /> Copy email</>}
                </button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={80}>
            <p className="rs-center">
              <Link to="/schedule-call" className="rs-ghost-cta magnetic">
                Prefer a scheduled call? Book a time <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
      <Reveal><QuoteRequest /></Reveal>
      <CtaBand />
    </>
  );
}
