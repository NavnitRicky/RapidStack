import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './component/Header';
import Footer from './component/Footer';
import QuoteRequest from './component/QuoteRequest';
import CaseStudy from './component/CaseStudy';
import Reveal from './component/Reveal';
import CrowdIntro from './component/CrowdIntro';
import {
  BriefBuilder,
  CtaBand,
  Hero,
  IntroHolo,
  Marquee,
  NeedSection,
  QuickActions,
  RealViewSection,
  ScheduleCallPage,
  ServicesDeck,
  TeamPage,
  TourSection,
  WorkDeck,
} from './component/HomeSections';
import {
  AboutPage,
  ContactPage,
  ServicesPage,
  TrainingPage,
  VideosPage,
  WorkPage,
} from './pages/Pages';
import './App.css';
// Imported last so the redesign + parity themes win over legacy component CSS.
// home-parity.css is the final layer for home/chrome/team/schedule parity.
import './redesign.css';
import './parity.css';
import './home-parity.css';

function ScrollToHash() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const aliases = { projects: 'work' };
      const target = aliases[id] || id;
      const timer = setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
    return undefined;
  }, [location]);
  return null;
}

/** Pointer spotlight + subtle tilt for cards, magnetic pull for .magnetic. */
function useCardEffects() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    let lastEvent = null;
    const apply = () => {
      raf = 0;
      const event = lastEvent;
      if (!event) return;
      const card = event.target.closest?.('.spotlight');
      document.querySelectorAll('.spotlight.is-lit').forEach((el) => {
        if (el !== card) el.classList.remove('is-lit');
      });
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.classList.add('is-lit');
        if (card.classList.contains('tilt')) {
          const rx = ((y / rect.height) - 0.5) * -5;
          const ry = ((x / rect.width) - 0.5) * 6;
          card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
          card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        }
      }
      const magnet = event.target.closest?.('.magnetic');
      document.querySelectorAll('.magnetic.is-pulled').forEach((el) => {
        if (el !== magnet) {
          el.classList.remove('is-pulled');
          el.style.transform = '';
        }
      });
      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        magnet.classList.add('is-pulled');
        magnet.style.transform = `translate(${(x * 0.16).toFixed(1)}px, ${(y * 0.26).toFixed(1)}px)`;
      }
    };
    const onMove = (event) => {
      lastEvent = event;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = (event) => {
      const card = event.target.closest?.('.spotlight');
      if (card) {
        card.classList.remove('is-lit');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      }
      const magnet = event.target.closest?.('.magnetic');
      if (magnet) {
        magnet.classList.remove('is-pulled');
        magnet.style.transform = '';
      }
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onLeave, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

function HomePage() {
  return (
    <>
      <Hero />
      <NeedSection />
      <IntroHolo />
      <Marquee />
      <ServicesDeck />
      <WorkDeck />
      <TourSection />
      <RealViewSection />
      <BriefBuilder />
      <Reveal><QuoteRequest /></Reveal>
      <CtaBand />
    </>
  );
}

/** Slim route-change loading bar (non-blocking, screen-reader announced). */
function PageLoading() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 520);
    return () => clearTimeout(timer);
  }, [location.pathname]);
  return (
    <>
      <div
        className={`rs-page-loading ${loading ? 'is-loading' : ''}`}
        aria-hidden="true"
      >
        <span />
      </div>
      <p className="rs-sr-only" role="status">
        {loading ? 'Loading page…' : ''}
      </p>
    </>
  );
}

export default function App() {
  useCardEffects();
  const location = useLocation();
  return (
    <div className="App rs-app">
      <a className="rs-skip-link" href="#main-content">Skip to main content</a>
      <PageLoading />
      {location.pathname === '/' && <CrowdIntro />}
      <Header />
      <ScrollToHash />
      <main
        key={location.pathname}
        id="main-content"
        tabIndex={-1}
        className="rs-page-transition"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/schedule-call" element={<ScheduleCallPage />} />
          <Route path="/pricing" element={<Navigate to="/services#pricing" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <QuickActions />
    </div>
  );
}
