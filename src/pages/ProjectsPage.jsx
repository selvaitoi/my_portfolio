import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import projectImg1 from '../assets/project/image-1.png';
import projectImg2 from '../assets/project/image-2.png';
import projectImg3 from '../assets/project/image-3.png';
import projectImg4 from '../assets/project/image-4.png';

const projects = [
  {
    img: projectImg1,
    title: 'Aveli — Cybersecurity Platform',
    period: 'Dec 2025 – Present',
    role: 'Full-Stack Engineer',
    desc: 'Aveli is a multi-tenant enterprise cybersecurity platform built for SaaS environments, covering Identity & Access Management (IAM) and Email Security. As a Full-Stack Engineer, I architected and implemented a Policy-Based Access Control (PBAC) system using Open Policy Agent (OPA), enabling fine-grained permission management across tenants. I built secure authentication flows using Ory Kratos and Hydra with OAuth2/OIDC, device-bound sessions, and MFA support. On the Email Security side, I developed an AI-powered threat analysis engine using a 7-stage agentic pipeline with LangGraph and FastAPI — classifying phishing, spam, and malicious content in real time. The platform follows a zero-trust architecture where every request is verified regardless of network origin.',
    tech: ['Go', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Redis', 'OPA', 'Docker'],
    highlights: [
      'Designed zero-trust architecture with device-bound sessions and per-request policy evaluation via OPA',
      'Built 7-stage AI agentic pipeline for real-time email threat classification using LangGraph',
      'Implemented OAuth2/OIDC auth flows with Ory Kratos/Hydra supporting SSO and MFA',
      'Architected multi-tenant RBAC/PBAC system for enterprise SaaS access control',
    ],
    stats: [
      { label: 'Architecture', value: 'Zero-Trust' },
      { label: 'AI Pipeline', value: '7-Stage' },
      { label: 'Auth Protocol', value: 'OAuth2/OIDC' },
    ],
    tag: 'Cybersecurity · IAM',
    color: '#f4c400',
    url: 'https://app.aveli.io',
  },
  {
    img: projectImg2,
    title: 'Teledoctor — Telemedicine Platform',
    period: 'Oct 2024 – Apr 2025',
    role: 'Backend Engineer',
    desc: 'Teledoctor is a scalable telemedicine platform enabling large-scale virtual doctor consultations. As Backend Engineer, I designed and built the core appointment scheduling system, real-time video consultation infrastructure, and secure payment gateway integrations. The system handles 200+ daily consultations with a 98% transaction success rate, built with PCI compliance considerations throughout. I developed RESTful APIs using Nest.js and TypeScript, optimized PostgreSQL queries for high-throughput reads, and implemented role-based access for doctors, patients, and admins.',
    tech: ['Next.js', 'Nest.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'WebRTC'],
    highlights: [
      'Built appointment scheduling engine supporting 200+ daily virtual consultations',
      'Integrated Stripe payment gateway with PCI compliance and 98% transaction success rate',
      'Designed RESTful APIs with RBAC for doctors, patients, and admin roles',
      'Optimized PostgreSQL schema and queries for high-throughput concurrent access',
    ],
    stats: [
      { label: 'Daily Consults', value: '200+' },
      { label: 'Tx Success', value: '98%' },
      { label: 'Compliance', value: 'PCI' },
    ],
    tag: 'Healthcare · SaaS',
    color: '#10b981',
    url: 'https://teledoctor.life',
  },
  {
    img: projectImg3,
    title: 'YSERP — Task Management & File Sync',
    period: 'May 2025 – Dec 2025',
    role: 'Full-Stack Engineer',
    desc: 'YSERP is an internal productivity platform combining project & task management with cross-platform file synchronization. As Full-Stack Engineer, I built a hierarchical project/sub-project workflow system with progress tracking, deadline management, and team collaboration features. The standout feature is the Electron-based desktop app with rclone integration, enabling seamless real-time sync between local folders and remote cloud storage — working across Windows, macOS, and Linux. The web interface is built with Next.js and a Nest.js backend with WebSocket support for live updates.',
    tech: ['Next.js', 'Nest.js', 'Electron', 'rclone', 'TypeScript', 'WebSocket', 'SQLite'],
    highlights: [
      'Built hierarchical task system with project/sub-project tracking and deadline management',
      'Developed Electron desktop app with rclone integration for real-time local-to-cloud file sync',
      'Implemented WebSocket-based live updates for real-time team collaboration',
      'Cross-platform support across Windows, macOS, and Linux',
    ],
    stats: [
      { label: 'Platform', value: 'Cross-Platform' },
      { label: 'Sync', value: 'Real-time' },
      { label: 'Type', value: 'Desktop + Web' },
    ],
    tag: 'Productivity · DevTools',
    color: '#0ea5e9',
    url: 'https://app.varai.io',
  },
  {
    img: projectImg4,
    title: 'Whaps — WhatsApp Business Automation',
    period: 'Feb 2023 – Sep 2024',
    role: 'Full-Stack Engineer',
    desc: 'Whaps is a high-volume WhatsApp business automation platform serving thousands of messages daily for SMBs and enterprises. As Full-Stack Engineer, I built the end-to-end system — from the WhatsApp Business API integration layer to the analytics dashboard. Key features include a message scheduling engine with timezone support, dynamic template management, contact list segmentation, delivery status tracking, and campaign-level analytics. The backend is powered by Node.js and Laravel, with a MySQL database optimized for bulk write operations.',
    tech: ['Node.js', 'PHP (Laravel)', 'MySQL', 'WhatsApp Business API', 'Redis', 'Vue.js'],
    highlights: [
      'Integrated WhatsApp Business API handling thousands of messages per day',
      'Built message scheduling engine with timezone support and template management',
      'Developed campaign analytics dashboard with delivery, read, and response tracking',
      'Implemented contact segmentation and bulk messaging with rate-limit compliance',
    ],
    stats: [
      { label: 'Messages/day', value: '1000s' },
      { label: 'Scheduling', value: 'Timezone-aware' },
      { label: 'Stack', value: 'Full-Stack' },
    ],
    tag: 'Automation · SaaS',
    color: '#25D366',
    url: 'https://whaps.in',
  },
];

const ProjectsPage = () => {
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
        <span className="text-[#f4c400] text-xs font-bold tracking-[0.3em] uppercase">Selva Sivam · Portfolio</span>
      </div>

      {/* Hero */}
      <div className="px-6 md:px-16 pt-16 pb-12 max-w-7xl mx-auto">
        <p className="text-[#f4c400] text-xs font-bold tracking-[0.3em] uppercase mb-4">4+ Years Experience</p>
        <h1 className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter leading-none text-white mb-6">
          My <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>Work</span>
        </h1>
        <p className="text-zinc-400 max-w-xl text-base leading-relaxed">
          Production-grade projects spanning cybersecurity, healthcare, automation, and developer tooling — built with Go, TypeScript, Next.js, Python, and more.
        </p>
      </div>

      {/* Projects List */}
      <div className="px-6 md:px-16 pb-24 max-w-7xl mx-auto flex flex-col gap-28">
        {projects.map((project, i) => (
          <div key={i}>
            {/* Image */}
            <div className="w-full rounded-[24px] overflow-hidden mb-8 relative group" style={{ aspectRatio: '16/7' }}>
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-center gap-3">
                <span
                  className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full text-white"
                  style={{ backgroundColor: project.color + '33', border: `1px solid ${project.color}66` }}
                >
                  {project.tag}
                </span>
                <span className="text-zinc-400 text-xs font-medium">{project.period}</span>
              </div>
              <span className="absolute top-6 right-6 text-zinc-600 text-sm font-black">0{i + 1}</span>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full text-black" style={{ backgroundColor: project.color }}>
                    {project.role}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mb-4">{project.title}</h2>
                <p className="text-zinc-400 leading-relaxed text-sm md:text-base mb-6">{project.desc}</p>

                {/* Key Highlights */}
                <div className="mb-6">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase mb-3" style={{ color: project.color }}>Key Contributions</p>
                  <ul className="flex flex-col gap-2">
                    {project.highlights.map((h, hi) => (
                      <li key={hi} className="flex items-start gap-2 text-sm text-zinc-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: project.color }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, ti) => (
                    <span key={ti} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats + Link */}
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                  {project.stats.map((stat, si) => (
                    <div key={si} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-2">
                      <span className="font-black text-xl md:text-2xl leading-none" style={{ color: project.color }}>{stat.value}</span>
                      <span className="text-zinc-500 text-xs leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-5 py-3 rounded-xl border transition-colors w-fit"
                    style={{ borderColor: project.color + '66', color: project.color }}
                  >
                    Visit Live Site
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
                  </a>
                )}
              </div>
            </div>

            {i < projects.length - 1 && (
              <div className="mt-28 h-px bg-white/5" />
            )}
          </div>
        ))}
      </div>

      {/* Skills Summary from Resume */}
      <div className="border-t border-white/5 bg-zinc-900/30 px-6 md:px-16 py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#f4c400] text-xs font-bold tracking-[0.3em] uppercase mb-6">Technical Skills</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { cat: 'Languages', items: 'Go · TypeScript · JavaScript · Python · PHP · SQL' },
              { cat: 'Frameworks', items: 'Next.js · React · Nest.js · Node.js · FastAPI · LangGraph' },
              { cat: 'Cloud & Security', items: 'IAM · OAuth2 · OIDC · JWT · SSO · MFA · OPA · Azure' },
              { cat: 'Tools & DevOps', items: 'Git · Docker · GitHub Actions · CI/CD · Claude · Copilot' },
              { cat: 'Databases', items: 'PostgreSQL · Redis · MySQL · MongoDB' },
              { cat: 'Specialization', items: 'Multi-tenant Architecture · PBAC · Zero-Trust · API Design' },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <p className="text-[#f4c400] text-xs font-bold tracking-widest uppercase mb-2">{s.cat}</p>
                <p className="text-zinc-300 text-sm leading-relaxed">{s.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="border-t border-white/5 px-6 md:px-16 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-zinc-500 text-sm mb-1">Interested in working together?</p>
            <h3 className="text-2xl font-black text-white">Let's build something great.</h3>
          </div>
          <a
            href="https://wa.me/917010044228"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 bg-[#f4c400] text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-white transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
