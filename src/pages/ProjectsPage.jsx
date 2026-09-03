import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { projectDetails as projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

gsap.registerPlugin(ScrollTrigger);

const ACCENT = '#f4c400';

/** Link label: the bare domain, falling back to the raw url if unparseable. */
function hostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

const skillGroups = [
  { cat: 'Languages', items: ['Go', 'TypeScript', 'JavaScript', 'Python', 'PHP', 'SQL'] },
  { cat: 'Frameworks', items: ['Next.js', 'React', 'Nest.js', 'Node.js', 'FastAPI', 'LangGraph'] },
  { cat: 'Security', items: ['IAM', 'OAuth2', 'OIDC', 'JWT', 'SSO', 'MFA', 'OPA'] },
  { cat: 'Infrastructure', items: ['Docker', 'GitHub Actions', 'CI/CD', 'Azure', 'Git'] },
  { cat: 'Data', items: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB'] },
  { cat: 'Architecture', items: ['Multi-tenant', 'PBAC', 'Zero-Trust', 'API Design'] },
];

/**
 * A single case study.
 *
 * Layout alternates per index so consecutive projects do not read as one
 * repeated template: even entries lead with a full-bleed image above a wide
 * text column, odd entries put the image beside the text. The zigzag is capped
 * at two consecutive image+text splits by the full-bleed rows between them.
 */
const CaseStudy = ({ project, index }) => {
  const flipped = index % 2 === 1;

  return (
    <article className="relative">
      {/* Title block: shared by both layouts, always above the media. */}
      <header className="mb-8 md:mb-10">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-4">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[1.05]">
            {project.title}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span className="font-semibold" style={{ color: project.color }}>
            {project.role}
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-700" aria-hidden="true" />
          <span className="text-zinc-500">{project.period}</span>
          <span className="w-1 h-1 rounded-full bg-zinc-700" aria-hidden="true" />
          <span className="text-zinc-500">{project.tag}</span>
        </div>
      </header>

      <div
        className={`grid gap-8 md:gap-12 items-start ${
          flipped ? 'md:grid-cols-[1fr_1.1fr]' : 'md:grid-cols-1'
        }`}
      >
        {/* Media */}
        <figure
          className={`m-0 overflow-hidden rounded-2xl bg-zinc-900 ${
            flipped ? 'md:order-2 md:sticky md:top-24' : ''
          }`}
        >
          <img
            src={project.img}
            alt={`${project.title} interface`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
            style={{ aspectRatio: flipped ? '4 / 3' : '16 / 7' }}
          />
        </figure>

        {/* Narrative. In the full-bleed layout the prose sits in a readable
            column while contributions and figures use the full width, so the
            row does not leave a dead gutter on wide screens. */}
        <div className={flipped ? 'md:order-1' : ''}>
          <p
            className={`text-zinc-300 leading-relaxed text-base md:text-lg mb-8 ${
              flipped ? '' : 'max-w-[68ch]'
            }`}
          >
            {project.desc}
          </p>

          {/* Contributions: hairline-separated rows, no bullet dots. Two
              columns in the wide layout so the list is not a long thin ribbon. */}
          <ul className={`mb-8 ${flipped ? '' : 'md:grid md:grid-cols-2 md:gap-x-10'}`}>
            {project.highlights.map((h) => (
              <li
                key={h}
                className="border-t border-white/10 py-3 text-sm text-zinc-300 leading-relaxed"
              >
                {h}
              </li>
            ))}
          </ul>

          {/* Outcomes: plain figures, no boxes. */}
          <dl className="flex flex-wrap gap-x-10 gap-y-5 mb-8">
            {project.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-zinc-500 text-xs mb-1">{stat.label}</dt>
                <dd
                  className="font-black text-xl md:text-2xl leading-none m-0"
                  style={{ color: project.color }}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-2 mb-8">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/[0.06] text-zinc-400"
              >
                {t}
              </span>
            ))}
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-white border-b-2 pb-1 transition-colors hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ borderColor: project.color, outlineColor: project.color }}
            >
              {hostLabel(project.url)}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const ProjectsPage = () => {
  const navigate = useNavigate();
  const scopeRef = useRef(null);
  useReveal(scopeRef);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div ref={scopeRef} className="min-h-[100dvh] bg-zinc-950 text-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-zinc-950/85 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-semibold rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M5 12l7 7M5 12l7-7" />
            </svg>
            Back
          </button>
          <span className="text-sm font-black tracking-tight">
            <span className="text-white">Selva</span>
            <span style={{ color: ACCENT }}>.dev</span>
          </span>
        </div>
      </header>

      {/* Hero: asymmetric, headline left, framing sentence beneath. */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-24">
        <h1 className="text-[15vw] md:text-[9rem] font-black uppercase tracking-tighter leading-[0.85] text-white mb-8">
          Selected
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: `2px ${ACCENT}` }}>
            Work
          </span>
        </h1>
        <p className="text-zinc-400 max-w-xl text-base md:text-lg leading-relaxed">
          Four production systems in cybersecurity, healthcare, automation, and developer
          tooling. Each one shipped, in use, and running today.
        </p>
      </section>

      {/* Case studies */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 pb-24 md:pb-32 flex flex-col gap-24 md:gap-40">
        {projects.map((project, i) => (
          <div key={project.id} data-reveal>
            <CaseStudy project={project} index={i} />
          </div>
        ))}
      </div>

      {/* Skills: grouped chips, not six equal description cards. */}
      <section className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-10 md:mb-14">
            What I work with
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {skillGroups.map((group) => (
              <div key={group.cat} data-reveal>
                <h3 className="text-sm font-bold text-white mb-3">{group.cat}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/[0.06] text-zinc-400"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.05] max-w-lg">
            Have something
            <br />
            worth building?
          </h2>
          <a
            href="https://wa.me/917010044228"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-8 py-4 font-black uppercase tracking-widest text-sm rounded-full text-black transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap"
            style={{ backgroundColor: ACCENT }}
          >
            Get in touch
          </a>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
