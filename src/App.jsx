import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Portfolio from './components/Portfolio'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Welcome from './components/Welcome'
import Projects from './components/Projects'
import Services from './components/Services'
import HowIWork from './components/HowIWork'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { HeroImageProvider } from './context/HeroImageContext'
import { setLenis } from './lib/lenisInstance'
// Secondary routes are split out so the landing page does not pay for them.
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  useEffect(() => {
    // Reduced motion: skip Lenis entirely and let the browser scroll natively.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: true,
      touchMultiplier: 2,
    });

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Expose the instance so the navbar can scroll through Lenis rather than
    // via native hash jumps, which Lenis would otherwise fight.
    setLenis(lenis);

    // Keep a reference to the exact callback so cleanup can remove it.
    // Passing lenis.raf here removed nothing and leaked a ticker callback per mount.
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <main className="bg-zinc-950 min-h-[100dvh] text-white font-sans selection:bg-[#facc15]/30 overflow-x-hidden">
      <Navbar />

      {/* Fixed Portfolio Background for Parallax Overlap */}
      <div className="fixed top-0 left-0 w-full h-[100dvh] z-0 pointer-events-auto">
        <Portfolio />
      </div>

      {/* Main Content that scrolls OVER the portfolio */}
      {/* mt must match the fixed backdrop's height above, or the overlap desyncs. */}
      <div className="relative w-full overflow-hidden bg-white mt-[100dvh] z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] border-t border-white/20">
        {/* Welcome animates Hero's portrait, so both read the same shared ref. */}
        <HeroImageProvider>
          <Hero />
          <Welcome />
        </HeroImageProvider>
      </div>

      <HowIWork />

      <Projects />

      <Services />


      {/* Contact overlap Parallax */}
      <Contact />

      <div className="relative z-30">
        <Footer />
      </div>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <Suspense fallback={<div className="min-h-[100dvh] bg-zinc-950" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services" element={<ServicesPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
