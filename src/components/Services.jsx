import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  {
    id: '01',
    title: 'IAM & SECURITY ENGINEERING',
    description: 'I design and implement enterprise-grade identity and access management systems with zero-trust architecture, ensuring secure, compliant, and scalable authentication and authorization across multi-tenant platforms.',
    capabilities: [
      'OAuth2/OIDC protocol implementation',
      'SSO (Single Sign-On) integration',
      'MFA (Multi-Factor Authentication)',
      'OPA policy enforcement',
      'Zero-trust architecture design'
    ],
    buttonText: 'VIEW PROJECTS'
  },
  {
    id: '02',
    title: 'BACKEND API DEVELOPMENT',
    description: 'I build scalable, high-performance backend services and APIs architected for multi-tenant SaaS with clean separation of concerns and production-grade reliability.',
    capabilities: [
      '— Languages:  Python · PHP',
      '— Frameworks: Node.js · Nest.js · FastAPI · Express.js · Laravel · CodeIgniter',
      '— Databases: PostgreSQL · MongoDB · MySQL · Redis',
      '— APIs: REST · GraphQL'
    ]
  },
  {
    id: '03',
    title: 'FULL STACK WEB APPLICATIONS',
    description: 'I deliver end-to-end web applications with modern frontends backed by robust server-side logic, from architecture and design to deployment and ongoing support.',
    capabilities: [
      'Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'GSAP', 'Framer Motion'
    ]
  },
  {
    id: '04',
    title: 'AI & AGENTIC PIPELINES',
    description: 'I build intelligent AI services and agentic workflows enabling automated decision-making and multi-stage agentic processing for real-world applications.',
    capabilities: [
      'LangGraph', 'OpenAI integration', 'Prompt Engineering', 'Agentic Workflows', 'n8n', 'FastAPI'
    ]
  },
  {
    id: '05',
    title: 'DEVOPS & CLOUD INFRASTRUCTURE',
    description: 'I streamline development and deployment pipelines with Docker containerization, GitHub Actions CI/CD, and Azure cloud deployments, ensuring reliable, repeatable, and scalable infrastructure.',
    capabilities: [
      'Docker containerization',
      'GitHub Actions CI/CD',
      'Azure cloud deployments',
      'Infrastructure as Code',
      'Automated testing pipelines'
    ]
  },
  {
    id: '06',
    title: 'TECHNICAL TEAM LEADERSHIP',
    description: 'I lead agile engineering teams with a focus on code quality, mentoring, and delivery excellence — driving measurable outcomes including 30% efficiency gains and 45% bug reduction.',
    capabilities: [
      'Agile', 'Code Reviews', 'Mentoring', 'Sprint Planning', 'Architecture Decisions'
    ]
  }
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeScrollIndex, setActiveScrollIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const itemRefs = useRef([]);
  
  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const timerRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Check initially
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: -100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  useEffect(() => {
    function processStep() {
      if (timerRef.current) return;

      if (currentIndexRef.current !== targetIndexRef.current) {
        if (currentIndexRef.current < targetIndexRef.current) {
          currentIndexRef.current++;
        } else {
          currentIndexRef.current--;
        }
        
        setActiveScrollIndex(currentIndexRef.current);

        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          processStep();
        }, 600); // Wait 600ms before highlighting the next one
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            targetIndexRef.current = Number(entry.target.dataset.index);
            processStep();
          }
        });
      },
      {
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0
      }
    );

    const elements = itemRefs.current;
    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      elements.forEach((el) => {
        if (el) observer.unobserve(el);
      });
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <section id="service" className="md:min-h-screen bg-[#050505] text-white pt-12 pb-12 md:pb-24 px-6 md:px-16 flex flex-col relative overflow-hidden">
      
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row items-end md:items-start justify-end w-full mt-0 z-0 pb-12">
        {/* Giant Title */}
        <div className="flex flex-col md:flex-row items-start justify-end gap-2 md:gap-4 lg:gap-8 pr-2 md:pr-0 text-right">
          <h2 ref={titleRef} className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[1.1] md:leading-[0.9] text-right">
            WHAT WE<br/>CAN DO
          </h2>
        </div>
      </div>

      {/* Accordion List */}
      <div className="z-10 relative mt-0 -mx-6 md:-mx-16 border-t border-white/20">
        {servicesData.map((service, index) => {
          const isHighlighted = isMobile ? activeIndex === index : activeScrollIndex === index;
          
          return (
          <div 
            key={service.id} 
            ref={(el) => itemRefs.current[index] = el}
            data-index={index}
            className={`border-b border-white/20 py-3 md:py-5 px-6 md:px-16 cursor-pointer transition-all duration-700 ease-in-out ${
              isHighlighted ? 'bg-[#ccff00]' : ''
            }`}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start">
              
              {/* Left Side: Number, Title & Capabilities */}
              <div className="flex items-start justify-between w-full lg:w-1/2 gap-2">
                <div className="flex items-start gap-3 md:gap-16 w-full min-w-0">
                  <div className="h-7 flex items-center md:h-auto md:block flex-shrink-0">
                    <span className={`text-lg md:text-3xl font-medium transition-colors duration-700 ease-in-out leading-none ${
                      isHighlighted ? 'text-black' : 'text-white'
                    }`}>
                      {service.id}
                    </span>
                  </div>
                  <div className="flex flex-col w-full min-w-0">
                    <div className="h-7 flex items-center md:h-auto md:block">
                      <h3 className={`text-[11px] sm:text-sm md:text-xl lg:text-2xl font-black uppercase tracking-wide leading-none transition-colors duration-700 ease-in-out whitespace-nowrap overflow-hidden text-ellipsis ${
                        isHighlighted ? 'text-black' : 'text-white'
                      }`}>
                        {service.title}
                      </h3>
                    </div>
                    
                    {/* Expanded Capabilities */}
                    <div 
                      className={`overflow-hidden transition-all duration-500 ease-in-out w-full ${
                        activeIndex === index ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="pt-6 lg:pt-8 flex flex-col gap-3">
                        <ul className={`transition-colors duration-700 ease-in-out text-sm md:text-base font-light space-y-2 flex flex-col ${
                          isHighlighted ? 'text-black/80' : 'text-gray-300'
                        }`}>
                          {service.capabilities.map((cap, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className={`transition-colors duration-700 ease-in-out mt-1.5 opacity-70 text-[10px] ${
                                isHighlighted ? 'text-black' : 'text-[#ccff00]'
                              }`}>■</span>
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Arrow Icon */}
                <div className="h-7 flex items-center flex-shrink-0 lg:hidden">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`w-6 h-6 transition-all duration-700 ${
                      isHighlighted ? 'text-black' : 'text-[#ccff00]'
                    } ${activeIndex === index ? '-rotate-45' : 'rotate-45'}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Right Side: Description, Button & Desktop Arrow */}
              <div className="flex flex-row gap-6 w-full lg:w-1/2 justify-between lg:justify-end relative items-start">
                
                {/* Expanded Description */}
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out flex flex-col items-start w-full ${
                    activeIndex === index ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                   <div className="pt-4 md:pt-6 lg:pt-[72px] flex flex-col gap-6 w-full pr-0 lg:pr-12">
                     <p className={`transition-colors duration-700 ease-in-out text-base md:text-lg leading-relaxed max-w-lg font-light ${
                       isHighlighted ? 'text-black/80' : 'text-gray-300'
                     }`}>
                       {service.description}
                     </p>
                     {service.buttonText && (
                       <button className={`font-bold uppercase tracking-wider text-xs md:text-sm px-6 py-3 border transition-colors duration-700 ease-in-out flex items-center gap-2 mt-4 ${
                         isHighlighted ? 'bg-black text-[#ccff00] border-black' : 'bg-[#ccff00] text-black border-[#ccff00]'
                       }`}>
                         <span className="w-2 h-2 border-t border-l border-current"></span>
                         {service.buttonText}
                         <span className="w-2 h-2 border-b border-r border-current"></span>
                       </button>
                     )}
                   </div>
                </div>

                {/* Desktop Arrow Icon */}
                <div className="hidden lg:flex flex-shrink-0 pt-1 lg:pt-1">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`w-10 h-10 transition-all duration-700 ${
                      isHighlighted ? 'text-black' : 'text-[#ccff00]'
                    } ${activeIndex === index ? '-rotate-45' : 'rotate-45'}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>

              </div>

            </div>
          </div>
          );
        })}
      </div>
      
    </section>
  );
};

export default Services;
