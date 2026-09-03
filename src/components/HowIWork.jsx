import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';

const stepsData = [
  {
    number: '01',
    title: 'Discover',
    text: 'Understanding your goals, tech stack, and business constraints to lay a rock-solid foundation for the project.',
    className: 'md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6',
    aosType: 'fade-left',
    aosDelay: '100',
  },
  {
    number: '02',
    title: 'Architect',
    text: 'Designing scalable system architecture, clean API contracts, and pixel-perfect wireframes that guarantee a great UX.',
    className: 'md:absolute md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6',
    aosType: 'fade-right',
    aosDelay: '200',
  },
  {
    number: '03',
    title: 'Build',
    text: 'Full-stack development with Go, React, and Node.js using agile sprints, code reviews, and clean code practices.',
    className: 'md:absolute md:top-[700px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3',
    aosType: 'fade-left',
    aosDelay: '300',
  },
  {
    number: '04',
    title: 'Ship',
    text: 'Rigorous testing, CI/CD deployment, and seamless handoff to cloud infrastructure, followed by ongoing support.',
    className: 'md:absolute md:top-[1050px] md:left-[15%] lg:left-[25%] -rotate-1 md:-rotate-3',
    aosType: 'fade-right',
    aosDelay: '400',
  },
];

const PATH = 'M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200';

const TagCard = ({ number, title, text, className, aosType, aosDelay, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!ref.current || !containerRef.current) return;
    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const triggerY = (cardRect.top - containerRect.top) + 50;
    const lineTipY = latest * containerRect.height;
    if (lineTipY >= triggerY && !isActive) setIsActive(true);
    else if (lineTipY < triggerY && isActive) setIsActive(false);
  });

  return (
    <div
      ref={ref}
      data-reveal={(aosType || '').replace('fade-', '').replace('in', 'fade')}
      data-reveal-delay={aosDelay}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 relative flex flex-col items-center hover:scale-[1.02] transition-all duration-700 z-10 ${className} ${
        isActive
          ? 'bg-[#ff2a2a] border-red-400 shadow-[0_20px_50px_rgba(255,42,42,0.4)]'
          : 'bg-white border border-gray-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)]'
      }`}
    >
      {/* Hole punch */}
      <div className="w-5 h-5 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] absolute top-4 border border-gray-300 z-10 flex items-center justify-center">
        <div className="w-2 h-2 bg-gray-800 rounded-full opacity-20" />
      </div>

      <div className={`w-full h-full rounded-[1.5rem] mt-8 p-8 flex flex-col min-h-[220px] transition-colors duration-700 ${isActive ? 'bg-red-700/50' : 'bg-[#f4f4f4]'}`}>
        <span className={`text-xl font-bold mb-2 font-serif italic transition-colors duration-700 ${isActive ? 'text-red-200' : 'text-gray-400'}`}>
          {number}
        </span>
        <h3 className={`text-2xl font-black mb-3 tracking-tight transition-colors duration-700 ${isActive ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </h3>
        <p className={`text-sm leading-relaxed font-medium transition-colors duration-700 ${isActive ? 'text-red-100' : 'text-gray-500'}`}>
          {text}
        </p>
      </div>
    </div>
  );
};

const HowIWork = () => {
  const containerRef = useRef(null);
  const scopeRef = useRef(null);
  useReveal(scopeRef);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  return (
    <div ref={scopeRef} id="process" className="w-full font-sans relative z-10">

      {/* ── RED HEADER BAND ── */}
      <div className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden">

        {/* Decorative stars */}
        <div className="absolute top-8 right-10 md:right-20 text-black opacity-20 animate-pulse">
          <svg className="w-14 h-14" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
          </svg>
        </div>
        <div className="absolute bottom-24 left-4 md:left-16 text-black opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>
          <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
          </svg>
        </div>

        <div data-reveal className="max-w-6xl mx-auto">
          <div className="inline-block border border-red-300/60 rounded-full px-5 py-1.5 text-sm text-white/80 font-bold mb-8 bg-red-700/30">
            How I Work
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] mb-6 tracking-tight max-w-2xl">
            Let me show you how I drive your product to new heights
          </h2>
          <p className="text-red-100 text-base md:text-lg max-w-sm font-medium leading-relaxed">
            We follow a structured, creative, and highly technical approach to turn your ideas into robust full-stack applications.
          </p>
        </div>

        {/* Wave bottom divider */}
        <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 translate-y-px">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
          </svg>
        </div>
      </div>

      {/* ── WHITE ROADMAP SECTION ── */}
      <section
        ref={containerRef}
        className="bg-white pt-24 pb-32 px-6 md:px-12 w-full relative md:min-h-[1500px]"
        style={{
          backgroundImage: 'linear-gradient(to right,#8080800a 1px,transparent 1px),linear-gradient(to bottom,#8080800a 1px,transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      >
        <div className="max-w-6xl mx-auto relative md:h-[1350px]">

          {/* Desktop title inside roadmap */}
          <div data-reveal className="hidden md:block md:absolute top-10 left-0 md:w-[420px] z-20">
            <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
              The Process
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-4 tracking-tight">
              Four steps to bring your vision to life
            </h3>
          </div>

          {/* Desktop SVG animated dashed line */}
          <svg
            className="hidden md:block absolute top-0 left-0 w-full h-[1350px] pointer-events-none z-0"
            viewBox="0 0 1000 1350"
            preserveAspectRatio="none"
          >
            <defs>
              <mask id="hiw-path-mask">
                <motion.path d={PATH} fill="none" stroke="white" strokeWidth="20" style={{ pathLength }} />
              </mask>
            </defs>
            {/* Faint guide */}
            <path d={PATH} fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="8 10" />
            {/* Revealed line */}
            <path d={PATH} fill="none" stroke="black" strokeWidth="2" strokeDasharray="8 10" mask="url(#hiw-path-mask)" />
          </svg>

          {/* Mobile vertical dashed line */}
          <svg
            className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-full pointer-events-none z-0"
            viewBox="0 0 4 100"
            preserveAspectRatio="none"
          >
            <defs>
              <mask id="hiw-path-mask-mobile">
                <motion.path d="M 2,0 L 2,100" fill="none" stroke="white" strokeWidth="4" style={{ pathLength }} vectorEffect="non-scaling-stroke" />
              </mask>
            </defs>
            <path d="M 2,0 L 2,100" fill="none" stroke="#cbd5e1" strokeWidth="4" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
            <path d="M 2,0 L 2,100" fill="none" stroke="black" strokeWidth="4" strokeDasharray="4 6" mask="url(#hiw-path-mask-mobile)" vectorEffect="non-scaling-stroke" />
          </svg>

          {/* Cards */}
          <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">
            {stepsData.map((step) => (
              <TagCard key={step.number} {...step} pathLength={pathLength} containerRef={containerRef} />
            ))}

            <div
              data-reveal="fade"
              data-reveal-delay="600"
              className="hidden md:block absolute top-[1250px] left-[60%] text-3xl text-gray-600 rotate-6"
              style={{ fontFamily: 'cursive' }}
            >
              Ready to be delivered!
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default HowIWork;
