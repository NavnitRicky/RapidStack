import '../pages-parity.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Clock3,
  Cloud,
  Copy,
  Eye,
  Hammer,
  IndianRupee,
  Layers,
  Mail,
  MessagesSquare,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Phone,
  Play,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
} from 'lucide-react';
import Reveal from '../component/Reveal';
import { SceneCanvas, SplitTitle } from '../component/Effects';
import { BrowserFrame } from '../component/ProjectShowcase';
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
  WHY,
  WHATSAPP_URL,
} from '../component/HomeSections';
import { PROJECTS } from '../data/projects';

function PageHero({ kicker, title, sub, variant, sceneLabel }) {
  return (
    <section className={`rs-page-hero ${sceneLabel ? 'rsp-hero-aurora' : ''}`}>
      {variant && (
        <div className="rs-page-hero-scene" aria-hidden="true">
          <SceneCanvas variant={variant} />
        </div>
      )}
      <div className="rs-container rs-page-hero-inner">
        <Reveal>
          {sceneLabel && (
            <p className="rsp-hero-center">
              <span className="rsp-chip-label rsp-scene-chip">
                <i aria-hidden="true" /> {sceneLabel}
              </span>
            </p>
          )}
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
        sceneLabel="Scene · Selected work"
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
            <p className="rsp-filter-count" aria-live="polite">
              Showing <strong>{shown.length}</strong> of {PROJECTS.length} projects
              {filter !== 'All' ? ` in ${filter}` : ''}
            </p>
          </Reveal>
          <div className="rs-work-grid" key={filter}>
            {shown.map((project, i) => (
              <Reveal key={project.slug} delay={i * 90}>
                <article className="rs-wcard spotlight tilt">
                  <BrowserFrame image={project.image} alt={project.title} url={project.site} />
                  <div className="rs-wcard-body">
                    <div className="rsp-wcard-top">
                      <span className="rsp-wcard-num">
                        {String(PROJECTS.indexOf(project) + 1).padStart(2, '0')}
                        {' / '}
                        {String(PROJECTS.length).padStart(2, '0')}
                      </span>
                      <span className="rsp-live-pill"><i aria-hidden="true" /> Live</span>
                    </div>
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
function ShotFrame({ label }) {
  return (
    <div className="rsp-shot" aria-hidden="true">
      <div className="rsp-shot-bar">
        <i /><i /><i />
        <span>{label}</span>
      </div>
      <div className="rsp-shot-body">
        <span className="rsp-shot-line is-gold" style={{ width: '62%' }} />
        <span className="rsp-shot-line" style={{ width: '88%' }} />
        <span className="rsp-shot-line is-soft" style={{ width: '74%' }} />
        <span className="rsp-shot-cards"><i /><i /><i /></span>
        <span className="rsp-shot-line is-soft" style={{ width: '52%' }} />
        <span className="rsp-shot-cta" />
      </div>
    </div>
  );
}

function SvcTabs({ tabs, ariaLabel, ctaLabel = 'Get a quote in 6 hours' }) {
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
            <span className="rsp-tab-num">{String(i + 1).padStart(2, '0')}</span>
            {t.icon && <t.icon size={17} aria-hidden="true" />}
            {t.title}
          </button>
        ))}
      </div>
      <article className="rs-svx-panel rsp-svx-panel spotlight" key={tab.title}>
        <span className="rsp-svx-index" aria-hidden="true">
          {String(active + 1).padStart(2, '0')}
        </span>
        <div className="rsp-svx-main">
          <h3>{tab.title}</h3>
          <p>{tab.text}</p>
          <ul className="rs-check-list">
            {tab.points.map((point) => (
              <li key={point}><Check size={16} aria-hidden="true" /> {point}</li>
            ))}
          </ul>
          {tab.format && <p className="rsp-svx-format">{tab.format}</p>}
          {tab.price && <p className="rs-card-price">{tab.price}</p>}
          <Link to="/contact" className="rs-pill-cta rs-pill-cta-small magnetic">
            {ctaLabel} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <ShotFrame label={tab.shot || tab.title} />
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

export function ProcessSection({
  title = 'How we work',
  kicker = 'Process',
  sub = 'Discover, design, build, launch — a simple path from first call to live website.',
  steps = PROCESS,
}) {
  return (
    <section className="rs-section">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">{kicker}</p>
          <SplitTitle text={title} className="rs-heading rs-split-center" />
          <p className="rs-subheading">{sub}</p>
        </Reveal>
        <div className="rs-process-grid">
          {steps.map((item, i) => (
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

/* ---------------- /services pricing plans ---------------- */
const PLANS = [
  {
    name: 'Basic',
    badge: 'Starter',
    icon: Briefcase,
    who: 'For a new or small business that needs a clean online presence customers can find and contact.',
    price: '₹9,000',
    features: [
      'Static website (3 pages)',
      'Responsive, mobile-friendly design',
      'Database setup',
      'Basic SEO so customers can find you',
      'Basic support',
      'Delivery: 7 days',
    ],
  },
  {
    name: 'Standard',
    badge: 'Popular',
    icon: Rocket,
    featured: true,
    who: 'For a growing business that needs logins, dynamic content and an admin panel to manage it.',
    price: '₹12,999',
    features: [
      'Dynamic website',
      'Backend integration',
      'Authentication (login & accounts)',
      'Database setup',
      'Admin panel',
      'Priority support',
      'Delivery: 14 days',
    ],
  },
  {
    name: 'Premium',
    badge: 'Advanced',
    icon: Star,
    who: 'For a full product — a web app or store with payments, advanced features and cloud deployment.',
    price: '₹21,999',
    features: [
      'Full-stack web app',
      'Domain free',
      'Authentication & advanced features',
      'Online payments',
      'Cloud deployment',
      '24/7 support',
      'Delivery: 20+ days',
    ],
  },
];
const PLAN_INCLUDES = [
  'Clear quote within 6 hours',
  'Mobile-first design',
  'Direct access to the builders',
  'Support after launch',
];

function PlansSection() {
  return (
    <section className="rs-section rsp-plans" id="pricing">
      <div className="rs-container">
        <Reveal>
          <p className="rs-kicker">Pricing</p>
          <SplitTitle text="Pricing, starting from ₹9,000" className="rs-heading rs-split-center" />
          <p className="rs-subheading">
            Pick the plan closest to what you need — every plan is a starting
            point, and your final quote depends on pages, features and timeline.
          </p>
        </Reveal>
        <div className="rsp-plans-grid">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 90}>
              <article className={`rsp-plan rsp-glass spotlight ${plan.featured ? 'is-featured' : ''}`}>
                <span className="rsp-plan-badge">{plan.badge}</span>
                <div className="rsp-plan-head">
                  <span className="rsp-plan-icon"><plan.icon size={26} aria-hidden="true" /></span>
                  <h3>{plan.name}</h3>
                </div>
                <p className="rsp-plan-who">{plan.who}</p>
                <p className="rsp-plan-price">
                  <strong>{plan.price}</strong>
                  <span>starting from</span>
                </p>
                <p className="rsp-plan-advance">25% advance payment to begin</p>
                <ul className="rsp-plan-list">
                  {plan.features.map((feature) => (
                    <li key={feature}><Check size={16} aria-hidden="true" /> {feature}</li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`${plan.featured ? 'rs-pill-cta' : 'rs-ghost-cta'} rs-pill-cta-small magnetic`}
                >
                  Start with {plan.name} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <div className="rsp-plans-includes rsp-glass">
            <h3>Every plan includes</h3>
            <ul>
              {PLAN_INCLUDES.map((item) => (
                <li key={item}><Check size={16} aria-hidden="true" /> {item}</li>
              ))}
            </ul>
          </div>
          <p className="rsp-plans-note">
            Need something custom — e-commerce, AI features or a bigger product?{' '}
            <Link to="/contact">Tell us what you are building</Link> and we will
            send a clear quote within 6 hours. Reach us 24/7 on {PHONE_DISPLAY}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- /services ---------------- */
const SERVICE_SHOTS = [
  'yourbusiness.in — home',
  'app dashboard — overview',
  'store — checkout',
  'ai assistant — chat',
  'training — live session',
];
export function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Everything your business needs online"
        sub="Business websites from ₹9,000, web apps, e-commerce and AI features — design, development, deployment and support from one small team."
        variant="float"
      />
      <PlansSection />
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
            <SvcTabs
              tabs={SERVICES.map((s, i) => ({ ...s, shot: SERVICE_SHOTS[i] }))}
              ariaLabel="Services explorer"
            />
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
const TRAINING_TABS = [
  {
    title: 'React & Frontend',
    icon: MonitorSmartphone,
    text: 'Build interfaces the way real products are built — components, hooks and routing in React, with layouts that work beautifully on phones first, not as an afterthought.',
    points: [
      'Components, hooks & routing, step by step',
      'Responsive, mobile-first UI with Tailwind CSS',
      'Forms, API calls & loading states that feel polished',
      'A real project you design and ship yourself',
    ],
    format: 'Live online · Project-based · Beginner friendly',
    price: 'Custom quote — batch or 1-to-1',
    shot: 'react app — components',
  },
  {
    title: 'Backend & APIs',
    icon: Server,
    text: 'Learn what happens behind the screen: Node.js and Express APIs, databases, login systems and payments — the same stack we use for client products like PadhaiXpress.',
    points: [
      'Node.js & Express APIs from scratch',
      'Databases, authentication & protected routes',
      'Razorpay payments & deployment basics',
      'Testing APIs with Postman like a professional',
    ],
    format: 'Live online · Hands-on labs · Intermediate',
    price: 'Custom quote — depends on depth',
    shot: 'api — routes & database',
  },
  {
    title: 'Mentorship',
    icon: Users,
    text: 'Already building something? Bring your own project and get direct guidance from the RapidStack team — code reviews, doubt sessions and honest feedback on your portfolio.',
    points: [
      'Code reviews on your actual project',
      'Doubt-clearing sessions when you get stuck',
      'Portfolio & interview guidance',
      'A clear roadmap for what to learn next',
    ],
    format: '1-to-1 online · Your project · Flexible timing',
    price: 'Custom quote — per project',
    shot: 'code review — your project',
  },
];
const TRAINING_PROCESS = [
  { step: '01', title: 'Pick your track', text: 'Tell us your level and goal on WhatsApp or the contact form. We suggest the track that fits — frontend, backend or mentorship on your own project.' },
  { step: '02', title: 'Learn live', text: 'Sessions are live and online, so you can ask questions as concepts land — not pre-recorded lectures you pause and forget.' },
  { step: '03', title: 'Build projects', text: 'Every concept goes straight into a hands-on project. You write the code, we review it and show you how professionals structure it.' },
  { step: '04', title: 'Review & grow', text: 'We review your finished work, fix weak spots together and map your next steps — portfolio, interviews or your first client project.' },
];
const TRAINING_MARQUEE = [
  'React', 'JavaScript', 'Node.js', 'Express APIs', 'Tailwind CSS',
  'Databases', 'Authentication', 'Razorpay', 'Deployment', 'Code Reviews',
];
const TRAINING_STATS = [
  { icon: Layers, value: '3 tracks', label: 'Frontend, backend & mentorship — pick your path' },
  { icon: Video, value: 'Live online', label: 'Ask questions in the session, not after it' },
  { icon: Hammer, value: 'Hands-on projects', label: 'Learn by building, not by watching slides' },
  { icon: MessagesSquare, value: 'Code reviews', label: 'Direct feedback from developers who ship' },
];

export function TrainingPage() {
  return (
    <>
      <PageHero
        kicker="Training & mentorship"
        title="Learn by building real projects"
        sub="React, backend and full-stack mentorship from the RapidStack team — hands-on, project-based, with code reviews and doubt sessions."
        variant="float"
      />
      <div className="rsp-marquee" aria-hidden="true">
        <div className="rsp-marquee-track">
          {[...TRAINING_MARQUEE, ...TRAINING_MARQUEE].map((word, i) => (
            <span key={`${word}-${i}`}>{word}</span>
          ))}
        </div>
      </div>
      <section className="rs-section rs-page-body">
        <div className="rs-container">
          <Reveal>
            <p className="rs-kicker">Training tracks</p>
            <SplitTitle text="Choose your track" className="rs-heading rs-split-center" />
          </Reveal>
          <Reveal delay={80}>
            <SvcTabs tabs={TRAINING_TABS} ariaLabel="Training tracks" ctaLabel="Ask about this track" />
          </Reveal>
          <div className="rsp-stat-row">
            {TRAINING_STATS.map((stat, i) => (
              <Reveal key={stat.value} delay={i * 80}>
                <article className="rsp-stat rsp-glass spotlight">
                  <stat.icon size={24} aria-hidden="true" />
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ProcessSection
        title="How training works"
        kicker="Your path"
        sub="Pick a track, learn live, build real projects and get them reviewed — a simple path from first session to portfolio-ready work."
        steps={TRAINING_PROCESS}
      />
      <CtaBand />
    </>
  );
}

/* ---------------- /videos ---------------- */
const VIDEO_TOPICS = [
  { title: 'Why your business needs a website', status: 'In production' },
  { title: 'What a ₹9,000 website actually includes', status: 'In production' },
  { title: 'WhatsApp enquiries from your website', status: 'Planned' },
  { title: 'React basics for beginners', status: 'Planned' },
];
const VIDEO_FORMATS = [
  {
    icon: BookOpen,
    title: 'Tutorials',
    text: 'Short, plain-language explainers for business owners and students — what a website does, what it costs and what to ask before you pay anyone.',
  },
  {
    icon: Hammer,
    title: 'Build-alongs',
    text: 'Watch real pages and features get built step by step, so you can see exactly how a RapidStack website comes together.',
  },
  {
    icon: Eye,
    title: 'Site reviews',
    text: 'Honest walkthroughs of live websites — what works, what loses customers, and the small fixes that make the biggest difference.',
  },
];
export function VideosPage() {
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
              <div className="rs-player-screen rsp-player-screen">
                <span className="rs-player-badge"><Sparkles size={14} aria-hidden="true" /> In production</span>
                <span className="rsp-player-ring" aria-hidden="true">
                  <Play size={36} />
                </span>
                <p className="rs-player-title">RapidStack video series — coming soon</p>
                <p className="rsp-player-note">
                  We are filming the first episodes now. No fake player, no
                  countdown — when the first video is ready, it will appear here.
                </p>
              </div>
              <div className="rsp-player-status">
                <span>First series in production · topics below</span>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Suggest a topic on WhatsApp
                </a>
              </div>
              <ul className="rs-player-list">
                {VIDEO_TOPICS.map((video, i) => (
                  <li key={video.title} className={video.status === 'In production' ? 'is-next' : ''}>
                    <span className="rs-player-num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{video.title}</span>
                    <small>{video.status}</small>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="rsp-formats">
            <Reveal>
              <p className="rs-kicker">What&apos;s coming</p>
              <SplitTitle text="Three kinds of videos" className="rs-heading rs-split-center" />
            </Reveal>
            <div className="rsp-formats-grid">
              {VIDEO_FORMATS.map((format, i) => (
                <Reveal key={format.title} delay={i * 90}>
                  <article className="rsp-format rsp-glass spotlight">
                    <div className="rsp-format-top">
                      <span className="rs-card-icon"><format.icon size={24} aria-hidden="true" /></span>
                      <span className="rsp-format-num">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{format.title}</h3>
                    <p>{format.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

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
const CREDS = [
  { value: '4', label: 'Team specialists — frontend, backend, DevOps/testing & debugging' },
  { value: '6 hrs', label: 'Quote turnaround on every enquiry' },
  { value: '24/7', label: 'Reachable on call & WhatsApp' },
  { value: '₹9,000', label: 'Business websites starting from' },
];
const TIMELINE = [
  { role: 'Frontend Lead', title: 'Navnit Kumar', text: 'Interfaces people enjoy using: React, responsive design and the look and feel of every RapidStack build.' },
  { role: 'Backend', title: 'Rohit Kumar Singh', text: 'APIs, databases, authentication and payments that keep products fast and secure behind the scenes.' },
  { role: 'DevOps / Tester', title: 'Priyanka Kumari', text: 'Deployments, hosting and testing, so launches stay up and releases ship without surprises.' },
  { role: 'Debugger', title: 'Raushan Kumar', text: 'Hunting issues before your users see them, and keeping every release clean.' },
];
const VALUES = [
  { icon: IndianRupee, title: 'Honest pricing', text: 'Websites from ₹9,000 with a clear quote within 6 hours — no hidden charges appearing later.' },
  { icon: MessagesSquare, title: 'Direct access', text: 'You talk to the people building your project, 24/7 on call and WhatsApp. No hand-offs.' },
  { icon: ShieldCheck, title: 'Real work only', text: 'We show live projects we actually built — PadhaiXpress, Innovience and this site.' },
];
const TECH_KINDS = {
  React: 'UI library',
  'Next.js': 'Framework',
  JavaScript: 'Language',
  TypeScript: 'Language',
  'Tailwind CSS': 'CSS framework',
  'HTML & CSS': 'Markup & styles',
  'Node.js': 'Runtime',
  Express: 'Framework',
  'REST APIs': 'Integration',
  MongoDB: 'Database',
  PostgreSQL: 'Database',
  Supabase: 'Backend platform',
  Razorpay: 'Payments',
  'Git & GitHub': 'Version control',
  Docker: 'Containers',
  'CI/CD': 'Automation',
  Vercel: 'Hosting',
  Postman: 'API testing',
  'VS Code': 'Editor',
};
const TECH_ORBS = [
  { icon: Palette, tone: 'rsp-orb-violet' },
  { icon: Server, tone: 'rsp-orb-pink' },
  { icon: Cloud, tone: 'rsp-orb-gold' },
];
const WORDMARKS = [
  { name: 'React', cls: 'is-serif' },
  { name: 'Next.js', cls: '' },
  { name: 'Node.js', cls: 'is-gold' },
  { name: 'Tailwind CSS', cls: '' },
  { name: 'Supabase', cls: 'is-serif' },
  { name: 'MongoDB', cls: '' },
  { name: 'Razorpay', cls: 'is-pink' },
  { name: 'Vercel', cls: '' },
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
      <section className="rs-section rs-page-body rsp-creds-wrap">
        <div className="rs-container">
          <div className="rsp-creds">
            {CREDS.map((cred, i) => (
              <Reveal key={cred.label} delay={i * 80}>
                <article className="rsp-cred rsp-glass spotlight">
                  <strong>{cred.value}</strong>
                  <span>{cred.label}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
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
                <article className="rs-timeline-item rsp-xp spotlight">
                  <span className="rs-timeline-dot" aria-hidden="true" />
                  <span className="rsp-xp-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <span className="rsp-xp-role">{item.role}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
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
            {TECH.map((group, i) => {
              const orb = TECH_ORBS[i % TECH_ORBS.length];
              return (
                <Reveal key={group.group} delay={i * 90}>
                  <article className="rs-card spotlight">
                    <span className={`rsp-orb ${orb.tone}`} aria-hidden="true">
                      <orb.icon size={24} />
                    </span>
                    <h3>{group.group}</h3>
                    <div className="rsp-tech-tiles">
                      {group.items.map((item) => (
                        <div className="rsp-tech-tile" key={item}>
                          <span className="rsp-tech-badge" aria-hidden="true">
                            {item.replace(/[^A-Za-z]/g, '').charAt(0) || item.charAt(0)}
                          </span>
                          <span>
                            <strong>{item}</strong>
                            <small>{TECH_KINDS[item] || 'Tool'}</small>
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={80}>
            <div className="rsp-wordmarks rsp-glass" aria-label="Technologies we work with">
              {WORDMARKS.map((mark) => (
                <span key={mark.name} className={mark.cls}>{mark.name}</span>
              ))}
            </div>
          </Reveal>
          <div className="rs-why-grid rs-values-grid">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 80}>
                <article className="rs-card spotlight">
                  <div className="rs-card-icon"><value.icon size={24} aria-hidden="true" /></div>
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
          <div className="rsp-contact-layout">
            <Reveal>
              <aside className="rsp-contact-side rsp-glass spotlight">
                <p className="rs-status-pulse rsp-status-pill">
                  <span className="rs-pulse-dot" aria-hidden="true" />
                  Available now · 24/7
                </p>
                <h3>Fastest way to reach us</h3>
                <p>
                  One tap and you are talking to the team that will build your
                  project — no call centres, no hand-offs.
                </p>
                <div className="rsp-quick-chips">
                  <a className="rsp-quick-chip" href={PHONE_TEL}>
                    <Phone size={16} aria-hidden="true" /> Call now
                  </a>
                  <a className="rsp-quick-chip" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} aria-hidden="true" /> WhatsApp
                  </a>
                  <a className="rsp-quick-chip" href={`mailto:${EMAIL}`}>
                    <Mail size={16} aria-hidden="true" /> Email us
                  </a>
                </div>
                <ol className="rsp-next-steps">
                  <li><b>1</b> Tell us what you need — a website, store, app or training.</li>
                  <li><b>2</b> We reply with a clear quote within 6 hours.</li>
                  <li><b>3</b> You approve, we build — with updates you can actually follow.</li>
                </ol>
                <Link to="/schedule-call" className="rs-ghost-cta magnetic">
                  <Clock3 size={16} aria-hidden="true" /> Prefer a scheduled call? Book a time
                </Link>
              </aside>
            </Reveal>
            <div className="rsp-contact-cards">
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
          </div>
        </div>
      </section>
      <Reveal><QuoteRequest /></Reveal>
      <CtaBand />
    </>
  );
}
