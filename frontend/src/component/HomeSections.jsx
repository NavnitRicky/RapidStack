import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  CalendarCheck,
  Check,
  Clock3,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Mail,
  MessageCircle,
  MoveVertical,
  Phone,
  SearchCheck,
  Send,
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
import { submitContact } from '../services/api';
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
        <p className="rs-hero-eyebrow">
          <span className="rs-hero-eyebrow-dot" aria-hidden="true" />
          Available 24/7 · Quote within 6 hours
        </p>
        <h1 className="rs-hero-name">RapidStack</h1>
        <p className="rs-hero-role-line">
          Web Development Team — Websites, Web Apps &amp; E-commerce
        </p>
        <div className="rs-hero-actions">
          <Link to="/services" className="rs-hero-pill magnetic">
            Business websites from ₹9,000 <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/work" className="rs-hero-secondary magnetic">
            See our work <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <p className="rs-hero-caption">
          One small team for frontend, backend, DevOps/testing and debugging —
          you talk directly to the builders.
        </p>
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
  // All five services, including Developer Training / Mentorship.
  const cards = SERVICES;
  return (
    <Deck id="services" kicker="What we do" title="Services, end to end" count={cards.length}>
      {cards.map((service) => (
        <article className="rs-deck-card-big spotlight tilt" key={service.title}>
          <div className="rs-card-icon"><service.icon size={26} aria-hidden="true" /></div>
          <h3>{service.title}</h3>
          <p>{service.text}</p>
          <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <p className="rs-card-price">{service.price}</p>
          <Link
            to={service.title.startsWith('Developer Training') ? '/training' : '/services'}
            className="rs-deck-link"
          >
            Explore service <ArrowRight size={15} aria-hidden="true" />
          </Link>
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
          <div className="rs-brief rs-brief-with-preview spotlight">
            <div className="rs-brief-controls">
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
            </div>
            <aside className="rs-brief-preview" aria-label="Live preview of your brief">
              <div className="rs-brief-preview-head">
                <span className="rs-brief-preview-dot" aria-hidden="true" />
                <strong>Your brief</strong>
                <span>Live preview</span>
              </div>
              <dl className="rs-brief-preview-rows">
                <div><dt>I need</dt><dd>{picked.need || 'Not chosen yet'}</dd></div>
                <div>
                  <dt>Features</dt>
                  <dd>{picked.features.length ? picked.features.join(', ') : 'None picked yet'}</dd>
                </div>
                <div><dt>Timeline</dt><dd>{picked.timeline || 'Not chosen yet'}</dd></div>
                <div><dt>Budget</dt><dd>{picked.budget || 'Not chosen yet'}</dd></div>
              </dl>
              <p className="rs-brief-summary" aria-live="polite">{summary}</p>
              <div className="rs-wcard-actions rs-brief-actions">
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
              <p className="rs-brief-preview-note">
                <Clock3 size={14} aria-hidden="true" /> Quote within 6 hours · Available 24/7
              </p>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CTA band + floating quick actions ---------------- */
export function CtaBand() {
  return (
    <section className="rs-cta-band rs-cta-shine">
      <span className="rs-cta-shine-sweep" aria-hidden="true" />
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Start today</p>
          <h2>Your customers are already searching. <em>Be findable.</em></h2>
          <p>Business websites from ₹9,000 · Quote within 6 hours · Available 24/7</p>
          <div className="rs-hero-ctas">
            <Link to="/contact" className="rs-pill-cta magnetic">
              Get my quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/schedule-call" className="rs-ghost-cta magnetic">
              <CalendarCheck size={17} aria-hidden="true" /> Schedule a call
            </Link>
          </div>
          <div className="rs-cta-chips" aria-label="Other ways to reach RapidStack">
            <a
              className="rs-cta-chip rs-cta-chip-whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
            </a>
            <a className="rs-cta-chip" href={PHONE_TEL}>
              <Phone size={16} aria-hidden="true" /> Call {PHONE_DISPLAY}
            </a>
            <a className="rs-cta-chip" href={`mailto:${EMAIL}`}>
              <Mail size={16} aria-hidden="true" /> {EMAIL}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function QuickActions() {
  return (
    <nav className="rs-quick" aria-label="Quick contact">
      <a href={PHONE_TEL} aria-label={`Call RapidStack on ${PHONE_DISPLAY}`} title="Call us">
        <PhoneIcon />
        <span className="rs-quick-label" aria-hidden="true">Call</span>
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with RapidStack on WhatsApp" title="WhatsApp">
        <MessageCircle size={20} aria-hidden="true" />
        <span className="rs-quick-label" aria-hidden="true">WhatsApp</span>
      </a>
      <a href={`mailto:${EMAIL}`} aria-label={`Email RapidStack at ${EMAIL}`} title="Email">
        <MailIcon />
        <span className="rs-quick-label" aria-hidden="true">Email</span>
      </a>
    </nav>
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

/* ---------------- Tour: sticky phone + numbered callouts ----------------
   Real screenshot only: /images/padhaixpress.jpg (PadhaiXpress storefront).
   The screenshot is a desktop capture, so it pans inside the phone frame
   instead of pretending to be a native app screen. */
const TOUR_CALLOUTS = [
  {
    title: 'A storefront students can actually shop',
    text: 'PadhaiXpress lists products with cart and checkout, built mobile-first for student customers.',
  },
  {
    title: 'Payments wired in, not bolted on',
    text: 'Razorpay online payments are part of the build, alongside admin-managed pricing and order handling.',
  },
  {
    title: 'One team from design to deployment',
    text: 'Frontend, backend, DevOps/testing and debugging sit in the same small team — no hand-offs.',
  },
];
export function TourSection() {
  const project = PROJECTS.find((p) => p.slug === 'padhaixpress') || PROJECTS[0];
  return (
    <section id="tour" className="rs-section rs-tour">
      <div className="rs-container rs-tour-grid">
        <div className="rs-tour-copy">
          <Reveal>
            <p className="rs-kicker rs-kicker-left">Take the tour</p>
            <h2 className="rs-tour-title">
              Inside a build we <em className="rs-accent-pink">shipped</em>
            </h2>
            <p className="rs-tour-sub">
              This is PadhaiXpress, a live student platform. Scroll through what
              went into it — then imagine the same care on your business.
            </p>
          </Reveal>
          <ol className="rs-tour-callouts">
            {TOUR_CALLOUTS.map((callout, i) => (
              <Reveal key={callout.title} delay={i * 90}>
                <li className="rs-tour-callout spotlight">
                  <span className="rs-tour-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{callout.title}</h3>
                    <p>{callout.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={120}>
            <div className="rs-wcard-actions">
              <Link to={`/work/${project.slug}`} className="rs-pill-cta rs-pill-cta-small">
                Read the case study <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                className="rs-ghost-cta rs-ghost-small"
                href={project.site}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live site <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
        <div className="rs-tour-stage">
          <div className="rs-phone spotlight tilt" aria-label={`Phone preview of ${project.title}`}>
            <span className="rs-phone-notch" aria-hidden="true" />
            <div className="rs-phone-screen">
              <img
                src={project.image}
                alt={`${project.title} storefront screenshot`}
                loading="lazy"
              />
            </div>
            <p className="rs-phone-caption">
              <BadgeCheck size={15} aria-hidden="true" /> {project.title} · live project
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- RealView: scrolling screenshot in a browser frame ----------------
   Real screenshot only: /images/innovience.jpg. The tall capture pans on
   hover/focus (and is fully scrollable by touch/keyboard via the frame). */
export function RealViewSection() {
  const project = PROJECTS.find((p) => p.slug === 'innovience') || PROJECTS[0];
  const host = project.site.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return (
    <section id="realview" className="rs-section rs-section-alt rs-realview">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Real view</p>
          <h2 className="rs-heading">
            No mockups. <em className="rs-accent-violet">The real thing.</em>
          </h2>
          <p className="rs-subheading">
            A real screenshot of {project.title}, an educational platform we
            built with React, Supabase-backed data and REST APIs.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <figure className="rs-realview-frame spotlight">
            <div className="rs-browser-bar">
              <span className="rs-dot rs-dot-r" aria-hidden="true" />
              <span className="rs-dot rs-dot-y" aria-hidden="true" />
              <span className="rs-dot rs-dot-g" aria-hidden="true" />
              <span className="rs-browser-url">{host}</span>
              <span className="rs-realview-badge">
                <BadgeCheck size={14} aria-hidden="true" /> Live project
              </span>
            </div>
            <div
              className="rs-realview-viewport"
              tabIndex={0}
              role="img"
              aria-label={`Scrollable screenshot of the ${project.title} website`}
            >
              <img
                src={project.image}
                alt={`${project.title} website screenshot`}
                loading="lazy"
              />
            </div>
            <figcaption className="rs-realview-hint">
              <MoveVertical size={15} aria-hidden="true" />
              Hover, focus or scroll inside the frame to look around
              <Link to={`/work/${project.slug}`} className="rs-realview-link">
                Case study <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Shared parity page hero (team / schedule) ---------------- */
function ParityPageHero({ kicker, title, sub }) {
  return (
    <section className="rs-page-hero rs-parity-hero">
      <div className="rs-container rs-page-hero-inner">
        <Reveal>
          <p className="rs-kicker">{kicker}</p>
          <h1 className="rs-page-title">{title}</h1>
          {sub && <p className="rs-subheading">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- /team (parity rebuild) ---------------- */
const TEAM_DETAILS = {
  'Navnit Kumar': {
    focus: 'Interfaces people enjoy using',
    text: 'Leads the frontend — responsive, mobile-first React interfaces that turn visitors into enquiries.',
    points: ['React & modern frontend', 'Mobile-first UI', 'Design-to-code'],
  },
  'Rohit Kumar Singh': {
    focus: 'APIs, databases & payments',
    text: 'Builds the backend — APIs, databases, authentication and payment flows that stay reliable.',
    points: ['Node.js & Express APIs', 'Databases & auth', 'Razorpay integration'],
  },
  'Priyanka Kumari': {
    focus: 'Deployments that stay up',
    text: 'Owns DevOps and testing — releases go out clean, and problems get caught before customers see them.',
    points: ['Deployment & hosting', 'Testing & QA', 'Release checks'],
  },
  'Raushan Kumar': {
    focus: 'Issues caught early',
    text: 'Tests and debugs our builds, catching issues early so every release ships clean.',
    points: ['Debugging', 'Bug reproduction', 'Pre-release checks'],
  },
};
const TEAM_PROMISES = [
  {
    icon: MessageCircle,
    title: 'Talk to the builders',
    text: 'You deal directly with the people building your project — no hand-offs, no confusion.',
  },
  {
    icon: Clock3,
    title: 'Available 24/7',
    text: `Message or call any time on ${PHONE_DISPLAY} — and get a quote within 6 hours.`,
  },
  {
    icon: ShieldCheck,
    title: 'Every skill covered',
    text: 'Frontend, backend, DevOps/testing and debugging in one accountable team.',
  },
];
export function TeamPage() {
  return (
    <>
      <ParityPageHero
        kicker="The team"
        title="Meet the RapidStack team"
        sub="Four specialists covering frontend, backend, DevOps/testing and debugging — you talk directly to the people building your project."
      />
      <section className="rs-section rs-page-body">
        <div className="rs-container">
          <div className="rs-team-grid rs-team-page-grid">
            {TEAM.map((member, i) => {
              const detail = TEAM_DETAILS[member.name] || {};
              return (
                <Reveal key={member.name} delay={i * 80}>
                  <article className="rs-team-card rs-team-page-card spotlight tilt">
                    <img src={member.image} alt={member.name} loading="lazy" />
                    <h2>{member.name}</h2>
                    <p className="rs-team-role">{member.role}</p>
                    {detail.focus && <p className="rs-team-focus">{detail.focus}</p>}
                    {detail.text && <p className="rs-team-text">{detail.text}</p>}
                    {detail.points && (
                      <ul className="rs-team-points">
                        {detail.points.map((point) => (
                          <li key={point}><Check size={14} aria-hidden="true" /> {point}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="rs-team-promises">
            {TEAM_PROMISES.map((promise, i) => (
              <Reveal key={promise.title} delay={i * 80}>
                <article className="rs-card spotlight">
                  <div className="rs-card-icon"><promise.icon size={24} aria-hidden="true" /></div>
                  <h3>{promise.title}</h3>
                  <p>{promise.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="rs-center rs-team-cta">
              <Link to="/schedule-call" className="rs-pill-cta magnetic">
                Schedule a call with us <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/work" className="rs-ghost-cta magnetic">See our work</Link>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/* ---------------- /schedule-call (parity rebuild) ----------------
   Keeps the legacy form's API contract: submitContact({ name, email,
   company, projectType, budget, timeline, description }). The preferred
   call time is folded into description so the backend payload is unchanged. */
const CALL_OPTIONS = [
  {
    icon: Phone,
    title: 'Call us now',
    text: `We are available 24/7 on ${PHONE_DISPLAY}.`,
    action: 'Call now',
    href: PHONE_TEL,
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp first',
    text: 'Send a message with your idea — we reply with next steps and a quote within 6 hours.',
    action: 'Chat on WhatsApp',
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: Mail,
    title: 'Email the details',
    text: `Prefer writing? Email ${EMAIL} and we will take it from there.`,
    action: 'Send an email',
    href: `mailto:${EMAIL}`,
  },
];
const CALL_STEPS = [
  {
    title: 'Tell us about the project',
    text: 'Use the form below, WhatsApp, call or email — whatever is easiest for you.',
  },
  {
    title: 'We reply within 6 hours',
    text: 'You get a clear starting price (business websites from ₹9,000) and the next steps.',
  },
  {
    title: 'We get on a call',
    text: 'We walk through scope, timeline and features together, then confirm before any work starts.',
  },
];
const SCHEDULE_PROJECT_TYPES = [
  { value: 'business-website', label: 'Business Website' },
  { value: 'web-app', label: 'Web Application' },
  { value: 'ecommerce', label: 'E-commerce Platform' },
  { value: 'dashboard', label: 'Dashboard / Analytics' },
  { value: 'saas', label: 'SaaS Platform' },
  { value: 'training', label: 'Training / Mentorship' },
  { value: 'other', label: 'Other' },
];
const SCHEDULE_BUDGETS = [
  { value: '9000-15000', label: '₹9,000–₹15,000' },
  { value: '15000-25000', label: '₹15,000–₹25,000' },
  { value: '25000-50000', label: '₹25,000–₹50,000' },
  { value: '50000+', label: '₹50,000+' },
  { value: 'not-sure', label: 'Not sure yet' },
];
const SCHEDULE_TIMELINES = [
  { value: 'within-1-week', label: 'Within 1 week' },
  { value: '2-3-weeks', label: '2–3 weeks' },
  { value: '1-month-plus', label: '1 month+' },
  { value: 'flexible', label: 'Flexible' },
];
export function ScheduleCallPage() {
  const [form, setForm] = useState({
    name: '', email: '', company: '', projectType: '',
    budget: '', timeline: '', preferredTime: '', description: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, message: string }

  const update = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) next.email = 'Email is invalid';
    if (!form.projectType) next.projectType = 'Project type is required';
    if (!form.description.trim()) next.description = 'Project description is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submitting || !validate()) return;
    setSubmitting(true);
    setStatus(null);
    const description = form.preferredTime.trim()
      ? `Preferred call time (IST): ${form.preferredTime.trim()}\n\n${form.description.trim()}`
      : form.description.trim();
    try {
      await submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        projectType: form.projectType,
        budget: form.budget,
        timeline: form.timeline,
        description,
      });
      setStatus({
        ok: true,
        message: 'Request sent. We will get back to you within 6 hours to fix a call time.',
      });
      setForm({
        name: '', email: '', company: '', projectType: '',
        budget: '', timeline: '', preferredTime: '', description: '',
      });
    } catch (error) {
      setStatus({
        ok: false,
        message: error.message || 'Failed to send. Please try again, or reach us on WhatsApp.',
      });
    }
    setSubmitting(false);
  };

  const fieldError = (name) => (errors[name] ? (
    <p className="rs-form-error" id={`schedule-${name}-error`}>{errors[name]}</p>
  ) : null);
  const describedBy = (name) => (errors[name] ? `schedule-${name}-error` : undefined);

  return (
    <>
      <ParityPageHero
        kicker="Schedule a call"
        title="Let's talk about your project"
        sub="Pick whichever way suits you — call, WhatsApp, email, or the form below. We reply within 6 hours, any day, 24/7."
      />
      <section className="rs-section rs-page-body">
        <div className="rs-container">
          <div className="rs-call-options">
            {CALL_OPTIONS.map((option, i) => (
              <Reveal key={option.title} delay={i * 80}>
                <article className="rs-card rs-call-option spotlight">
                  <div className="rs-card-icon"><option.icon size={24} aria-hidden="true" /></div>
                  <h2>{option.title}</h2>
                  <p>{option.text}</p>
                  <a
                    className="rs-deck-link"
                    href={option.href}
                    {...(option.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {option.action} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="rs-kicker rs-schedule-kicker">What happens next</p>
            <h2 className="rs-heading">Three simple <em className="rs-accent-gold">steps</em></h2>
          </Reveal>
          <ol className="rs-call-steps">
            {CALL_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <li className="rs-call-step spotlight">
                  <span className="rs-tour-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal>
            <div className="rs-schedule-form-wrap spotlight">
              <div className="rs-schedule-form-head">
                <span className="rs-card-icon"><CalendarCheck size={24} aria-hidden="true" /></span>
                <div>
                  <h2>Request a call</h2>
                  <p>
                    Tell us a little about the project and a time that suits you
                    (IST). Prefer the full quote form?{' '}
                    <Link to="/contact">Use the contact page</Link>.
                  </p>
                </div>
              </div>
              {status && (
                <p
                  className={`rs-form-status ${status.ok ? 'is-ok' : 'is-error'}`}
                  role={status.ok ? 'status' : 'alert'}
                >
                  {status.ok
                    ? <BadgeCheck size={17} aria-hidden="true" />
                    : <Sparkles size={17} aria-hidden="true" />}
                  {status.message}
                </p>
              )}
              <form className="rs-schedule-form" onSubmit={onSubmit} noValidate>
                <div className="rs-form-grid">
                  <div className="rs-form-field">
                    <label htmlFor="schedule-name">Full name *</label>
                    <input
                      id="schedule-name" name="name" type="text" autoComplete="name"
                      value={form.name} onChange={update} aria-describedby={describedBy('name')}
                      aria-invalid={Boolean(errors.name)} placeholder="Your name"
                    />
                    {fieldError('name')}
                  </div>
                  <div className="rs-form-field">
                    <label htmlFor="schedule-email">Email *</label>
                    <input
                      id="schedule-email" name="email" type="email" autoComplete="email"
                      value={form.email} onChange={update} aria-describedby={describedBy('email')}
                      aria-invalid={Boolean(errors.email)} placeholder="you@example.com"
                    />
                    {fieldError('email')}
                  </div>
                  <div className="rs-form-field">
                    <label htmlFor="schedule-company">Company / business</label>
                    <input
                      id="schedule-company" name="company" type="text" autoComplete="organization"
                      value={form.company} onChange={update} placeholder="Optional"
                    />
                  </div>
                  <div className="rs-form-field">
                    <label htmlFor="schedule-preferredTime">Preferred call time (IST)</label>
                    <input
                      id="schedule-preferredTime" name="preferredTime" type="text"
                      value={form.preferredTime} onChange={update}
                      placeholder="e.g. Tomorrow after 6 pm"
                    />
                  </div>
                  <div className="rs-form-field">
                    <label htmlFor="schedule-projectType">Project type *</label>
                    <select
                      id="schedule-projectType" name="projectType" value={form.projectType}
                      onChange={update} aria-describedby={describedBy('projectType')}
                      aria-invalid={Boolean(errors.projectType)}
                    >
                      <option value="">Select project type</option>
                      {SCHEDULE_PROJECT_TYPES.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                    {fieldError('projectType')}
                  </div>
                  <div className="rs-form-field">
                    <label htmlFor="schedule-budget">Budget range</label>
                    <select id="schedule-budget" name="budget" value={form.budget} onChange={update}>
                      <option value="">Select budget range</option>
                      {SCHEDULE_BUDGETS.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rs-form-field">
                    <label htmlFor="schedule-timeline">Timeline</label>
                    <select id="schedule-timeline" name="timeline" value={form.timeline} onChange={update}>
                      <option value="">Select timeline</option>
                      {SCHEDULE_TIMELINES.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="rs-form-field">
                  <label htmlFor="schedule-description">About your project *</label>
                  <textarea
                    id="schedule-description" name="description" rows={4}
                    value={form.description} onChange={update}
                    aria-describedby={describedBy('description')}
                    aria-invalid={Boolean(errors.description)}
                    placeholder="What do you want to build, who is it for, and any must-have features?"
                  />
                  {fieldError('description')}
                </div>
                <div className="rs-wcard-actions rs-schedule-actions">
                  <button type="submit" className="rs-pill-cta" disabled={submitting}>
                    {submitting ? 'Sending…' : 'Request my call'}
                    <Send size={16} aria-hidden="true" />
                  </button>
                  <a
                    className="rs-ghost-cta"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={16} aria-hidden="true" /> WhatsApp instead
                  </a>
                </div>
                <p className="rs-schedule-note">
                  <Clock3 size={14} aria-hidden="true" />
                  Available 24/7 · Quote within 6 hours · All times IST
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
