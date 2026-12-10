import { useCallback, useState } from 'react';
import SmoothScroll from './components/SmoothScroll';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BioScrub from './components/BioScrub';
import TechMarquee from './components/TechMarquee';
import HorizontalProjects from './components/HorizontalProjects';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import ToastContainer from './components/ToastContainer';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toasts, setToasts] = useState([]);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderActive(false);
  }, []);

  const pushToast = useCallback((toast) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const isScrollLocked = preloaderActive || Boolean(selectedProject);

  return (
    <SmoothScroll locked={isScrollLocked}>
      <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
        {/* Subtle global film grain */}
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-[70] opacity-70"
        />

        <CustomCursor />

        <Preloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />

        <Navbar />

        <main>
          <Hero ready={heroReady} />
          <BioScrub />
          <TechMarquee />
          <HorizontalProjects
            onSelectProject={setSelectedProject}
            onNotify={pushToast}
          />
          <ContactSection onNotify={pushToast} />
        </main>

        <Footer />

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </SmoothScroll>
  );
}
