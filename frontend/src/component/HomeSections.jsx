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
} from 'lucide-react';
import CanvasBackground from './CanvasBackground';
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
  const heroRef = useRef(null);
  const pill = useMagnetic();
  const callBtn = useMagnetic();

  // Gradient spotlight that follows the mouse across the hero.
  const onHeroMove = (event) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section id="hero" className="rs-hero" ref={heroRef} onPointerMove={onHeroMove}>
      <CanvasBackground />
      <div className="rs-hero-spotlight" aria-hidden="true" />
      <div className="rs-hero-glow rs-hero-glow-a" aria-hidden="true" />
      <div className="rs-hero-glow rs-hero-glow-b" aria-hidden="true" />
      <div className="rs-orbit" aria-hidden="true">
        <span className="rs-orbit-ring rs-orbit-ring-1"><i /></span>
        <span className="rs-orbit-ring rs-orbit-ring-2"><i /></span>
        <span className="rs-orbit-ring rs-orbit-ring-3"><i /></span>
        <span className="rs-orbit-core" />
      </div>

      <div className="rs-hero-inner">
        <p className="rs-eyebrow">
          <span className="rs-eyebrow-dot" aria-hidden="true" />
          RapidStack · Freelance web development team
        </p>
        <h1 className="rs-hero-title">
          We build <em className="rs-accent-pink">websites</em> that help your
          business <em className="rs-accent-gold">grow</em>.
        </h1>
        <p className="rs-hero-role">
          Frontend, backend, DevOps &amp; debugging — one small team that designs,
          builds and ships your website end to end.
        </p>

        <div className="rs-hero-ctas">
          <button
            type="button"
            ref={pill.ref}
            onPointerMove={pill.onMove}
            onPointerLeave={pill.onLeave}
            onClick={() => scrollToId('pricing')}
            className="rs-pill-cta"
          >
            Business websites from ₹9,000 <ArrowRight size={18} aria-hidden="true" />
          </button>
          <Link
            to="/schedule-call"
            ref={callBtn.ref}
            onPointerMove={callBtn.onMove}
            onPointerLeave={callBtn.onLeave}
            className="rs-ghost-cta"
          >
            Schedule a call
          </Link>
        </div>

        <NeedRotator />
        <ul className="rs-hero-points">
          <li>
            <Clock3 size={16} aria-hidden="true" /> Quote within 6 hours
          </li>
          <li>
            <Sparkles size={16} aria-hidden="true" /> Available 24/7
          </li>
          <li>
            <MessageCircle size={16} aria-hidden="true" />
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp {PHONE_DISPLAY}
            </a>
          </li>
        </ul>
      </div>

      <nav className="rs-tour" aria-label="Quick tour">
        {[['services','Services'],['work','Work'],['pricing','Pricing ₹9,000+'],['team-preview','Team'],['contact','Contact']].map(([id,label]) => (
          <button key={id} type="button" onClick={() => scrollToId(id)}>{label}</button>
        ))}
      </nav>
      <button
        type="button"
        className="rs-scroll-hint"
        onClick={() => scrollToId('services')}
        aria-label="Scroll to explore our services"
      >
        <span>Scroll to explore</span>
        <ArrowDown size={16} aria-hidden="true" />
      </button>
    </section>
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

const SERVICES = [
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

const WHY = [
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

const TEAM = [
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
const TRAINING = [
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
const TECH = [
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
              <button type="button" className="rs-ghost-cta rs-ghost-small" onClick={() => scrollToId('contact')}>
                Use the contact form instead
              </button>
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
            <button type="button" className="rs-pill-cta" onClick={() => scrollToId('contact')}>
              Get my quote <ArrowRight size={18} aria-hidden="true" />
            </button>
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
