import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import greenImg from '../assets/service/green.png';
import orangeImg from '../assets/service/orange.png';
import purpleImg from '../assets/service/purple.png';
import redImg from '../assets/service/red.png';
import whiteImg from '../assets/service/white.png';
import yellowImg from '../assets/service/yellow.png';

const services = [
  {
    img: greenImg,
    bgColor: '#648c11',
    title: 'IAM & Security Engineering',
    tag: 'Cybersecurity',
    desc: 'Design and implement Identity & Access Management systems — SSO, MFA, OAuth2/OIDC, and Policy-Based Access Control using OPA. OWASP-aligned security practices for production-grade applications.',
    features: ['OAuth2 / OIDC', 'SSO & MFA', 'OPA / PBAC', 'Ory Kratos/Hydra', 'Zero-Trust Architecture'],
  },
  {
    img: orangeImg,
    bgColor: '#ff4500',
    title: 'Backend API Development',
    tag: 'Backend',
    desc: 'Scalable, production-grade backend services using Go, Node.js, Nest.js, and FastAPI. Multi-tenant architectures, RESTful API design, JWT authentication, and database-optimized query patterns.',
    features: ['Go / Node.js', 'RESTful APIs', 'Multi-tenant SaaS', 'JWT / Auth', 'PostgreSQL & Redis'],
  },
  {
    img: purpleImg,
    bgColor: '#000080',
    title: 'Full Stack Web Applications',
    tag: 'Full Stack',
    desc: 'End-to-end web applications with Next.js and React frontends backed by robust server-side logic. From SaaS dashboards to enterprise platforms — built for performance and scale.',
    features: ['Next.js / React', 'TypeScript', 'Nest.js', 'CI/CD Pipelines', 'Docker & GitHub Actions'],
  },
  {
    img: redImg,
    bgColor: '#ff0000',
    title: 'AI & Agentic Pipelines',
    tag: 'AI Engineering',
    desc: 'Build intelligent AI-powered services using LangGraph, FastAPI, and Python. Multi-stage agentic pipelines for threat analysis, NLP classification, and ML model integration with HuggingFace Transformers.',
    features: ['LangGraph', 'FastAPI', 'DistilBERT / NLP', 'Ollama / LLMs', 'Python ML Services'],
  },
  {
    img: yellowImg,
    bgColor: '#c9a800',
    title: 'DevOps & Cloud Infrastructure',
    tag: 'DevOps',
    desc: 'Containerize and deploy services with Docker and GitHub Actions CI/CD pipelines. Azure cloud deployments, environment configuration, and infrastructure-as-code for reliable, repeatable deployments.',
    features: ['Docker', 'GitHub Actions', 'CI/CD Pipelines', 'Azure', 'Infrastructure Setup'],
  },
  {
    img: whiteImg,
    bgColor: '#555555',
    title: 'Technical Team Leadership',
    tag: 'Leadership',
    desc: 'Cross-functional engineering team leadership with proven results — 30% efficiency improvement, 45% bug reduction via code reviews, and junior developer mentoring through pair programming and technical training.',
    features: ['Agile Workflow', 'Code Reviews', 'Mentoring', 'Stakeholder Comms', 'Architecture Planning'],
  },
];

const ServicesPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">

      {/* Header */}
      <div className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-semibold tracking-wide"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M5 12l7 7M5 12l7-7" />
          </svg>
          Back
        </button>
        <span className="text-[#f4c400] text-xs font-bold tracking-[0.3em] uppercase">Selva Sivam · Services</span>
      </div>

      {/* Hero */}
      <div className="px-6 md:px-16 pt-16 pb-12 max-w-7xl mx-auto">
        <p className="text-[#f4c400] text-xs font-bold tracking-[0.3em] uppercase mb-4">What I Offer</p>
        <h1 className="text-[13vw] md:text-[8vw] font-black uppercase tracking-tighter leading-none text-white mb-6">
          Services
        </h1>
        <p className="text-zinc-400 max-w-xl text-base leading-relaxed">
          Full-stack engineering and technical leadership across web development, AI/ML integration, and scalable system architecture.
        </p>
      </div>

      {/* Services Grid */}
      <div className="px-6 md:px-16 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-zinc-900 border border-white/10 rounded-[28px] overflow-hidden hover:border-white/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
            >
              {/* Image */}
              <div className="w-full h-56 overflow-hidden relative">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span
                    className="text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: s.bgColor + '55', border: `1px solid ${s.bgColor}88` }}
                  >
                    {s.tag}
                  </span>
                </div>
                <span className="absolute top-4 right-4 text-white/20 text-xs font-black">0{i + 1}</span>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h2 className="text-2xl font-black tracking-tight text-white mb-3">{s.title}</h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">{s.desc}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {s.features.map((f, fi) => (
                    <span key={fi} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="https://wa.me/917010044228"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#f4c400] hover:text-white transition-colors"
                >
                  Discuss this service
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Footer */}
      <div className="border-t border-white/5 bg-zinc-900/30 px-6 md:px-16 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-zinc-500 text-sm mb-1">Ready to start a project?</p>
            <h3 className="text-2xl font-black text-white">Let's talk about your needs.</h3>
          </div>
          <a
            href="https://wa.me/917010044228"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 bg-[#f4c400] text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-white transition-colors"
          >
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;