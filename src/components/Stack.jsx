import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

export default function Stack({ isPreview = false, onNavigate }) {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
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
      skills: [
        'Arduino',
        'Sensors Telemetry',
        'Chart.js',
        'Descriptive Analytics'
      ]
    },
    {
      category: 'TOOLS & UTILITIES',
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

  return (
    <section ref={sectionRef} id="stack" className="py-10">
      {/* Back to Home button on dedicated page */}
      {!isPreview && onNavigate && (
        <div className="mb-6">
          <button
            onClick={() => onNavigate('home')}
            className="btn btn-ghost btn-xs font-mono text-xs gap-1.5 text-base-content/70 hover:text-base-content"
          >
            <ArrowLeft size={13} />
            Back to Home
          </button>
        </div>
      )}

      {/* Section Label Header */}
      <div className="mb-8">
        <div className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest flex items-center gap-2">
          <span><span className="text-accent">03</span> — stack</span>
          <span className="h-0.5 w-6 bg-accent inline-block" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content font-sans mt-1">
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
              + full stack ({fullStackCategories.reduce((sum, g) => sum + g.skills.length, 0)} tools)
            </button>
          )}
        </div>
      ) : (
        /* DEDICATED STACK PAGE: Categorized Mechanical Keycap Groups */
        <div ref={gridRef} className={`keycap-grid space-y-8 pt-2 ${inView ? 'is-inview' : ''}`}>
          {fullStackCategories.map((catGroup, gIdx) => (
            <div key={catGroup.category} className="space-y-3">
              <h3 className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest">
                {catGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {catGroup.skills.map((skill, sIdx) => (
                  <button
                    type="button"
                    key={skill}
                    ref={(el) => { keyRefs.current[`cat${gIdx}-${sIdx}`] = el; }}
                    onClick={() => strikeKey(`cat${gIdx}`, sIdx)}
                    style={{ '--key-delay': `${Math.min(gIdx * 5 + sIdx, 24) * 22}ms` }}
                    className="keycap kbd font-mono text-xs px-3 py-1.5 bg-base-100/95 border border-base-300/80 rounded-lg hover:border-accent hover:text-accent cursor-pointer select-none text-base-content/85"
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
