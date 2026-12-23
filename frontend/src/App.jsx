import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './component/Header';
import Footer from './component/Footer';
import ProjectShowcase from './component/ProjectShowcase';
import WorkProcess from './component/WorkProcess';
import PricingSection from './component/PricingSection';
import QuoteRequest from './component/QuoteRequest';
import TeamMembers from './component/TeamMembers';
import ScheduleCall from './component/SchduleCall';
import CaseStudy from './component/CaseStudy';
import Reveal from './component/Reveal';
import {
  About,
  BriefBuilder,
  CtaBand,
  Hero,
  IntroOverlay,
  Marquee,
  QuickActions,
  Services,
  TeamPreview,
  TechStack,
  Training,
  WhyWebsite,
} from './component/HomeSections';
import './App.css';
// Imported last so the redesign theme wins over legacy component CSS.
import './redesign.css';

function ScrollToHash() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const aliases = { projects: 'work' };
      const target = aliases[id] || id;
      const timer = setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
    return undefined;
  }, [location]);
  return null;
}

/** Pointer spotlight + subtle tilt for cards (fine pointers only). */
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
      if (!card) return;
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
      <Marquee />
      <Services />
      <ProjectShowcase />
      <WhyWebsite />
      <Training />
      <Reveal><WorkProcess /></Reveal>
      <Reveal><PricingSection /></Reveal>
      <About />
      <TeamPreview />
      <TechStack />
      <BriefBuilder />
      <Reveal><QuoteRequest /></Reveal>
      <CtaBand />
    </>
  );
}

export default function App() {
  useCardEffects();
  return (
    <div className="App rs-app">
      <IntroOverlay />
      <Header />
      <ScrollToHash />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/team" element={<TeamMembers />} />
          <Route path="/schedule-call" element={<ScheduleCall />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          {/* Page equivalents of the home sections */}
          <Route path="/work" element={<Navigate to="/#work" replace />} />
          <Route path="/services" element={<Navigate to="/#services" replace />} />
          <Route path="/training" element={<Navigate to="/#training" replace />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="/pricing" element={<Navigate to="/#pricing" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <QuickActions />
    </div>
  );
}
