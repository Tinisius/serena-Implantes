import { useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface SectionProps {
  onNavigate: (section: string) => void;
}

export default function BiointegracionSection({ onNavigate }: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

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
        { scale: 1.10, x: '-6vw', opacity: 0.7 },
        { scale: 1.00, x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(lineRef.current,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 0.18, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(labelRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(headlineRef.current,
        { opacity: 0, y: 40, rotateX: 20 },
        { opacity: 1, y: 0, rotateX: 0, ease: 'none' },
        0.10
      );

      scrollTl.fromTo(bodyRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, ease: 'none' },
        0.14
      );

      scrollTl.fromTo(ctaRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, ease: 'none' },
        0.18
      );

      // EXIT (70-100%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1, x: 0, opacity: 1 },
        { scale: 1.05, x: '4vw', opacity: 0.65, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(labelRef.current,
        { opacity: 1, x: 0 },
        { opacity: 0, x: -20, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(headlineRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: '-10vh', ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(bodyRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: '6vh', ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(ctaRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: 8, ease: 'power2.in' },
        0.74
      );

      scrollTl.fromTo(lineRef.current,
        { opacity: 0.18 },
        { opacity: 0, ease: 'power2.in' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-20"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.7 }}
      >
        <img
          src="/biointegration_seated_portrait.jpg"
          alt="Biointegración"
          className="w-full h-full object-cover"
        />
        <div className="vignette-overlay" />
      </div>

      {/* Vertical Line */}
      <div
        ref={lineRef}
        className="absolute left-[8vw] top-[34vh] w-px h-[32vh] bg-[#1A1D23] origin-top"
        style={{ opacity: 0 }}
      />

      {/* Content Block - Left Centered */}
      <div className="absolute left-[10vw] top-1/2 -translate-y-1/2 w-[min(520px,44vw)] z-10">
        {/* Label */}
        <span
          ref={labelRef}
          className="text-label text-[#4A6C8C] mb-4 block"
          style={{ opacity: 0 }}
        >
          BIOINTEGRACIÓN
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="text-[#1A1D23] mb-6"
          style={{
            fontSize: 'clamp(32px, 3.6vw, 52px)',
            lineHeight: 1.1,
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400,
            opacity: 0,
            perspective: '1000px'
          }}
        >
          Tu hueso lo acepta como propio.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-[#1A1D23]/75 mb-8 leading-relaxed"
          style={{
            fontSize: 'clamp(14px, 1.1vw, 17px)',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            opacity: 0
          }}
        >
          Superficies bioactivas y topografía optimizada para una osteointegración 
          estable, incluso en densidades óseas reducidas.
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={() => onNavigate('tecnologia')}
          className="text-link gap-2"
          style={{ opacity: 0 }}
        >
          Explorar la ciencia
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
