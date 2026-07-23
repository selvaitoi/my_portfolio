import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import greenImg from '../assets/service/green.png'
import orangeImg from '../assets/service/orange.png';
import purpleImg from '../assets/service/purple.png';
import redImg from '../assets/service/red.png';
import whiteImg from '../assets/service/white.png';
import yellowImg from '../assets/service/yellow.png'

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  { img: greenImg, bgColor: '#648c11', title: 'IAM & Security Engineering', desc: 'OAuth2/OIDC, SSO, MFA, OPA policy enforcement, and zero-trust architecture for enterprise platforms.', tag: 'Cybersecurity' },
  { img: orangeImg, bgColor: '#ff4500', title: 'Backend API Development', desc: 'Scalable backend services in Go, Node.js, and Nest.js with multi-tenant SaaS architecture.', tag: 'Backend' },
  { img: purpleImg, bgColor: '#000080', title: 'Full Stack Web Applications', desc: 'End-to-end Next.js and React applications backed by robust TypeScript server-side logic.', tag: 'Full Stack' },
  { img: redImg, bgColor: '#ff0000', title: 'AI & Agentic Pipelines', desc: 'Intelligent AI services with LangGraph, FastAPI, DistilBERT NLP, and multi-stage agentic workflows.', tag: 'AI Engineering' },
  { img: yellowImg, bgColor: '#c9a800', title: 'DevOps & Cloud Infrastructure', desc: 'Docker containerization, GitHub Actions CI/CD, and Azure cloud deployments for production services.', tag: 'DevOps' },
  { img: whiteImg, bgColor: '#555555', title: 'Technical Team Leadership', desc: '30% efficiency gains, 45% bug reduction — Agile team leadership, code reviews, and mentoring.', tag: 'Leadership' },
];

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const bgRefs = useRef([]);
  const textRefs = useRef([]);

  const handleScroll = (e) => {
    if (window.innerWidth >= 769) return;
    const container = e.target;
    const center = container.scrollLeft + container.offsetWidth / 2;
    
    let activeIdx = 0;
    let minDiff = Infinity;
    
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        activeIdx = i;
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.to(card, { scale: i === activeIdx ? 1 : 0.9, duration: 0.4, ease: "power2.out", overwrite: "auto" });
      }
    });

    bgRefs.current.forEach((bg, i) => {
      if (bg) gsap.to(bg, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: "auto" });
    });
    
    textRefs.current.forEach((txt, i) => {
      if (txt) gsap.to(txt, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: "auto" });
    });
  };

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        // Set initial positions
        const updateCards = (p) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const offset = i - p;
            
            // Math for a perfect half-circle curve!
            const radius = 1800; // Size of the circle
            const angleSpread = 18; // Degrees between each card
            
            const angle = offset * angleSpread;
            const rad = angle * Math.PI / 180;
            
            // Perfect circle formula
            const x = Math.sin(rad) * radius;
            const y = radius - (Math.cos(rad) * radius); // Drops down along the curve
            const z = -Math.abs(offset) * 50; // Slight depth
            
            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15);
            const rotateZ = angle; // Tilt the cards so they perfectly follow the curve!
            
            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3);
            const zIndex = Math.round(100 - Math.abs(offset) * 10);

            gsap.set(card, {
              x: x,
              y: y,
              z: z,
              scale: scale,
              rotationZ: rotateZ,
              rotationY: 0, // Flat 2D rotation for the pure curve effect
              opacity: opacity,
              zIndex: zIndex,
            });
          });

          // Update solid background colors and text strokes based on active card
          bgRefs.current.forEach((bg, i) => {
              if (!bg) return;
              const itemOpacity = Math.max(0, 1 - Math.abs(i - p));
              gsap.set(bg, { opacity: itemOpacity });
              
              if (textRefs.current[i]) {
                  gsap.set(textRefs.current[i], { opacity: itemOpacity });
              }
          });
        };

        // Initialize positions
        updateCards(0);

        // The ScrollTrigger timeline
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=500%", // 500vh of scrolling duration
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (servicesData.length - 1);
            updateCards(p);
          }
        });
      });

      mm.add("(max-width: 768px)", () => {
        cardsRef.current.forEach((card, i) => {
           if (card) {
             gsap.set(card, { clearProps: "x,y,z,rotation,scale,opacity,position" });
             gsap.set(card, { scale: i === 0 ? 1 : 0.9 });
           }
        });
        
        bgRefs.current.forEach((bg, i) => {
           if (bg) gsap.set(bg, { clearProps: "all", opacity: i === 0 ? 1 : 0 });
        });
        
        textRefs.current.forEach((txt, i) => {
           if (txt) gsap.set(txt, { clearProps: "all", opacity: i === 0 ? 1 : 0 });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="service"
      ref={sectionRef} 
      className="relative w-full h-screen bg-white text-black overflow-hidden flex items-center justify-center md:[perspective:1000px]"
    >
      {/* Dynamic Light Background Colors */}
      {servicesData.map((s, i) => (
        <div 
          key={i}
          ref={el => bgRefs.current[i] = el}
          className="absolute inset-0 z-0 pointer-events-none opacity-0"
          style={{ backgroundColor: s.bgColor }}
        />
      ))}

      {/* Massive Background Typography (Transparent with Stroke) */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        {servicesData.map((s, i) => (
          <h1 
            key={`text-${i}`}
            ref={el => textRefs.current[i] = el}
            className="absolute text-[22vw] md:text-[18vw] font-black uppercase text-transparent leading-none tracking-tighter mix-blend-overlay"
            style={{ 
               WebkitTextStroke: `2px ${i === 5 ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.4)'}`,
               opacity: 0 // Controlled by GSAP
            }}
          >
            SERVICES
          </h1>
        ))}
      </div>

      {/* Carousel Container */}
      <div 
        className="relative w-full h-full flex md:items-center md:justify-center z-10 md:[transform-style:preserve-3d] overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center px-[10vw] md:px-0 gap-4 md:gap-0 touch-pan-x"
        onScroll={handleScroll}
      >
        {servicesData.map((s, i) => (
          <div 
            key={i}
            ref={el => cardsRef.current[i] = el}
            className="md:absolute relative shrink-0 snap-center w-[80vw] sm:w-[350px] md:w-[420px] h-[450px] md:h-[550px] rounded-[30px] p-4 bg-white backdrop-blur-2xl border border-gray-200 flex flex-col justify-between overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
          >
            {/* Inner Glossy Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />
            
            {/* Full Card Image */}
            <div className="w-full h-[62%] rounded-[20px] overflow-hidden relative z-10 shrink-0">
              <img
                src={s.img}
                alt={s.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Card Info */}
            <div className="relative z-10 flex flex-col gap-1.5 px-2 pb-2 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400">{s.tag}</span>
                <span className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </span>
              </div>
              <h3 className="font-black text-lg leading-tight tracking-tight text-zinc-900">{s.title}</h3>
              <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      


      {/* View All Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <Link
          to="/services"
          className="flex items-center gap-2 px-6 py-3 bg-zinc-950 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-full border border-white/20 hover:bg-[#f4c400] hover:text-black hover:border-[#f4c400] transition-all duration-300 shadow-lg"
        >
          View All Services
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </Link>
      </div>

    </section>
  );
};

export default Services;
