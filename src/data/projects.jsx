import projectImg1 from '../assets/project/image-1.webp';
import projectImg2 from '../assets/project/image-2.webp';
import projectImg3 from '../assets/project/image-3.webp';
import projectImg4 from '../assets/project/image-4.webp';

/**
 * Single source of truth for portfolio projects.
 *
 * Previously Projects.jsx (summary cards) and ProjectsPage.jsx (detail view)
 * each held their own copy, so title, image, url and colour were duplicated and
 * could drift apart. Both now read from here.
 *
 * Fields used by the summary cards: img, title, summary, techLine, role, url,
 * color, icon. Fields used by the detail page: period, desc, tech, highlights,
 * stats, tag.
 */
export const projects = [
  {
    id: 'aveli',
    img: projectImg1,
    title: 'Aveli / Cybersecurity Platform',
    detailTitle: 'Aveli / Cybersecurity Platform',
    summary:
      'Built multi-tenant enterprise IAM & Email Security platform with zero-trust architecture as Full-Stack Engineer.',
    techLine: 'Go · Next.js · OPA · FastAPI',
    role: 'Full-Stack Engineer',
    period: 'Dec 2025 - Present',
    url: 'https://app.aveli.io',
    color: '#00ACD7',
    detailColor: '#f4c400',
    tag: 'Cybersecurity · IAM',
    desc: 'Aveli is a multi-tenant enterprise cybersecurity platform built for SaaS environments, covering Identity & Access Management (IAM) and Email Security. As a Full-Stack Engineer, I architected and implemented a Policy-Based Access Control (PBAC) system using Open Policy Agent (OPA), enabling fine-grained permission management across tenants. I built secure authentication flows using Ory Kratos and Hydra with OAuth2/OIDC, device-bound sessions, and MFA support. On the Email Security side, I developed an AI-powered threat analysis engine using a 7-stage agentic pipeline with LangGraph and FastAPI, classifying phishing, spam, and malicious content in real time. The platform follows a zero-trust architecture where every request is verified regardless of network origin.',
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
    // Shield icon for cybersecurity
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4.18L18 8v4c0 3.5-2.33 6.79-6 7.93C8.33 18.79 6 15.5 6 12V8l6-2.82zM11 7v2H9v2h2v2h2v-2h2v-2h-2V7h-2z" />
      </svg>
    ),
  },
  {
    id: 'teledoctor',
    img: projectImg2,
    title: 'Teledoctor Platform',
    detailTitle: 'Teledoctor / Telemedicine Platform',
    summary:
      'Developed scalable telemedicine platform with virtual consultations and PCI-compliant payments as Backend Engineer.',
    techLine: 'Next.js · Nest.js · TypeScript',
    role: 'Backend Engineer',
    period: 'Oct 2024 - Apr 2025',
    url: 'https://teledoctor.life',
    color: '#10b981',
    detailColor: '#10b981',
    tag: 'Healthcare · SaaS',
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
    icon: (
      <img
        src="https://teledoctor.life/logo.png"
        alt="Teledoctor"
        className="w-full h-full object-contain"
        loading="lazy"
        decoding="async"
      />
    ),
  },
  {
    id: 'yserp',
    img: projectImg3,
    title: 'YSERP / Task & File Sync',
    detailTitle: 'YSERP / Task Management & File Sync',
    summary:
      'Built cross-platform task management with real-time folder sync via Electron and rclone as Full-Stack Engineer.',
    techLine: 'Next.js · Nest.js · Electron',
    role: 'Full-Stack Engineer',
    period: 'May 2025 - Dec 2025',
    url: 'https://app.varai.io',
    color: '#0ea5e9',
    detailColor: '#0ea5e9',
    tag: 'Productivity · DevTools',
    desc: 'YSERP is an internal productivity platform combining project & task management with cross-platform file synchronization. As Full-Stack Engineer, I built a hierarchical project/sub-project workflow system with progress tracking, deadline management, and team collaboration features. The standout feature is the Electron-based desktop app with rclone integration, enabling seamless real-time sync between local folders and remote cloud storage, working across Windows, macOS, and Linux. The web interface is built with Next.js and a Nest.js backend with WebSocket support for live updates.',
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
    // Desktop app icon
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
      </svg>
    ),
  },
  {
    id: 'whaps',
    img: projectImg4,
    title: 'Whaps / WhatsApp Automation',
    detailTitle: 'Whaps / WhatsApp Business Automation',
    summary:
      'Built high-volume WhatsApp business automation with scheduling, templating, and analytics as Full-Stack Engineer.',
    techLine: 'Node.js · PHP Laravel · MySQL',
    role: 'Full-Stack Engineer',
    period: 'Feb 2023 - Sep 2024',
    url: 'https://whaps.in',
    color: '#25D366',
    detailColor: '#25D366',
    tag: 'Automation · SaaS',
    desc: 'Whaps is a high-volume WhatsApp business automation platform serving thousands of messages daily for SMBs and enterprises. As Full-Stack Engineer, I built the end-to-end system, from the WhatsApp Business API integration layer to the analytics dashboard. Key features include a message scheduling engine with timezone support, dynamic template management, contact list segmentation, delivery status tracking, and campaign-level analytics. The backend is powered by Node.js and Laravel, with a MySQL database optimized for bulk write operations.',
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
    // WhatsApp icon
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

/**
 * Summary-card view used by the Projects section on the landing page.
 * Maps the shared record onto the shorter field names that component renders.
 */
export const projectCards = projects.map((p) => ({
  id: p.id,
  img: p.img,
  title: p.title,
  desc: p.summary,
  tech: p.techLine,
  stat: `Role: ${p.role}`,
  url: p.url,
  color: p.color,
  icon: p.icon,
}));

/**
 * Detail view used by the /projects page, which shows the longer write-up
 * and its own accent colour.
 */
export const projectDetails = projects.map((p) => ({
  id: p.id,
  img: p.img,
  title: p.detailTitle,
  period: p.period,
  role: p.role,
  desc: p.desc,
  tech: p.tech,
  highlights: p.highlights,
  stats: p.stats,
  tag: p.tag,
  color: p.detailColor,
  url: p.url,
}));

export default projects;
