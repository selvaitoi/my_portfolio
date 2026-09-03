import greenImg from '../assets/service/green.webp';
import orangeImg from '../assets/service/orange.webp';
import purpleImg from '../assets/service/purple.webp';
import redImg from '../assets/service/red.webp';
import whiteImg from '../assets/service/white.webp';
import yellowImg from '../assets/service/yellow.webp';

/**
 * Single source of truth for services.
 *
 * Services.jsx (landing-page cards) and ServicesPage.jsx (detail view) each
 * held their own copy, duplicating image, colour, title and tag. Both now read
 * from here: `summary` feeds the cards, `desc` + `features` feed the page.
 */
export const services = [
  {
    id: 'iam-security',
    img: greenImg,
    bgColor: '#648c11',
    title: 'IAM & Security Engineering',
    tag: 'Cybersecurity',
    summary:
      'OAuth2/OIDC, SSO, MFA, OPA policy enforcement, and zero-trust architecture for enterprise platforms.',
    desc: 'Design and implement Identity & Access Management systems: SSO, MFA, OAuth2/OIDC, and Policy-Based Access Control using OPA. OWASP-aligned security practices for production-grade applications.',
    features: ['OAuth2 / OIDC', 'SSO & MFA', 'OPA / PBAC', 'Ory Kratos/Hydra', 'Zero-Trust Architecture'],
  },
  {
    id: 'backend-api',
    img: orangeImg,
    bgColor: '#ff4500',
    title: 'Backend API Development',
    tag: 'Backend',
    summary:
      'Scalable backend services in Go, Node.js, and Nest.js with multi-tenant SaaS architecture.',
    desc: 'Scalable, production-grade backend services using Go, Node.js, Nest.js, and FastAPI. Multi-tenant architectures, RESTful API design, JWT authentication, and database-optimized query patterns.',
    features: ['Go / Node.js', 'RESTful APIs', 'Multi-tenant SaaS', 'JWT / Auth', 'PostgreSQL & Redis'],
  },
  {
    id: 'full-stack',
    img: purpleImg,
    bgColor: '#000080',
    title: 'Full Stack Web Applications',
    tag: 'Full Stack',
    summary:
      'End-to-end Next.js and React applications backed by robust TypeScript server-side logic.',
    desc: 'End-to-end web applications with Next.js and React frontends backed by robust server-side logic. From SaaS dashboards to enterprise platforms, built for performance and scale.',
    features: ['Next.js / React', 'TypeScript', 'Nest.js', 'CI/CD Pipelines', 'Docker & GitHub Actions'],
  },
  {
    id: 'ai-pipelines',
    img: redImg,
    bgColor: '#ff0000',
    title: 'AI & Agentic Pipelines',
    tag: 'AI Engineering',
    summary:
      'Intelligent AI services with LangGraph, FastAPI, DistilBERT NLP, and multi-stage agentic workflows.',
    desc: 'Build intelligent AI-powered services using LangGraph, FastAPI, and Python. Multi-stage agentic pipelines for threat analysis, NLP classification, and ML model integration with HuggingFace Transformers.',
    features: ['LangGraph', 'FastAPI', 'DistilBERT / NLP', 'Ollama / LLMs', 'Python ML Services'],
  },
  {
    id: 'devops',
    img: yellowImg,
    bgColor: '#c9a800',
    title: 'DevOps & Cloud Infrastructure',
    tag: 'DevOps',
    summary:
      'Docker containerization, GitHub Actions CI/CD, and Azure cloud deployments for production services.',
    desc: 'Containerize and deploy services with Docker and GitHub Actions CI/CD pipelines. Azure cloud deployments, environment configuration, and infrastructure-as-code for reliable, repeatable deployments.',
    features: ['Docker', 'GitHub Actions', 'CI/CD Pipelines', 'Azure', 'Infrastructure Setup'],
  },
  {
    id: 'leadership',
    img: whiteImg,
    bgColor: '#555555',
    title: 'Technical Team Leadership',
    tag: 'Leadership',
    summary:
      '30% efficiency gains and 45% bug reduction through Agile team leadership, code reviews, and mentoring.',
    desc: 'Cross-functional engineering team leadership with proven results, 30% efficiency improvement, 45% bug reduction via code reviews, and junior developer mentoring through pair programming and technical training.',
    features: ['Agile Workflow', 'Code Reviews', 'Mentoring', 'Stakeholder Comms', 'Architecture Planning'],
  },
];

/** Landing-page card view: short blurb, no feature list. */
export const serviceCards = services.map((s) => ({
  id: s.id,
  img: s.img,
  bgColor: s.bgColor,
  title: s.title,
  tag: s.tag,
  desc: s.summary,
}));

export default services;
