import { useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface SectionProps {
  onNavigate: (section: string) => void;
}

export default function MaterialesSection({ onNavigate }: SectionProps) {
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
        { scale: 1.10, x: '6vw', opacity: 0.7 },
        { scale: 1.00, x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(contentRef.current,
        { opacity: 0, x: '-10vw' },
        { opacity: 1, x: 0, ease: 'none' },
        0.05
      );

      // EXIT (70-100%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1, x: 0, opacity: 1 },
        { scale: 1.05, x: '-4vw', opacity: 0.6, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(contentRef.current,
        { opacity: 1, x: 0 },
        { opacity: 0, x: '-6vw', ease: 'power2.in' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-40"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.7 }}
      >
        <img
          src="/materials_side_profile.jpg"
          alt="Materiales"
          className="w-full h-full object-cover"
        />
        <div className="vignette-overlay" />
      </div>

      {/* Content Block - Left Centered */}
      <div
        ref={contentRef}
        className="absolute left-[10vw] top-1/2 -translate-y-1/2 w-[min(520px,44vw)] z-10"
        style={{ opacity: 0 }}
      >
        {/* Label */}
        <span className="text-label text-[#4A6C8C] mb-4 block">
          MATERIALES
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
          Titanio y zirconio. Sin compromisos.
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
          El titanio ofrece resistencia probada a largo plazo. El zirconio aporta 
          estética superior y biocompatibilidad máxima. Elegimos el material según 
          tu anatomía, no según modas.
        </p>

        {/* CTA */}
        <button
          onClick={() => onNavigate('diseno')}
          className="text-link gap-2"
        >
          Comparar materiales
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
