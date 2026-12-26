import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Experience({ isPreview = false, onNavigate }) {
  const experiences = [
    {
      id: 'kmc-solutions',
      year: '2025 – PRESENT',
      initials: 'KMC',
      company: 'KMC Solutions / Anervea.ai',
      employmentType: 'Full-time · Remote',
      location: 'Philippines · Remote',
      role: 'Junior Full Stack Developer',
      dateRange: 'DEC 2025 – PRESENT',
      duration: 'CURRENT',
      description: [
        "Shipped 640+ merged pull requests across 11 repositories of AI-driven pharmaceutical and healthcare products.",
        "Built much of the frontend for Nexus, a pharmaceutical competitive-intelligence platform (React, TypeScript; 240+ of its 418 merged pull requests), including a WebGL knowledge graph (cosmos.gl) spanning 14 live data domains, an AI chat with cited answers, and indication scope management.",
        "Co-developed a production platform for recording doctor–patient conversations (FastAPI, MongoDB, React), improving its AI pipeline that transcribes audio and removes personal identifiers.",
        "Made LLM identifier detection more reliable with two parallel Claude passes, prompt changes, and rule-based safety nets that send uncertain recordings to human review.",
        "Designed autonomous agents (Claude Code + MCP tools) that turn Jira tickets into pull requests, run QA test cases, and review code, with guardrails and human checkpoints before merge.",
        "Engineered AI chat assistants with SSE and WebSocket answer streaming, dropped-connection recovery, conversation history, and inline source citations.",
        "Drove a V1 to V2 API migration, replacing seven polling loops with a single endpoint.",
        "Built an AI Interviewer frontend (React, TypeScript) from scratch."
      ],
      skills: ['React.js', 'TypeScript', 'Python', 'FastAPI', 'MongoDB', 'Claude API', 'Speech-to-Text', 'SSE & WebSockets', 'AI Chat Assistants', 'WebGL Knowledge Graph (cosmos.gl)', 'Claude Code, Agents & MCPs', 'Pytest', 'Vitest', 'Docker', 'Tailwind CSS']
    },
    {
      id: 'mk-trading',
      year: '2025',
      initials: 'MK',
      company: 'MK International Trading',
      employmentType: 'Full-time · Junior Role',
      location: 'Muntinlupa, Alabang · On-site',
      role: 'Junior Full Stack Developer',
      dateRange: 'JUL 2025 – OCT 2025',
      duration: '4 MOS',
      description: [
        "Built user management, Rider App features, and real-time notifications for the mobile apps and Web Admin.",
        "Contributed UI/UX and frontend designs that improved interface consistency across the applications."
      ],
      skills: ['React Native', 'React.js', 'Express.js', 'Node.js', 'PostgreSQL', 'Firebase', 'WebSockets', 'TanStack Query']
    },
    {
      id: 'legacy-globalsa',
      year: '2025 – 2026',
      initials: 'LG',
      company: 'Legacy Global S.A. & Freelance Clients',
      employmentType: 'Freelance · Contract',
      location: 'Remote',
      role: 'Freelance Full Stack Developer',
      dateRange: 'JUL 2025 – MAY 2026',
      duration: '11 MOS',
      description: [
        "Built a multi-role B2B portal (Admin, Client, Tri-party) in React, TypeScript, Express, MongoDB, Socket.io, and Redis, covering proposals, contracts, KYC, invoices, and PDF reports, with CI/CD via GitHub Actions.",
        "Built a personal-finance PWA (React, TanStack Query, Supabase with Row Level Security) and marketplace API features in Django REST (JWT, orders, vendors, delivery estimates).",
        "Delivered 23 projects in total (5 web apps and 18 business websites, including EN/AR/VI multilingual sites), and led AppliLoan, a Laravel + React loan system with OTP auth, payments, and QR scanning."
      ],
      skills: ['TypeScript', 'React.js', 'Node.js / Express', 'MongoDB', 'Socket.io', 'Redis', 'Python (Django REST)', 'Supabase (RLS)', 'Laravel', 'TanStack Query', 'GitHub Actions', 'Three.js / OGL']
    },
    {
      id: 'supsoft-tech',
      year: '2025',
      initials: 'ST',
      company: 'Supsoft Tech',
      employmentType: 'Internship (OJT) · UI/UX Team Lead',
      location: 'Rizal, Philippines · Remote',
      role: 'Web Developer Intern & UI/UX Lead',
      dateRange: 'MAR 2025 – JUN 2025',
      duration: '4 MOS',
      description: [
        "Led a team of interns on UI/UX for CertiCode and integrated Laravel APIs with the React front end."
      ],
      skills: ['React.js', 'Laravel', 'PHP', 'JavaScript', 'Axios', 'Tailwind CSS', 'Figma', 'Git/GitHub']
    }
  ];

  return (
    <section id="experience" className="py-10">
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
          <span><span className="text-accent">02</span> — experience</span>
          <span className="h-0.5 w-6 bg-accent inline-block" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content font-sans mt-1">
          {isPreview ? 'Work Experience' : 'Experience & Career'}
        </h2>
        <p className="text-sm text-base-content/70 mt-1.5 max-w-2xl leading-relaxed font-sans">
          Full-stack engineering &amp; software development — from AI healthcare platforms and ride-hailing telemetry to freelance commissions.
        </p>
      </div>

      {/* HOME PAGE PREVIEW: Minimal 3-Column Table Row Layout */}
      {isPreview ? (
        <div className="divide-y divide-base-300/40 border-t border-b border-base-300/40">
          {experiences.map((exp) => (
            <div 
              key={exp.id}
              onClick={() => onNavigate && onNavigate('experience')}
              className="py-4 font-mono flex items-center justify-between gap-4 group cursor-pointer hover:bg-base-200/30 px-2 rounded-lg transition-colors"
            >
              <span className="text-xs text-base-content/70 group-hover:text-accent transition-colors w-28 sm:w-32 shrink-0 whitespace-nowrap">
                {exp.year}
              </span>
              <span className="font-sans font-bold text-sm text-base-content flex-1 min-w-0">
                {exp.role}
                <span className="block sm:hidden font-mono font-normal text-[11px] text-base-content/70 mt-0.5">
                  {exp.company}
                </span>
              </span>
              <span className="text-xs text-base-content/70 text-right shrink-0 hidden sm:inline">
                {exp.company}
              </span>
            </div>
          ))}
        </div>
      ) : (
        /* DEDICATED EXPERIENCE PAGE: Perfectly Centered Vertical Timeline Layout */
        <div className="border-l-2 border-base-300 space-y-12 py-2 ml-5 sm:ml-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-7 sm:pl-9 group">
              {/* 36px Circular Logo Node Centered 100% Exactly Over the 2px Vertical Timeline Line */}
              <div className={`${exp.duration === 'CURRENT' ? 'border-accent text-accent' : 'border-base-300 text-base-content/80'} absolute -left-[19px] top-0 w-9 h-9 rounded-full border-2 bg-base-100 flex items-center justify-center font-mono text-[11px] font-bold shadow-xs group-hover:border-accent transition-colors z-10`}>
                {exp.initials}
              </div>

              {/* Company & Role Details Header */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-base-content tracking-tight font-sans">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-[11px] text-base-content/70 uppercase">
                    {exp.location}
                  </span>
                </div>

                <p className="text-xs font-mono text-base-content/70">
                  {exp.employmentType}
                </p>

                {/* Role Title & Date Duration */}
                <div className="pt-2">
                  <h4 className="text-sm font-semibold text-base-content/90 font-sans">
                    {exp.role}
                  </h4>
                  <p className="text-[10px] font-mono text-base-content/70 uppercase tracking-wider mt-0.5">
                    {exp.dateRange} • {exp.duration}
                  </p>
                </div>
              </div>

              {/* Description Paragraphs / Bullet Highlights */}
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-base-content/80 font-sans">
                {exp.description.map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Tech Skills Pills Cloud */}
              <div className="flex flex-wrap gap-2 pt-4">
                {exp.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 rounded-lg border border-base-300/70 bg-base-100/80 font-mono text-[11px] text-base-content/80 shadow-xs hover:border-accent transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview See More Button */}
      {isPreview && onNavigate && (
        <div className="mt-8 text-center sm:text-right">
          <button
            onClick={() => onNavigate('experience')}
            className="btn btn-ink btn-sm font-mono text-xs gap-2 rounded-xl group"
          >
            <span>View Full Experience History ({experiences.length})</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </section>
  );
}
