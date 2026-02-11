import { useRef, useLayoutEffect } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const nav = navRef.current;

    if (!section || !bg || !headline || !subheadline || !cta || !nav) return;

    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;
    
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Background entrance
      loadTl.fromTo(bg,
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1, duration: 1.2 }
      );

      // Nav entrance
      loadTl.fromTo(nav,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.2
      );

      // Headline entrance (word by word)
      const words = headline.querySelectorAll('.word');
      loadTl.fromTo(words,
        { opacity: 0, y: 24, rotateX: 18 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.08 },
        0.4
      );

      // Subheadline entrance
      loadTl.fromTo(subheadline,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.75
      );

      // CTAs entrance
      loadTl.fromTo(cta.children,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
        0.95
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([bg, headline, subheadline, cta, nav], { opacity: 1, y: 0, scale: 1 });
          }
        }
      });

      // EXIT (70-100%)
      scrollTl.fromTo(headline,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(subheadline,
        { y: 0, opacity: 1 },
        { y: '-12vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(cta,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(bg,
        { scale: 1, y: 0 },
        { scale: 1.06, y: '-6vh', ease: 'none' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-10"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/hero_calm_portrait.jpg"
          alt="Serena Biointegrables"
          className="w-full h-full object-cover"
        />
        <div className="vignette-overlay" />
      </div>

      {/* Navigation */}
      <nav
        ref={navRef}
        className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-[6vw] py-[4vh]"
        style={{ opacity: 0 }}
      >
        <div className="text-2xl font-medium tracking-wide text-[#1A1D23]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Serena
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => onNavigate('tecnologia')} className="text-sm text-[#1A1D23]/80 hover:text-[#1A1D23] transition-colors">
            Tecnología
          </button>
          <button onClick={() => onNavigate('materiales')} className="text-sm text-[#1A1D23]/80 hover:text-[#1A1D23] transition-colors">
            Materiales
          </button>
          <button onClick={() => onNavigate('garantia')} className="text-sm text-[#1A1D23]/80 hover:text-[#1A1D23] transition-colors">
            Garantía
          </button>
          <button onClick={() => onNavigate('contacto')} className="text-sm text-[#1A1D23]/80 hover:text-[#1A1D23] transition-colors">
            Contacto
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-center text-[#1A1D23] max-w-[52vw] md:max-w-[60vw]"
          style={{
            fontSize: 'clamp(36px, 5vw, 72px)',
            lineHeight: 1.05,
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400,
            perspective: '1000px'
          }}
        >
          <span className="word inline-block">Implantes</span>{' '}
          <span className="word inline-block">que</span>{' '}
          <span className="word inline-block">viven</span>{' '}
          <span className="word inline-block">contigo.</span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="mt-6 text-center text-[#1A1D23]/70 max-w-[480px] px-4"
          style={{
            fontSize: 'clamp(14px, 1.2vw, 18px)',
            lineHeight: 1.6,
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400
          }}
        >
          Osteointegración de precisión. Diseñados para durar décadas.
        </p>

        {/* Hairline */}
        <div className="w-[min(320px,30vw)] h-px bg-[#1A1D23]/20 mt-8" />

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={() => onNavigate('contacto')}
            className="btn-primary gap-2"
          >
            Solicitar información
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('tecnologia')}
            className="text-link gap-2"
          >
            Ver tecnología
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
