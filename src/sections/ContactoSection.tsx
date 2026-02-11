import { useRef, useLayoutEffect, useState } from 'react';
import { Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react';

interface SectionProps {
  onNavigate: (section: string) => void;
}

export default function ContactoSection({ onNavigate }: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });
  const [submitted, setSubmitted] = useState(false);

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
      // Flowing section - animate on scroll trigger
      gsap.fromTo(leftColRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(formRef.current,
        { opacity: 0, y: 50, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(footerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
    }, 3000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen z-[70]"
      style={{ backgroundColor: '#EAF2F8' }}
    >
      <div className="px-[6vw] py-[8vh] md:py-[10vh]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column - Info */}
            <div ref={leftColRef} style={{ opacity: 0 }}>
              <h2
                className="text-[#1A1D23] mb-6"
                style={{
                  fontSize: 'clamp(32px, 3.6vw, 52px)',
                  lineHeight: 1.1,
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400
                }}
              >
                Hablemos de tu caso.
              </h2>

              <p
                className="text-[#1A1D23]/75 mb-10 leading-relaxed max-w-md"
                style={{
                  fontSize: 'clamp(14px, 1.1vw, 17px)',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400
                }}
              >
                Completa el formulario y un especialista te contactará en 24–48 horas. 
                También puedes escribirnos directamente.
              </p>

              {/* Contact Details */}
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A6C8C]/10 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-[#4A6C8C]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] uppercase tracking-wide">Email</p>
                    <a
                      href="mailto:hola@serenabiointegrables.com"
                      className="text-[#1A1D23] hover:text-[#4A6C8C] transition-colors"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px' }}
                    >
                      hola@serenabiointegrables.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A6C8C]/10 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-[#4A6C8C]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] uppercase tracking-wide">Teléfono</p>
                    <a
                      href="tel:+34910000000"
                      className="text-[#1A1D23] hover:text-[#4A6C8C] transition-colors"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px' }}
                    >
                      +34 91 000 00 00
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A6C8C]/10 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-[#4A6C8C]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] uppercase tracking-wide">Horario</p>
                    <p
                      className="text-[#1A1D23]"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px' }}
                    >
                      Lun–Jue 09:00–18:00 / Vie 09:00–14:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div
              ref={formRef}
              className="bg-white rounded-lg p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
              style={{ opacity: 0 }}
            >
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle className="w-16 h-16 text-[#4A6C8C] mb-4" />
                  <h3
                    className="text-2xl text-[#1A1D23] mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Mensaje enviado
                  </h3>
                  <p className="text-[#6B7280]" style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}>
                    Te contactaremos en 24–48 horas.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block text-xs text-[#6B7280] uppercase tracking-wide mb-2"
                    >
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-md text-[#1A1D23] placeholder-[#9CA3AF] focus:outline-none focus:border-[#4A6C8C] focus:ring-1 focus:ring-[#4A6C8C] transition-all"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
                      placeholder="Tu nombre completo"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs text-[#6B7280] uppercase tracking-wide mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-md text-[#1A1D23] placeholder-[#9CA3AF] focus:outline-none focus:border-[#4A6C8C] focus:ring-1 focus:ring-[#4A6C8C] transition-all"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="telefono"
                      className="block text-xs text-[#6B7280] uppercase tracking-wide mb-2"
                    >
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-md text-[#1A1D23] placeholder-[#9CA3AF] focus:outline-none focus:border-[#4A6C8C] focus:ring-1 focus:ring-[#4A6C8C] transition-all"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
                      placeholder="+34 600 000 000"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mensaje"
                      className="block text-xs text-[#6B7280] uppercase tracking-wide mb-2"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      rows={4}
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-md text-[#1A1D23] placeholder-[#9CA3AF] focus:outline-none focus:border-[#4A6C8C] focus:ring-1 focus:ring-[#4A6C8C] transition-all resize-none"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
                      placeholder="Cuéntanos sobre tu caso..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary gap-2 mt-2"
                  >
                    Enviar solicitud
                    <Send className="w-4 h-4" />
                  </button>

                  <p
                    className="text-center text-[#9CA3AF] text-xs mt-4"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Al enviar, aceptas la política de privacidad.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="border-t border-[#1A1D23]/10 mt-16 py-8 px-[6vw]"
        style={{ opacity: 0 }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div
            className="text-xl text-[#1A1D23]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Serena
          </div>
          <p
            className="text-[#6B7280] text-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            © 2025 Serena Biointegrables. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('tecnologia')}
              className="text-sm text-[#6B7280] hover:text-[#4A6C8C] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Tecnología
            </button>
            <button
              onClick={() => onNavigate('materiales')}
              className="text-sm text-[#6B7280] hover:text-[#4A6C8C] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Materiales
            </button>
            <button
              onClick={() => onNavigate('garantia')}
              className="text-sm text-[#6B7280] hover:text-[#4A6C8C] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Garantía
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
