import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import projectImg1 from '../assets/project/image-1.png';
import projectImg2 from '../assets/project/image-2.png';
import projectImg3 from '../assets/project/image-3.png';
import projectImg4 from '../assets/project/image-4.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    img: projectImg1,
    title: 'Aveli — Cybersecurity Platform',
    desc: 'Built multi-tenant enterprise IAM & Email Security platform with zero-trust architecture as Full-Stack Engineer.',
    tech: 'Go · Next.js · OPA · FastAPI',
    stat: 'Role: Full-Stack Engineer',
    url: 'https://app.aveli.io',
    color: '#00ACD7',
    // Go + shield icon for cybersecurity
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4.18L18 8v4c0 3.5-2.33 6.79-6 7.93C8.33 18.79 6 15.5 6 12V8l6-2.82zM11 7v2H9v2h2v2h2v-2h2v-2h-2V7h-2z"/>
      </svg>
    ),
  },
  {
    img: projectImg2,
    title: 'Teledoctor Platform',
    desc: 'Developed scalable telemedicine platform with virtual consultations and PCI-compliant payments as Backend Engineer.',
    tech: 'Next.js · Nest.js · TypeScript',
    stat: 'Role: Backend Engineer',
    url: 'https://teledoctor.life',
    color: '#10b981',
    icon: (
      <img src="https://teledoctor.life/logo.png" alt="Teledoctor" className="w-full h-full object-contain" />
    ),
  },
  {
    img: projectImg3,
    title: 'YSERP — Task & File Sync',
    desc: 'Built cross-platform task management with real-time folder sync via Electron and rclone as Full-Stack Engineer.',
    tech: 'Next.js · Nest.js · Electron',
    stat: 'Role: Full-Stack Engineer',
    url: 'https://app.varai.io',
    color: '#0ea5e9',
    // Electron / desktop app icon
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
      </svg>
    ),
  },
  {
    img: projectImg4,
    title: 'Whaps — WhatsApp Automation',
    desc: 'Built high-volume WhatsApp business automation with scheduling, templating, and analytics as Full-Stack Engineer.',
    tech: 'Node.js · PHP Laravel · MySQL',
    stat: 'Role: Full-Stack Engineer',
    url: 'https://whaps.in',
    color: '#25D366',
    // WhatsApp icon
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
];

const Projects = () => {
  const containerRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileCardsRef = useRef([]);
  const mobileCarouselRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Set initial origins (Centered in the viewport)
      gsap.set([folderBackRef.current, folderFrontRef.current], { 
        xPercent: -50, 
        yPercent: -50 
      });
      // The front flap rotates from its bottom hinge
      gsap.set(folderFrontRef.current, { transformOrigin: "bottom center" });
      
      const getGridPos = (index) => {
        // 2x2 grid around the center folder
        // 0=top-left, 1=top-right, 2=bottom-left, 3=bottom-right
        const positions = [
          { row: 0, col: 0 },
          { row: 0, col: 2 },
          { row: 2, col: 0 },
          { row: 2, col: 2 },
        ];
        return positions[index] || { row: 0, col: 0 };
      };

      // Hide all cards perfectly inside the folder initially
      cardsRef.current.forEach((card) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-6, 6),
          scale: 0.85,
          x: 0,
          y: 0,
        });
      });

      let mm = gsap.matchMedia();

      mm.add({
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)"
      }, (context) => {
        let { isDesktop, isMobile } = context.conditions;

        if (isDesktop) {
          let floatTween;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 50%", 
              end: "bottom 50%",
              toggleActions: "play reverse play reverse",
              onEnter: () => { if (floatTween) floatTween.kill(); },
              onEnterBack: () => { if (floatTween) floatTween.kill(); },
              onLeave: () => { if (floatTween) floatTween.kill(); },
              onLeaveBack: () => { if (floatTween) floatTween.kill(); }
            },
            onComplete: () => {
              floatTween = gsap.to(cardsRef.current, {
                y: "+=12",
                rotation: "+=1",
                duration: 3.5,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
                stagger: { amount: 1.5, from: "random" }
              });
            }
          });

          // 1. Folder flap lifts and folds down (opening the physical folder)
          tl.to(folderFrontRef.current, {
            rotationX: -130, // Folds flat towards the screen
            duration: 1.2,
            ease: "power3.inOut"
          });

          // 2. Cards rise up collectively to show they are leaving the folder
          tl.to(cardsRef.current, {
            y: -120,
            scale: 0.9,
            zIndex: 70, // Bring cards in front of the folder flap
            duration: 0.6,
            stagger: 0.04,
            ease: "back.out(1.2)"
          }, "-=0.6");

          // 3. Cards magically spread out into their final grid layout
          tl.to(cardsRef.current, {
            x: (i) => {
              const w = Math.max(...cardsRef.current.map(c => c?.offsetWidth || 0)) || 320;
              const gap = 40;
              const { col } = getGridPos(i);
              return (col - 1) * (w + gap);
            },
            y: (i) => {
              const h = Math.max(...cardsRef.current.map(c => c?.offsetHeight || 0)) || 180;
              const gap = 40;
              const { row } = getGridPos(i);
              return (row - 1) * (h + gap);
            },
            rotation: () => gsap.utils.random(-4, 4),
            scale: 1,
            duration: 1.4,
            stagger: { amount: 0.4, from: "center" },
            ease: "expo.out"
          }, "-=0.2");
        }

        if (isMobile) {
          const cardW = window.innerWidth * 0.75;
          const gap = 24;
          
          // Initial Setup: Pull all cards horizontally into the center folder
          mobileCardsRef.current.forEach((card, i) => {
            gsap.set(card, {
              x: -(i * (cardW + gap)), 
              y: 0,
              scale: 0.4,
              opacity: 0,
              rotation: gsap.utils.random(-15, 15)
            });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
            }
          });

          // 1. Open Folder
          tl.to(folderFrontRef.current, {
            rotationX: -130,
            duration: 0.8,
            ease: "power3.inOut"
          });

          // 2. Rise from folder
          tl.to(mobileCardsRef.current, {
            y: -100,
            opacity: 1,
            scale: 0.85,
            duration: 0.6,
            stagger: 0.05,
            ease: "back.out(1.2)"
          }, "-=0.4");

          // 3. Arrange into native horizontal carousel
          tl.to(mobileCardsRef.current, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: (i) => i === 0 ? 1 : 0.92,
            opacity: (i) => i === 0 ? 1 : 0.5,
            duration: 0.8,
            stagger: 0.08,
            ease: "expo.out",
            onComplete: () => {
              if (mobileCarouselRef.current) {
                mobileCarouselRef.current.style.overflowX = 'auto';
                mobileCarouselRef.current.style.pointerEvents = 'auto';
              }
            }
          }, "-=0.2");

          // Native scroll snapping effect for scale & opacity
          if (mobileCarouselRef.current) {
            const carousel = mobileCarouselRef.current;
            carousel.addEventListener('scroll', () => {
              const scrollLeft = carousel.scrollLeft;
              mobileCardsRef.current.forEach((card, i) => {
                if (!card) return;
                const cardCenter = i * (cardW + gap); 
                const dist = Math.abs(scrollLeft - cardCenter);
                
                const maxDist = cardW + gap;
                const progress = Math.max(0, 1 - dist / maxDist);
                
                gsap.set(card, {
                  scale: 0.92 + (0.08 * progress),
                  opacity: 0.5 + (0.5 * progress)
                });
              });
            }, { passive: true });
          }
        }

      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="portfolio" ref={containerRef} className="bg-[#f7f6f2] min-h-[100svh] md:min-h-[150vh] relative font-sans overflow-x-clip text-zinc-900 w-full flex items-center justify-center py-20 md:py-40">
      
      {/* Background Typography */}
      <div className="absolute top-0 left-0 w-full flex items-start justify-center pointer-events-none z-0 pt-1 md:pt-0">
        <h1 className="text-[15vw] sm:text-[18vw] md:text-[22vw] font-black text-zinc-950 tracking-tighter leading-none whitespace-nowrap uppercase">
          My Work
        </h1>
      </div>

      {/* Ambient Glow behind folder */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-[#f4c400]/15 rounded-full blur-[120px] pointer-events-none z-0 " />

      {/* Main Perspective Container */}
      <div className=" mt-12 relative w-full max-w-7xl h-full flex items-center justify-center perspective-[2000px] z-10">
        
        {/* Origin Container (Centered Stacking Context) */}
        <div className="relative w-0 h-0 transform-style-3d">
          
          {/* Folder Back */}
          <div 
            ref={folderBackRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#f4c400] rounded-[24px] shadow-[0_20px_50px_rgba(217,163,0,0.3)] flex items-center justify-center"
            style={{ zIndex: 5 }}
          >
            {/* Top Tab */}
            <div className="absolute -top-6 left-6 w-32 h-8 bg-[#d9a300] rounded-t-xl" />
            
            {/* Paper Texture & Depth */}
            <div className="absolute inset-0 rounded-[24px] shadow-[inset_0_20px_40px_rgba(0,0,0,0.08)] opacity-60 pointer-events-none" />
            <div className="absolute inset-0 rounded-[24px] opacity-[0.08] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/rice-paper-2.png")' }} />
            
            <div className="relative z-10 text-[#d9a300] font-black text-2xl tracking-widest uppercase opacity-40">
              Archive
            </div>
          </div>

          {/* Desktop Project Cards */}
          {projects.map((project, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="hidden md:block absolute w-[75vw] md:w-[28vw] max-w-[340px] aspect-video will-change-transform"
              style={{ zIndex: 10 + i }}
            >
              <div className="w-full h-full rounded-[28px] overflow-hidden border border-white/60 bg-zinc-900 shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-500 group hover:scale-[1.03] hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)] hover:-translate-y-2 cursor-pointer relative z-10 will-change-transform">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />

                {/* Always-visible gradient + title */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-4">
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: project.color + '44', border: `1.5px solid ${project.color}99` }}>
                    <div className="w-4 h-4" style={{ color: project.color }}>{project.icon}</div>
                  </div>
                  <span className="text-[#f4c400] text-[9px] font-bold tracking-[0.2em] uppercase mb-1 opacity-80">{project.tech}</span>
                  <h3 className="text-white font-black text-sm leading-tight mb-1">{project.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-[9px]">{project.stat}</span>
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="flex items-center gap-1 text-[9px] font-bold text-[#f4c400] hover:text-white transition-colors">
                        Visit ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* Glow ring on hover */}
                <div className="absolute inset-0 border-[3px] border-transparent group-hover:border-white/50 rounded-[28px] transition-colors duration-500 pointer-events-none" />
              </div>
            </div>
          ))}

          {/* Folder Front Flap */}
          <div 
            ref={folderFrontRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
            style={{ zIndex: 60 }}
          >
            <div className="absolute bottom-0 w-full h-[85%] bg-[#f4c400] rounded-b-[24px] rounded-t-md shadow-[0_-5px_20px_rgba(0,0,0,0.15)] flex flex-col justify-end p-6 border-t border-white/30">
              <div className="absolute inset-0 rounded-b-[24px] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.05)] pointer-events-none" />
              <div className="absolute inset-0 rounded-b-[24px] opacity-[0.08] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/rice-paper-2.png")' }} />
              <div className="w-20 h-1.5 bg-black/10 rounded-full mx-auto mb-2" />
            </div>
          </div>

        </div>
      </div>

      {/* View All Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[110]">
        <Link
          to="/projects"
          className="flex items-center gap-2 px-6 py-3 bg-zinc-950 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-full border border-white/20 hover:bg-[#f4c400] hover:text-black hover:border-[#f4c400] transition-all duration-300 shadow-lg"
        >
          View All Projects
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </Link>
      </div>

      {/* Mobile Swipeable Carousel */}
      <div 
        ref={mobileCarouselRef}
        className="md:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-auto py-12 flex items-center gap-6 px-[12.5vw] pointer-events-none z-[100] snap-x snap-mandatory overflow-x-hidden hide-scrollbar"
      >
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
        {projects.map((project, i) => (
          <div
            key={`mob-${i}`}
            ref={el => mobileCardsRef.current[i] = el}
            className="shrink-0 w-[75vw] aspect-video snap-center will-change-transform relative z-10"
          >
            <div className="w-full h-full rounded-[24px] overflow-hidden border border-white/60 bg-white shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-500 relative group">
              <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                <div className="absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: project.color + '33', border: `1.5px solid ${project.color}88` }}>
                  <div className="w-4 h-4" style={{ color: project.color }}>{project.icon}</div>
                </div>
                <span className="text-[#f4c400] text-[9px] font-bold tracking-widest uppercase mb-0.5">{project.tech}</span>
                <h3 className="text-white font-black text-sm leading-tight">{project.title}</h3>
                <span className="text-white/60 text-[9px] mt-1">{project.stat}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;
