import { useEffect, useRef, useState } from 'react';
import { Code2, Layers, Monitor, Award, FolderGit2, Briefcase } from './Icons';
import { DotTrail, PageBreadcrumb } from './SectionChrome';

export default function Stack({ isPreview = false, onNavigate }) {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const rackCardRefs = useRef([]);
  const keyRefs = useRef({});
  const timersRef = useRef([]);

  const previewPills = [
    'TypeScript',
    'React 19',
    'Next.js 15',
    'Python',
    'FastAPI',
    'Node.js',
    'PostgreSQL',
    'Supabase',
    'Tailwind CSS',
    'Claude Code',
    'MCPs',
    'Three.js'
  ];

  const fullStackCategories = [
    {
      category: 'FRONTEND',
      icon: Code2,
      skills: [
        'TypeScript',
        'JavaScript (ES6+)',
        'Next.js 15 (App Router)',
        'React.js 19',
        'React Native',
        'Three.js / OGL (WebGL)',
        'Tailwind CSS v4',
        'DaisyUI',
        'GSAP / @gsap/react',
        'Radix UI / shadcn',
        'Zustand',
        'HTML5 & CSS3',
        'Vite / Turbopack'
      ]
    },
    {
      category: 'BACKEND & APIS',
      icon: Layers,
      skills: [
        'Python 3.12',
        'FastAPI',
        'Django / DRF',
        'Node.js',
        'Express.js',
        'Laravel',
        'PHP',
        'SQLAlchemy / aiosqlite',
        'RESTful APIs',
        'WebSockets / Socket.io',
        'JWT Auth',
        'Zod Schema Validation',
        'TanStack Query'
      ]
    },
    {
      category: 'DATABASES & CLOUD',
      icon: FolderGit2,
      skills: [
        'Supabase PostgreSQL',
        'pgvector (Vector Search)',
        'MySQL',
        'MongoDB',
        'AWS S3',
        'Firebase',
        'Clerk Auth',
        'ImageKit.io',
        'Vercel',
        'Git & GitHub'
      ]
    },
    {
      category: 'AI & SYSTEMS',
      icon: Award,
      skills: [
        'AI Coding Agents & Automation',
        'Autonomous Agent Workflows',
        'Modular Agent Skills (.agents/skills)',
        'Model Context Protocol (MCP)',
        'LLM Pair Programming (Claude / Gemini)',
        'Vercel AI SDK',
        'Vector Embeddings (1536-dim)',
        'Claude API',
        'OpenAI GPT-4o / Gemini APIs',
        'Speech-to-Text (AssemblyAI, AWS Transcribe)',
        'Oxylabs & Cheerio Web Scraping',
        'Prompt Engineering & Harnesses'
      ]
    },
    {
      category: 'IOT & EMBEDDED',
      icon: Monitor,
      skills: [
        'Arduino',
        'Sensors Telemetry',
        'Chart.js',
        'Descriptive Analytics'
      ]
    },
    {
      category: 'TOOLS & UTILITIES',
      icon: Briefcase,
      skills: [
        'Anti-Gravity (AGY)',
        'Claude',
        'Cursor',
        'VS Code',
        'Git & GitHub',
        'JIRA',
        'MCPs',
        'Figma UI/UX',
        'Postman',
        'Vercel',
        'uv (Python Package Manager)',
        'Agile Methodology'
      ]
    }
  ];

  const totalTools = fullStackCategories.reduce((sum, g) => sum + g.skills.length, 0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Release entrance animation once the typing cascade finishes so physical hover/press transforms feel snappy
  useEffect(() => {
    if (!inView) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = still ? 0 : 960;
    const timer = setTimeout(() => {
      gridRef.current?.classList.add('is-settled');
    }, delay);
    return () => clearTimeout(timer);
  }, [inView, isPreview]);

  useEffect(() => () => {
    timersRef.current.forEach((id) => clearTimeout(id));
  }, []);

  // Tactile mechanical keypress + adjacent key echo ripple
  const strikeKey = (groupId, idx) => {
    const self = keyRefs.current[`${groupId}-${idx}`];
    if (self) {
      self.classList.remove('is-struck');
      void self.offsetWidth;
      self.classList.add('is-struck');
      timersRef.current.push(setTimeout(() => self.classList.remove('is-struck'), 190));
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    [idx - 1, idx + 1].forEach((neighborIdx) => {
      const neighbor = keyRefs.current[`${groupId}-${neighborIdx}`];
      if (!neighbor) return;
      timersRef.current.push(
        setTimeout(() => {
          neighbor.classList.add('is-echo');
          timersRef.current.push(setTimeout(() => neighbor.classList.remove('is-echo'), 170));
        }, 45)
      );
    });
  };

  // Pointer-tracking burnt-orange border spotlight across the 6 rack cards
  const handleRackPointerMove = (e) => {
    rackCardRefs.current.forEach((card) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      card.style.setProperty('--spot-o', '1');
    });
  };

  const handleRackPointerLeave = () => {
    rackCardRefs.current.forEach((card) => {
      if (!card) return;
      card.style.setProperty('--spot-o', '0');
    });
  };

  return (
    <section ref={sectionRef} id="stack" className="py-10">
      {/* Retro terminal breadcrumb on dedicated page */}
      {!isPreview && onNavigate && (
        <PageBreadcrumb
          route="stack"
          meta={`${totalTools} tools`}
          onBack={() => onNavigate('home')}
        />
      )}

      {/* Section Label Header */}
      <div className="mb-8">
        <div className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest flex items-center gap-2.5">
          <span><span className="text-accent">03</span> — stack</span>
          <DotTrail />
        </div>
        <h2 className="font-dot text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content mt-1 leading-tight">
          {isPreview ? 'Core Stack' : 'Tech Stack'}
        </h2>
        <p className="text-sm text-base-content/70 mt-1.5 max-w-2xl leading-relaxed font-sans">
          The tools, frameworks, and platforms I reach for — across the front end, back end, cloud, IoT, and AI integrations.
        </p>
      </div>

      {/* HOME PAGE PREVIEW: Tactile Mechanical Keycap Cloud */}
      {isPreview ? (
        <div ref={gridRef} className={`keycap-grid flex flex-wrap gap-2.5 pt-2 ${inView ? 'is-inview' : ''}`}>
          {previewPills.map((tech, idx) => (
            <button
              type="button"
              key={tech}
              ref={(el) => { keyRefs.current[`preview-${idx}`] = el; }}
              onClick={() => strikeKey('preview', idx)}
              style={{ '--key-delay': `${idx * 30}ms` }}
              className="keycap kbd font-mono text-xs px-3 py-1.5 bg-base-100/95 border border-base-300/80 rounded-lg hover:border-accent hover:text-accent cursor-pointer select-none text-base-content/85"
            >
              {tech}
            </button>
          ))}
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('stack')}
              style={{ '--key-delay': `${previewPills.length * 30}ms` }}
              className="keycap kbd font-mono text-xs px-3 py-1.5 bg-transparent border border-dashed border-base-300 rounded-lg text-base-content/75 hover:text-accent hover:border-accent cursor-pointer"
            >
              + full stack ({totalTools} tools)
            </button>
          )}
        </div>
      ) : (
        /* DEDICATED STACK PAGE: Framed Dot-Matrix Hardware Rack Cards */
        <div
          ref={gridRef}
          onPointerMove={handleRackPointerMove}
          onPointerLeave={handleRackPointerLeave}
          className={`keycap-grid grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 ${inView ? 'is-inview' : ''}`}
        >
          {fullStackCategories.map((catGroup, gIdx) => {
            const CatIcon = catGroup.icon;
            return (
              <div
                key={catGroup.category}
                ref={(el) => { rackCardRefs.current[gIdx] = el; }}
                className="stat-card relative rounded-2xl border border-dotted border-base-300/85 bg-base-200/35 p-5 overflow-hidden flex flex-col gap-4"
              >
                <div className="modal-dots opacity-80" aria-hidden="true" />
                <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-dotted border-base-300/80">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-base-100 border border-base-300/70 flex items-center justify-center text-accent">
                      <CatIcon size={14} />
                    </span>
                    <h3 className="text-[11px] font-mono font-semibold text-base-content uppercase tracking-widest">
                      {catGroup.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-base-content/55 px-2 py-0.5 rounded-md bg-base-100/80 border border-base-300/50">
                    {catGroup.skills.length}
                  </span>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2">
                  {catGroup.skills.map((skill, sIdx) => (
                    <button
                      type="button"
                      key={skill}
                      ref={(el) => { keyRefs.current[`cat${gIdx}-${sIdx}`] = el; }}
                      onClick={() => strikeKey(`cat${gIdx}`, sIdx)}
                      style={{ '--key-delay': `${Math.min(gIdx * 4 + sIdx, 24) * 20}ms` }}
                      className="keycap kbd font-mono text-xs px-2.5 py-1.5 bg-base-100/95 border border-base-300/80 rounded-lg hover:border-accent hover:text-accent cursor-pointer select-none text-base-content/85"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
