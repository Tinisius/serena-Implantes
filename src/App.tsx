import { useEffect, useRef, useCallback } from 'react';
import './index.css';

import HeroSection from './sections/HeroSection';
import BiointegracionSection from './sections/BiointegracionSection';
import TecnologiaSection from './sections/TecnologiaSection';
import MaterialesSection from './sections/MaterialesSection';
import DisenoSection from './sections/DisenoSection';
import GarantiaSection from './sections/GarantiaSection';
import ContactoSection from './sections/ContactoSection';

function App() {
  const snapTriggerRef = useRef<any>(null);

  // Navigation handler - scroll to specific section
  const handleNavigate = useCallback((section: string) => {
    const sectionMap: Record<string, string> = {
      'tecnologia': '.biointegracion-section',
      'materiales': '.materiales-section',
      'diseno': '.diseno-section',
      'garantia': '.garantia-section',
      'contacto': '.contacto-section',
    };

    const targetSelector = sectionMap[section];
    if (targetSelector) {
      const target = document.querySelector(targetSelector);
      if (target) {
        // @ts-ignore
        const gsap = window.gsap;
        if (gsap) {
          gsap.to(window, {
            duration: 1.2,
            scrollTo: { y: target, offsetY: 0 },
            ease: 'power3.inOut'
          });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }, []);

  useEffect(() => {
    // Wait for GSAP to load
    const checkGSAP = setInterval(() => {
      // @ts-ignore
      const gsap = window.gsap;
      // @ts-ignore
      const ScrollTrigger = window.ScrollTrigger;
      
      if (gsap && ScrollTrigger) {
        clearInterval(checkGSAP);
        
        gsap.registerPlugin(ScrollTrigger);

        // Wait for all sections to mount and create their ScrollTriggers
        setTimeout(() => {
          const pinned = ScrollTrigger.getAll()
            .filter((st: any) => st.vars.pin)
            .sort((a: any, b: any) => a.start - b.start);

          const maxScroll = ScrollTrigger.maxScroll(window);

          if (!maxScroll || pinned.length === 0) return;

          // Build pinned ranges and snap targets
          const pinnedRanges = pinned.map((st: any) => ({
            start: st.start / maxScroll,
            end: (st.end ?? st.start) / maxScroll,
            center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
          }));

          // Create global snap
          snapTriggerRef.current = ScrollTrigger.create({
            snap: {
              snapTo: (value: number) => {
                // Check if within any pinned range (allow small buffer)
                const inPinned = pinnedRanges.some(
                  (r: any) => value >= r.start - 0.02 && value <= r.end + 0.02
                );

                // If not in pinned section, allow free scroll
                if (!inPinned) return value;

                // Find nearest pinned center
                const target = pinnedRanges.reduce((closest: number, r: any) =>
                  Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
                  pinnedRanges[0]?.center ?? 0
                );

                return target;
              },
              duration: { min: 0.15, max: 0.35 },
              delay: 0,
              ease: 'power2.out'
            }
          });
        }, 800);
      }
    }, 100);

    return () => {
      clearInterval(checkGSAP);
      if (snapTriggerRef.current) {
        snapTriggerRef.current.kill();
      }
    };
  }, []);

  // Handle reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (mediaQuery.matches) {
      // @ts-ignore
      const gsap = window.gsap;
      if (gsap) {
        gsap.globalTimeline.timeScale(0);
      }
    }

    const handleChange = (e: MediaQueryListEvent) => {
      // @ts-ignore
      const gsap = window.gsap;
      if (!gsap) return;
      
      if (e.matches) {
        gsap.globalTimeline.timeScale(0);
      } else {
        gsap.globalTimeline.timeScale(1);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <>
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Main Content */}
      <main className="relative">
        <HeroSection onNavigate={handleNavigate} />
        <div className="biointegracion-section">
          <BiointegracionSection onNavigate={handleNavigate} />
        </div>
        <TecnologiaSection onNavigate={handleNavigate} />
        <div className="materiales-section">
          <MaterialesSection onNavigate={handleNavigate} />
        </div>
        <div className="diseno-section">
          <DisenoSection onNavigate={handleNavigate} />
        </div>
        <div className="garantia-section">
          <GarantiaSection onNavigate={handleNavigate} />
        </div>
        <div className="contacto-section">
          <ContactoSection onNavigate={handleNavigate} />
        </div>
      </main>
    </>
  );
}

export default App;
