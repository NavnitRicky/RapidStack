import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Clock3,
  Globe,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import GardenCanvas from './GardenCanvas';
import HoloCard from './HoloCard';
import { Counter, SparkleCanvas, SplitTitle } from './Effects';
import { BrowserFrame } from './ProjectShowcase';
import { PROJECTS } from '../data/projects';
import Reveal from './Reveal';

export const PHONE_DISPLAY = '+91 7667761697';
export const PHONE_TEL = 'tel:+917667761697';
export const WHATSAPP_URL =
  'https://wa.me/917667761697?text=Hi%20RapidStack%2C%20I%20want%20a%20website%20for%20my%20business.';
export const EMAIL = 'RapidStack@gmail.com';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/** Magnetic hover: the button leans toward the cursor, then springs back. */
function useMagnetic() {
  const ref = useRef(null);
  const onMove = (event) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return { ref, onMove, onLeave };
}

export function Hero() {
  const innerRef = useRef(null);
  const canvasWrapRef = useRef(null);

  // Scroll fade + parallax: content lifts and fades, garden drifts slower.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const vh = window.innerHeight || 1;
        const p = Math.min(1, y / (vh * 0.85));
        if (innerRef.current) {
          innerRef.current.style.opacity = String(1 - p * 1.15);
          innerRef.current.style.transform = `translateY(${p * -70}px)`;
        }
        if (canvasWrapRef.current) {
          canvasWrapRef.current.style.transform = `translateY(${y * 0.32}px) scale(${1 + p * 0.06})`;
          canvasWrapRef.current.style.opacity = String(1 - p * 0.35);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="hero" className="rs-hero-garden">
      <div className="rs-garden-wrap" ref={canvasWrapRef} aria-hidden="true">
        <GardenCanvas />
      </div>
      <div className="rs-hero-garden-inner" ref={innerRef}>
        <h1 className="rs-hero-name">RapidStack</h1>
        <p className="rs-hero-role-line">
          Web Development Team — Websites, Web Apps &amp; E-commerce
        </p>
        <Link to="/services" className="rs-hero-pill magnetic">
          Business websites from ₹9,000 <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="rs-scroll-explore"
          onClick={() => scrollToId('need')}
          aria-label="Scroll to explore"
        >
          <span>Scroll to explore</span>
          <ChevronDown size={20} aria-hidden="true" className="rs-chevron-bounce" />
        </button>
      </div>
    </section>
  );
}

/* ---------------- Giant NEED section ---------------- */
const NEED_SLIDES = [
  { word: 'WEBSITE?', tone: 'pink', href: '/services', cta: 'See services' },
  { word: 'TRAINER?', tone: 'violet', href: '/training', cta: 'See training' },
  { word: 'DEVELOPER?', tone: 'gold', href: '/contact', cta: 'Hire the team' },
];
export function NeedSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % NEED_SLIDES.length), 2800);
    return () => clearInterval(t);
  }, [paused]);
  const slide = NEED_SLIDES[index];
  return (
    <section
      id="need"
      className={`rs-need-section tone-${slide.tone}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <SparkleCanvas />
      <div className="rs-need-glow" aria-hidden="true" />
      <div className="rs-container rs-need-inner">
        <Reveal>
          <h2 className="rs-need-title" aria-live="polite">
            <span className="rs-need-small">NEED A</span>
            <span className="rs-need-word-big" key={slide.word}>{slide.word}</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="rs-need-actions">
            <Link to={slide.href} className="rs-hero-pill magnetic" key={slide.cta}>
              {slide.cta} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <div className="rs-need-dots" role="tablist" aria-label="Choose what you need">
              {NEED_SLIDES.map((s, i) => (
                <button
                  key={s.word}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Need a ${s.word.toLowerCase()}`}
                  className={i === index ? 'is-active' : ''}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Intro + holo card + counters ---------------- */
export function IntroHolo() {
  return (
    <section id="intro" className="rs-section rs-intro-holo">
      <div className="rs-container rs-intro-grid">
        <div>
          <Reveal>
            <h2 className="rs-intro-name">RapidStack</h2>
            <p className="rs-intro-tagline">
              We build websites that grow your business — and train the
              developers who build them.
            </p>
            <div className="rs-hero-ctas rs-intro-ctas">
              <Link to="/contact" className="rs-hero-pill magnetic">
                Start a project <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/training" className="rs-ghost-cta magnetic">Book a training</Link>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="rs-counters">
              <Counter value={4} label="team specialists" />
              <Counter value={6} suffix="h" label="quote turnaround" />
              <Counter value={24} suffix="/7" label="support availability" />
              <Counter value={9000} prefix="₹" format label="websites starting from" />
            </div>
          </Reveal>
        </div>
        <Reveal delay={160}>
          <HoloCard />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Deck carousel (services / work) ---------------- */
export function Deck({ id, kicker, title, children, count }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const go = (next) => {
    const clamped = Math.max(0, Math.min(count - 1, next));
    setIndex(clamped);
    const track = trackRef.current;
    const card = track?.children[clamped];
    if (track && card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 8, behavior: 'smooth' });
    }
  };
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    setIndex(best);
  };
  return (
    <section id={id} className="rs-section rs-deck-section">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker rs-kicker-left">{kicker}</p>
          <div className="rs-deck-head">
            <SplitTitle text={title} className="rs-deck-title" />
            <div className="rs-deck-nav">
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Next slide">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={100}>
        <div className="rs-deck-track" ref={trackRef} onScroll={onScroll}>
          {children}
        </div>
        <div className="rs-deck-dots" aria-hidden="true">
          {Array.from({ length: count }).map((_, i) => (
            <span key={i} className={i === index ? 'is-active' : ''} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function ServicesDeck() {
  const cards = SERVICES.slice(0, 4);
  return (
    <Deck id="services" kicker="What we do" title="Services, end to end" count={cards.length}>
      {cards.map((service) => (
        <article className="rs-deck-card-big spotlight tilt" key={service.title}>
          <div className="rs-card-icon"><service.icon size={26} aria-hidden="true" /></div>
          <h3>{service.title}</h3>
          <p>{service.text}</p>
          <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <p className="rs-card-price">{service.price}</p>
          <Link to="/services" className="rs-deck-link">Explore service <ArrowRight size={15} aria-hidden="true" /></Link>
        </article>
      ))}
    </Deck>
  );
}

export function WorkDeck() {
  return (
    <Deck id="work" kicker="Products shipped" title="Real projects, live on the web" count={PROJECTS.length}>
      {PROJECTS.map((project) => (
        <article className="rs-deck-card-big rs-deck-work spotlight" key={project.slug}>
          <BrowserFrame image={project.image} alt={project.title} url={project.site} />
          <p className="rs-wcard-cat">{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="rs-pills">
            {project.technologies.map((tech) => <span key={tech} className="rs-pill">{tech}</span>)}
          </div>
          <div className="rs-wcard-actions">
            <Link to={`/work/${project.slug}`} className="rs-pill-cta rs-pill-cta-small">
              Case study <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/work" className="rs-ghost-cta rs-ghost-small">All work</Link>
          </div>
        </article>
      ))}
    </Deck>
  );
}

const MARQUEE_ITEMS = [
  'Business Websites',
  'Web Apps & SaaS',
  'E-commerce',
  'AI Integration',
  'Developer Training',
  'Mobile-First Design',
  'Fast Delivery',
  'Support 24/7',
];

export function Marquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="rs-marquee" aria-label={`We offer: ${MARQUEE_ITEMS.join(', ')}`}>
      <div className="rs-marquee-track" aria-hidden="true">
        {[0, 1].map((half) => (
          <div className="rs-marquee-half" key={half}>
            {row.map((item, i) => (
              <span className="rs-marquee-item" key={`${half}-${i}`}>
                {item} <span className="rs-marquee-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export const SERVICES = [
  {
    icon: Globe,
    title: 'Business Websites',
    text: 'A fast, mobile-first website that tells your story and turns visitors into enquiries.',
    points: ['Custom design, no cookie-cutter templates', 'WhatsApp & call buttons built in', 'Basic SEO so customers can find you'],
    price: 'Starting from ₹9,000',
  },
  {
    icon: LayoutDashboard,
    title: 'Web Apps / SaaS Products',
    text: 'Dashboards, portals and full-stack products with login, database and admin panels.',
    points: ['React frontend + Node.js backend', 'Authentication & role-based access', 'Deployed and maintained by us'],
    price: 'Custom quote',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    text: 'Online stores with product catalogues, carts and secure online payments.',
    points: ['Razorpay payment integration', 'Order & inventory management', 'Easy checkout on mobile'],
    price: 'Custom quote',
  },
  {
    icon: Bot,
    title: 'AI Integration',
    text: 'Add practical AI features to your product — chat, search, summaries and automation.',
    points: ['AI chat assistants for your site', 'Smart search & recommendations', 'Workflow automation'],
    price: 'Custom quote',
  },
  {
    icon: GraduationCap,
    title: 'Developer Training / Mentorship',
    text: 'Learn modern web development with guidance from developers who ship real projects.',
    points: ['React & full-stack fundamentals', 'Project-based, hands-on learning', 'Code reviews & doubt sessions'],
    price: 'Custom quote',
  },
];

export function Services() {
  return (
    <section id="services" className="rs-section">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">What we do</p>
          <h2 className="rs-heading">
            Services, <em className="rs-accent-violet">end to end</em>
          </h2>
          <p className="rs-subheading">
            From a simple business website to a full product — design, development,
            deployment and support, handled by one team.
          </p>
        </Reveal>
        <div className="rs-services-grid">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 90}>
              <article className="rs-card spotlight tilt">
                <div className="rs-card-icon">
                  <service.icon size={24} aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="rs-card-price">{service.price}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={180}>
            <article className="rs-card rs-card-cta spotlight">
              <h3>Not sure what you need?</h3>
              <p>
                Tell us about your business and we will suggest the simplest option
                that works — with a quote within 6 hours.
              </p>
              <button type="button" className="rs-pill-cta rs-pill-cta-small" onClick={() => scrollToId('contact')}>
                Get a free quote <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export const WHY = [
  {
    icon: SearchCheck,
    title: 'Customers search online first',
    text: 'Before visiting or calling, people look you up. A website makes sure they find you — with your services, photos and contact details in one place.',
  },
  {
    icon: Store,
    title: 'Open 24/7, even when you are not',
    text: 'Your shop or office closes, but your website keeps answering questions, showing your work and collecting enquiries around the clock.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust & credibility',
    text: 'A professional website signals that your business is real and serious — especially when competitors already have one.',
  },
  {
    icon: MessageCircle,
    title: 'Enquiries straight to WhatsApp',
    text: 'One-tap call and WhatsApp buttons turn a casual visitor into a conversation, without any complicated forms in the way.',
  },
];

export function WhyWebsite() {
  return (
    <section id="why" className="rs-section rs-section-alt">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Why a website</p>
          <h2 className="rs-heading">
            Why your business needs a <em className="rs-accent-pink">website</em>
          </h2>
        </Reveal>
        <div className="rs-why-grid">
          {WHY.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 90}>
              <article className="rs-card spotlight">
                <div className="rs-card-icon">
                  <item.icon size={24} aria-hidden="true" />
                </div>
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

export const TEAM = [
  { name: 'Navnit Kumar', role: 'Frontend Lead', image: '/images/navnit.jpg' },
  { name: 'Rohit Kumar Singh', role: 'Backend', image: '/images/rohit.jpg' },
  { name: 'Priyanka Kumari', role: 'DevOps / Tester', image: '/images/priyanka.jpg' },
  { name: 'Raushan Kumar', role: 'Debugger', image: '/images/raushan.jpg' },
];

export function TeamPreview() {
  return (
    <section id="team-preview" className="rs-section">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">The team</p>
          <h2 className="rs-heading">
            Small team, <em className="rs-accent-gold">every skill covered</em>
          </h2>
          <p className="rs-subheading">
            You talk directly to the people building your project — no hand-offs,
            no confusion.
          </p>
        </Reveal>
        <div className="rs-team-grid">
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
            <Link to="/team" className="rs-ghost-cta">
              Meet the full team <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Intro / entry animation ---------------- */
export function IntroOverlay() {
  const [gone, setGone] = useState(() => {
    try {
      return (
        sessionStorage.getItem('rs-intro-seen') === '1' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (gone) return undefined;
    const t = setTimeout(() => dismiss(), 1700);
    return () => clearTimeout(t);
  }, [gone]);
  function dismiss() {
    try { sessionStorage.setItem('rs-intro-seen', '1'); } catch { /* ignore */ }
    setGone(true);
  }
  if (gone) return null;
  return (
    <button type="button" className="rs-intro" onClick={dismiss} aria-label="Skip intro">
      <span className="rs-intro-crowd" aria-hidden="true">
        {Array.from({ length: 28 }).map((_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </span>
      <span className="rs-intro-word" aria-hidden="true">
        {'RapidStack'.split('').map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 55}ms` }}>{ch}</span>
        ))}
      </span>
      <span className="rs-intro-sub">Websites from ₹9,000 · tap to skip</span>
    </button>
  );
}

/* ---------------- Rotating "Need a ..." selector ---------------- */
const NEED_WORDS = ['website', 'web app', 'online store', 'AI feature', 'mentor'];
export function NeedRotator() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % NEED_WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="rs-need">
      Need a{' '}
      <span className="rs-need-word" key={NEED_WORDS[index]}>
        {NEED_WORDS[index]}
      </span>
      ? <button type="button" onClick={() => scrollToId('brief')}>Build your brief →</button>
    </p>
  );
}

/* ---------------- Training ---------------- */
export const TRAINING = [
  { title: 'React & Frontend', points: ['Components, hooks & routing', 'Responsive, mobile-first UI', 'Real project practice'] },
  { title: 'Backend & APIs', points: ['Node.js & Express APIs', 'Databases & authentication', 'Payments & deployment basics'] },
  { title: 'Mentorship', points: ['Code reviews on your project', 'Doubt-clearing sessions', 'Portfolio & interview guidance'] },
];
export function Training() {
  return (
    <section id="training" className="rs-section">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Training & mentorship</p>
          <h2 className="rs-heading">Learn by <em className="rs-accent-green">building</em></h2>
          <p className="rs-subheading">
            Practical, project-based guidance from developers who ship real
            products — for students and early-career developers.
          </p>
        </Reveal>
        <div className="rs-services-grid">
          {TRAINING.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <article className="rs-card spotlight tilt">
                <div className="rs-card-icon"><GraduationCap size={24} aria-hidden="true" /></div>
                <h3>{item.title}</h3>
                <ul>{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="rs-card-price">Custom quote</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- About + honest stats + deck ---------------- */
const ABOUT_STATS = [
  { value: '4', label: 'Team specialists' },
  { value: '₹9,000', label: 'Websites starting from' },
  { value: '6 hrs', label: 'Quote turnaround' },
  { value: '24/7', label: 'Availability' },
];
const DECK = [
  { title: 'Frontend', text: 'Interfaces people enjoy using — led by Navnit Kumar.' },
  { title: 'Backend', text: 'APIs, databases & payments — led by Rohit Kumar Singh.' },
  { title: 'DevOps & Testing', text: 'Deployments that stay up — led by Priyanka Kumari.' },
  { title: 'Debugging', text: 'Issues caught before your users see them — Raushan Kumar.' },
];
export function About() {
  const [deckIndex, setDeckIndex] = useState(0);
  return (
    <section id="about" className="rs-section rs-section-alt">
      <div className="rs-container rs-about-grid">
        <Reveal>
          <div className="rs-portrait">
            <img src="/images/navnit.jpg" alt="Navnit Kumar, Frontend Lead at RapidStack" loading="lazy" />
            <p><strong>Navnit Kumar</strong><span>Frontend Lead, RapidStack</span></p>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="rs-kicker">About RapidStack</p>
            <h2 className="rs-heading">A small team that <em className="rs-accent-pink">ships</em></h2>
            <p className="rs-subheading rs-subheading-left">
              RapidStack is a freelance web development team covering frontend,
              backend, DevOps/testing and debugging. You deal directly with the
              builders, get a quote within 6 hours, and can reach us 24/7 on
              call or WhatsApp.
            </p>
          </Reveal>
          <div className="rs-stats">
            {ABOUT_STATS.map((stat) => (
              <div className="rs-stat spotlight" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="rs-deck" aria-label="What each part of the team does">
            {DECK.map((card, i) => {
              const offset = (i - deckIndex + DECK.length) % DECK.length;
              return (
                <button
                  type="button"
                  key={card.title}
                  className="rs-deck-card"
                  style={{ '--offset': offset, zIndex: DECK.length - offset }}
                  onClick={() => setDeckIndex((deckIndex + 1) % DECK.length)}
                  aria-label={`${card.title}. Tap to see the next card.`}
                >
                  <strong>{card.title}</strong>
                  <span>{card.text}</span>
                  <small>Tap for next →</small>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Tech pills / skills ---------------- */
export const TECH = [
  { group: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Supabase', 'Razorpay'] },
  { group: 'DevOps & Tools', items: ['Git & GitHub', 'Docker', 'CI/CD', 'Vercel', 'Postman', 'VS Code'] },
];
export function TechStack() {
  return (
    <section id="tech" className="rs-section">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Our stack</p>
          <h2 className="rs-heading">Tools we <em className="rs-accent-violet">build with</em></h2>
        </Reveal>
        <div className="rs-tech-grid">
          {TECH.map((group, i) => (
            <Reveal key={group.group} delay={i * 90}>
              <article className="rs-card spotlight">
                <h3>{group.group}</h3>
                <div className="rs-pills">
                  {group.items.map((item) => (
                    <span key={item} className="rs-pill">{item}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Brief / quote builder ---------------- */
const BRIEF_GROUPS = [
  { key: 'need', label: 'I need a…', options: ['Business website', 'Web app / SaaS', 'E-commerce store', 'AI integration', 'Training / mentorship'] },
  { key: 'features', label: 'Must-have features', multi: true, options: ['WhatsApp enquiries', 'Online payments', 'Login / accounts', 'Admin panel', 'Booking / forms'] },
  { key: 'timeline', label: 'Timeline', options: ['Within 1 week', '2–3 weeks', '1 month+', 'Flexible'] },
  { key: 'budget', label: 'Budget', options: ['₹9,000–₹15,000', '₹15,000–₹25,000', '₹25,000–₹50,000', '₹50,000+', 'Not sure yet'] },
];
export function BriefBuilder() {
  const [picked, setPicked] = useState({ need: 'Business website', features: [], timeline: '', budget: '' });
  const toggle = (group, option) => {
    setPicked((prev) => {
      if (group.multi) {
        const has = prev[group.key].includes(option);
        return { ...prev, [group.key]: has ? prev[group.key].filter((o) => o !== option) : [...prev[group.key], option] };
      }
      return { ...prev, [group.key]: prev[group.key] === option ? '' : option };
    });
  };
  const summary = [
    `Hi RapidStack, I need a ${picked.need || 'website'}.`,
    picked.features.length ? `Features: ${picked.features.join(', ')}.` : '',
    picked.timeline ? `Timeline: ${picked.timeline}.` : '',
    picked.budget ? `Budget: ${picked.budget}.` : '',
    'Please share a quote.',
  ].filter(Boolean).join(' ');
  return (
    <section id="brief" className="rs-section rs-section-alt">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Quote builder</p>
          <h2 className="rs-heading">Build your <em className="rs-accent-gold">brief</em> in 20 seconds</h2>
          <p className="rs-subheading">Tap what fits — then send it on WhatsApp or use the form below. Quote within 6 hours.</p>
        </Reveal>
        <Reveal delay={80}>
          <div className="rs-brief spotlight">
            {BRIEF_GROUPS.map((group) => (
              <fieldset key={group.key} className="rs-brief-group">
                <legend>{group.label}</legend>
                <div className="rs-pills">
                  {group.options.map((option) => {
                    const active = group.multi ? picked[group.key].includes(option) : picked[group.key] === option;
                    return (
                      <button
                        type="button"
                        key={option}
                        className={`rs-chip ${active ? 'is-active' : ''}`}
                        aria-pressed={active}
                        onClick={() => toggle(group, option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            <p className="rs-brief-summary" aria-live="polite">{summary}</p>
            <div className="rs-wcard-actions">
              <a
                className="rs-pill-cta rs-pill-cta-small"
                href={`https://wa.me/917667761697?text=${encodeURIComponent(summary)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send brief on WhatsApp <ArrowRight size={15} aria-hidden="true" />
              </a>
              <Link to="/contact" className="rs-ghost-cta rs-ghost-small">
                Use the contact form instead
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CTA band + floating quick actions ---------------- */
export function CtaBand() {
  return (
    <section className="rs-cta-band">
      <div className="rs-container">
        <Reveal>
          <h2>Your customers are already searching. <em>Be findable.</em></h2>
          <p>Business websites from ₹9,000 · Quote within 6 hours · Available 24/7</p>
          <div className="rs-hero-ctas">
            <Link to="/contact" className="rs-pill-cta magnetic">
              Get my quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className="rs-ghost-cta" href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function QuickActions() {
  return (
    <div className="rs-quick" aria-label="Quick contact">
      <a href={PHONE_TEL} aria-label={`Call RapidStack on ${PHONE_DISPLAY}`} title="Call us">
        <PhoneIcon />
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with RapidStack on WhatsApp" title="WhatsApp">
        <MessageCircle size={20} aria-hidden="true" />
      </a>
      <a href={`mailto:${EMAIL}`} aria-label={`Email RapidStack at ${EMAIL}`} title="Email">
        <MailIcon />
      </a>
    </div>
  );
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
