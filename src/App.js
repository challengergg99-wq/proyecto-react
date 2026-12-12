import { useEffect, useRef, useState } from 'react';
import './App.css';
import './index.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import About from './about.js';
import Portfolio from './portfolio.js';
import StudiesAndCertificates from './faq.js';
import Contact from './contact.js';
import { prefersReducedMotion } from './motion';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { href: '#home', label: 'Home', number: '01' },
  { href: '#about', label: 'Sobre mí', number: '02' },
  { href: '#portfolio', label: 'Proyectos', number: '03' },
  { href: '#estudios', label: 'Estudios', number: '04' },
  { href: '#contact', label: 'Contacto', number: '05' },
];

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="absolute top-0 left-0 z-30 flex items-center justify-between w-full max-w-[1440px] mx-auto px-5 md:px-16 py-6 md:py-8">
      <a href="#home" className="flex items-center gap-2 cursor-pointer group" aria-label="Ir al inicio">
        <div className="flex flex-col gap-[2px]">
          <span className="bg-white w-2.5 h-2.5 block"></span>
          <span className="bg-white/60 w-1.5 h-1.5 block ml-1"></span>
        </div>
        <span className="font-extrabold tracking-wide text-lg uppercase">Bryan Carreño</span>
      </a>

      <nav
        className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center gap-10 lg:gap-16 text-[13px] font-semibold text-white/85"
        aria-label="Navegación principal"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex items-baseline gap-0.5 hover:text-white transition-colors duration-300"
          >
            {item.label}
            <sup className="text-[9px] text-white/60 font-bold">{item.number}</sup>
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="md:hidden relative z-50 flex h-11 w-11 items-center justify-center border border-white/20 bg-black/70 backdrop-blur-md"
        aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
        <span className="relative block h-4 w-5">
          <span
            className={`absolute left-0 top-0 h-px w-5 bg-white transition-transform ${
              isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`absolute left-0 top-[7px] h-px w-5 bg-white transition-opacity ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`absolute left-0 top-[14px] h-px w-5 bg-white transition-transform ${
              isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </span>
      </button>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="md:hidden absolute left-5 right-5 top-20 border border-white/15 bg-black/95 p-3 shadow-2xl backdrop-blur-xl"
          aria-label="Navegación móvil"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex items-center justify-between border-b border-white/10 px-4 py-4 text-sm font-semibold text-white/85 last:border-b-0 hover:bg-white/5 hover:text-white"
            >
              {item.label}
              <span className="font-mono text-[10px] text-white/60">{item.number}</span>
            </a>
          ))}
        </nav>
      )}

      <a
        href="#about"
        className="hidden md:flex fixed top-4 right-4 z-50 items-center gap-3 bg-black/50 backdrop-blur-md border border-white/10 p-3 pr-6 text-left max-w-[260px] cursor-pointer hover:bg-white/5 hover:border-white/20 transition-all duration-300"
      >
        <img
          className="w-12 h-12 object-cover grayscale contrast-125 saturate-50 rounded-full"
          src="https://avatars.githubusercontent.com/u/227673845?v=4"
          alt="Bryan Carreño"
        />
        <div className="relative">
          <div className="flex items-left gap-2">
            <span className="text-sm font-bold text-white/95">Conóceme</span>
            <span className="text-xs text-white/60">⤢</span>
          </div>
          <p className="text-sm font-medium text-white/70 mt-0.5">Bryan Carreño</p>
          <p className="text-[10px] text-white/60 uppercase font-mono mt-0.5">Ing. Informática</p>
        </div>
      </a>
    </header>
  );
}

function HomeSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(heroRef.current, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main ref={heroRef} className="relative z-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-1 w-full px-5 md:px-16">
      <div className="md:col-span-5 flex flex-col items-start space-y-5">
        <p className="text-xs md:text-sm text-orange-400 font-mono uppercase tracking-[0.22em]">
          Ingeniero en Informática
        </p>

        <h1 className="max-w-xl text-4xl md:text-5xl lg:text-6xl font-black leading-[0.96] tracking-tight">
          Ingeniería informática aplicada a software y ciberseguridad.
        </h1>

        <p className="text-sm md:text-base text-white/70 leading-relaxed max-w-lg">
          Egresado de INACAP con enfoque en desarrollo, análisis y soluciones tecnológicas
          confiables.
        </p>

        <div className="flex flex-wrap items-center gap-5 pt-2">
          <a href="#portfolio" className="group relative inline-flex items-center gap-10 pb-2 text-[13px] font-bold text-white hover:text-orange-400 transition-colors duration-300">
            <span>Ver proyectos</span>
            <span className="text-xs transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">↗</span>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/30 group-hover:bg-orange-500/50 transition-colors" />
            <div className="absolute bottom-0 left-0 w-1/4 h-[1px] bg-white group-hover:bg-orange-500 transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#about" className="text-[13px] font-semibold text-white/70 hover:text-white transition-colors">
            Conóceme
          </a>
        </div>
      </div>

      <div className="hidden md:block md:col-span-2"></div>

      <div className="md:col-span-5 flex flex-col md:items-start text-left space-y-2 self-end md:mb-12">
        <span className="text-[11px] font-semibold text-white/60 font-mono">01 / Enfoque</span>
        <p className="text-lg font-semibold text-white">Ciberseguridad</p>
        <p className="text-lg font-semibold text-white/60">Desarrollo de software</p>
      </div>
    </main>
  );
}

function App() {
  return (
    <div className="relative bg-black text-white font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden overflow-y-visible">
      {/* ---------- GRANO / TEXTURA GLOBAL ---------- */}
      <div
        className="fixed inset-0 z-[100] pointer-events-none grain-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='5' stitchTiles='stitch' seed='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='1' /></svg>\")",
          opacity: 0.16,
          mixBlendMode: 'screen',
          transform: 'translateZ(0)',
          animation: 'grainShift 12s linear infinite',
        }}
      />

      {/* ---------- HOME ---------- */}
      <section id="home" className="relative h-screen w-full overflow-hidden flex flex-col">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 motion-safe:animate-[slowzoom_20s_ease-in-out_infinite]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1714128470010-553f4e5a1e1a?auto=format&fit=crop&q=80&w=1920')",
            filter: 'grayscale(0.6) contrast(1.1) brightness(0.75)',
            mixBlendMode: 'luminosity',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(45,70,75,0.9) 0%, rgba(25,45,50,0.85) 45%, rgba(5,12,14,0.95) 100%)',
            mixBlendMode: 'color',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 55%, rgba(150,190,190,0.35), transparent 40%)',
            mixBlendMode: 'soft-light',
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/60 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30 pointer-events-none z-10" />

        {/* Elementos decorativos (+) */}
        <div aria-hidden="true" className="absolute top-[22%] left-[22%] z-20 text-white/60 text-5xl font-light pointer-events-none select-none">+</div>
        <div aria-hidden="true" className="absolute top-[43%] right-[16%] z-20 text-white/60 text-5xl font-light pointer-events-none select-none">+</div>
        <div aria-hidden="true" className="absolute bottom-[42%] left-[44%] z-20 text-white/60 text-4xl font-light pointer-events-none select-none">+</div>
        <div aria-hidden="true" className="absolute bottom-[50%] left-[64%] z-20 text-white/60 text-4xl font-light pointer-events-none select-none">+</div>

        <Nav />

        <div className="relative z-20 flex flex-col justify-between h-full w-full max-w-[1440px] mx-auto py-8 md:py-12 pt-28">
          <HomeSection />

          <footer className="w-full flex flex-col justify-end relative pt-4 px-8 md:px-16">
            <div className="flex justify-between items-center text-[11px] text-white/60 mb-2 z-10 font-mono">
              <span>© 2026 Bryan Carreño</span>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-12 bg-white/20"></span>
                <span>Ing. Informática</span>
              </div>
            </div>

            {/* <div className="w-full select-none overflow-hidden">
              <h2 className="text-[15vw] font-black tracking-tighter leading-[0.8] flex items-baseline justify-between select-none font-sans">
                <span className="bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent">BRYAN</span>
                <span className="bg-clip-text text-transparent bg-gradient-to-br from-white via-cyan-100 to-cyan-300 pr-4 select-none">C.</span>
              </h2>
            </div> */}
          </footer>
        </div>
      </section>

      {/* ---------- SOBRE MÍ ---------- */}
      <About />

      {/* ---------- PROYECTOS ---------- */}
      <Portfolio />

      {/* ---------- ESTUDIOS Y CERTIFICADOS ---------- */}
      <StudiesAndCertificates />

      {/* ---------- CONTACTO ---------- */}
      <Contact />

      <style>{`
        @keyframes slowzoom {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.1); }
        }
        @keyframes grainShift {
          0% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(6px,4px,0); }
          100% { transform: translate3d(0,0,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .grain-overlay { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

export default App;