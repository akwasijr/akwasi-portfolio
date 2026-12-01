import { useEffect, useRef, useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import './styles/global.css';

import CustomCursor from './components/CustomCursor';
import FullPageOverlay from './components/FullPageOverlay';
import CircleWipe from './components/CircleWipe';
import HeroSection from './sections/Hero';
import TableOfContentsSection from './sections/TableOfContents';
import AboutSection from './sections/About';
import HowIWorkSection from './sections/HowIWork';
import CaseStudiesSection from './sections/CaseStudies';
import CTASection from './sections/CTA';
import BlogSection from './sections/Blog';
import PixelRipple from './components/PixelRipple';
import StickyName from './components/StickyName';
import ContactSection from './sections/Contact';
import CookieConsent from './components/CookieConsent';
import { trackPage } from './lib/analytics';

const pageComponents = {
  'about': () => <AboutSection />,
  'how-i-work': () => <HowIWorkSection />,
  'selected-work': () => <CaseStudiesSection />,
  'writing': () => <BlogSection />,
  'contact': (onClose) => <ContactSection onClose={onClose} />,
};

const pageTitles = {
  'about': 'About',
  'how-i-work': 'Process',
  'selected-work': 'Selected Work',
  'writing': 'Writing',
  'contact': 'Contact',
};

export default function App() {
  const containerRef = useRef(null);
  const [activePage, setActivePage] = useState(null);
  const [originY, setOriginY] = useState(50);
  const [isBlogRoute, setIsBlogRoute] = useState(false);

  // Handle #/blog hash route for standalone blog tab
  useEffect(() => {
    const checkHash = () => {
      setIsBlogRoute(window.location.hash === '#/blog');
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleOpenPage = useCallback((pageId, clickY) => {
    const pct = clickY ? (clickY / window.innerHeight) * 100 : 50;
    setOriginY(pct);
    setActivePage(pageId);
  }, []);

  const handleClosePage = useCallback(() => {
    // Dispatch a "try-close" event — if a nested view (e.g. expanded card)
    // is open, it handles the event and prevents going all the way home
    const event = new CustomEvent('overlay-back', { cancelable: true });
    const cancelled = !window.dispatchEvent(event);
    if (!cancelled) {
      setActivePage(null);
    }
  }, []);

  const handleGoHome = useCallback(() => {
    setActivePage(null);
    const scroller = document.querySelector('.scroll-container');
    if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activePage) {
        handleClosePage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, handleClosePage]);

  const renderPage = activePage ? pageComponents[activePage] : null;

  const currentPath = isBlogRoute ? '/blog' : activePage ? `/${activePage}` : '/';

  // Track virtual page views + dwell (no-op until analytics consent is granted)
  useEffect(() => {
    trackPage(currentPath);
  }, [currentPath]);

  // Standalone blog tab
  if (isBlogRoute) {
    return (
      <div className="blog-standalone">
        <BlogSection />
        <CookieConsent currentPath={currentPath} />
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      <PixelRipple />
      <StickyName pinned={!!activePage} onHome={handleGoHome} />
      <div ref={containerRef} className="scroll-container">
        <HeroSection />
        <TableOfContentsSection onOpenPage={handleOpenPage} pageOpen={!!activePage} />
        <CTASection />
      </div>

      <AnimatePresence mode="wait">
        {activePage && renderPage && (
          <FullPageOverlay
            key={activePage}
            pageId={activePage}
            pageTitle={pageTitles[activePage] || ''}
            originY={originY}
            onClose={handleClosePage}
          >
            {renderPage(handleClosePage)}
          </FullPageOverlay>
        )}
      </AnimatePresence>

      <CookieConsent currentPath={currentPath} />
    </>
  );
}
