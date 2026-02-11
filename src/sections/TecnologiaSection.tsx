import { useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface SectionProps {
  onNavigate: (section: string) => void;
}

export default function TecnologiaSection({ onNavigate }: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;
    
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1.12, y: '8vh', opacity: 0.75 },
        { scale: 1.00, y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(contentRef.current,
        { opacity: 0, x: '10vw' },
        { opacity: 1, x: 0, ease: 'none' },
        0.05
      );

      // EXIT (70-100%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1, y: 0, opacity: 1 },
        { scale: 1.06, y: '-6vh', opacity: 0.6, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(contentRef.current,
        { opacity: 1, x: 0 },
        { opacity: 0, x: '8vw', ease: 'power2.in' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-30"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.75 }}
      >
        <img
          src="/technology_hands_implant.jpg"
          alt="Tecnología"
          className="w-full h-full object-cover"
        />
        <div className="vignette-overlay" />
      </div>

      {/* Content Block - Right Centered */}
      <div
        ref={contentRef}
        className="absolute right-[10vw] top-1/2 -translate-y-1/2 w-[min(520px,44vw)] z-10 text-left"
        style={{ opacity: 0 }}
      >
        {/* Label */}
        <span className="text-label text-[#4A6C8C] mb-4 block">
          TECNOLOGÍA
        </span>

        {/* Headline */}
        <h2
          className="text-[#1A1D23] mb-6"
          style={{
            fontSize: 'clamp(32px, 3.6vw, 52px)',
            lineHeight: 1.1,
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400
          }}
        >
          Precisión milimétrica, decisiones claras.
        </h2>

        {/* Body */}
        <p
          className="text-[#1A1D23]/75 mb-8 leading-relaxed"
          style={{
            fontSize: 'clamp(14px, 1.1vw, 17px)',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400
          }}
        >
          Planificación digital 3D, cirugía guiada y superficies validadas para 
          un protocolo predecible, de la radiografía a la rehabilitación.
        </p>

        {/* CTA */}
        <button
          onClick={() => onNavigate('materiales')}
          className="text-link gap-2"
        >
          Ver protocolo
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
