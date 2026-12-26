import { useCallback, useEffect, useRef, useState } from 'react';
import { Mail, ArrowUpRight, Code2, Check, FileDown, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Scene3D from './Scene3D';

const loadPortrait = () => import('../three/portrait');
const PORTRAIT = { src: '/avatar.png' };

const ROLE_TEXT = 'AI-NATIVE DEVELOPER | FRONT-END & FULL STACK';
const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_#';

const STATS = [
  { target: 30, suffix: '+', label: 'Projects Built' },
  { target: 4, suffix: '+', label: 'Work Roles' },
  { target: 640, suffix: '+', label: 'Merged PRs' },
  { target: 1, suffix: 'st', label: 'Hackathon Champ' },
];

export default function HeroHeader() {
  const [copied, setCopied] = useState(false);
  const portrait = useRef(null);
  const roleRef = useRef(null);
  const roleRafRef = useRef(0);
  const statsGridRef = useRef(null);
  const statCardRefs = useRef([]);
  const statNumRefs = useRef([]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('denverdeleon21@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Monospace cipher decode reveal on the role line (preserves spaces & '|' for zero layout shift)
  const runDecode = useCallback(() => {
    const el = roleRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = ROLE_TEXT;
      return;
    }

    cancelAnimationFrame(roleRafRef.current);
    const start = performance.now();
    const duration = 560;
    const len = ROLE_TEXT.length;

    const frame = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * len);
      let out = '';
      for (let i = 0; i < len; i += 1) {
        const ch = ROLE_TEXT[i];
        if (i < locked || ch === ' ' || ch === '|' || ch === '&' || ch === '-') {
          out += ch;
        } else {
          out += CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
        }
      }
      el.textContent = out;
      if (progress < 1) {
        roleRafRef.current = requestAnimationFrame(frame);
      } else {
        el.textContent = ROLE_TEXT;
      }
    };

    roleRafRef.current = requestAnimationFrame(frame);
  }, []);

  useEffect(() => {
    runDecode();
    return () => cancelAnimationFrame(roleRafRef.current);
  }, [runDecode]);

  // Smooth staggered mechanical count-up for the 4 stat counters
  useEffect(() => {
    const grid = statsGridRef.current;
    if (!grid) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      STATS.forEach((s, i) => {
        if (statNumRefs.current[i]) statNumRefs.current[i].textContent = String(s.target);
      });
      return undefined;
    }

    let raf = 0;
    let started = false;

    const startCounters = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();

      const tick = (now) => {
        let pending = false;
        STATS.forEach((stat, idx) => {
          const el = statNumRefs.current[idx];
          if (!el) return;
          const delay = idx * 75;
          const duration = stat.target > 100 ? 1050 : stat.target > 10 ? 850 : 620;
          const elapsed = now - t0 - delay;
          if (elapsed <= 0) {
            el.textContent = '0';
            pending = true;
            return;
          }
          const t = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(stat.target * eased));
          if (t < 1) pending = true;
        });
        if (pending) raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(grid);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Pointer-tracking spotlight glow across all 4 stat cards simultaneously
  const handleStatsPointerMove = (e) => {
    statCardRefs.current.forEach((card) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      card.style.setProperty('--spot-o', '1');
    });
  };

  const handleStatsPointerLeave = () => {
    statCardRefs.current.forEach((card) => {
      if (!card) return;
      card.style.setProperty('--spot-o', '0');
    });
  };

  return (
    <header className="pt-6 pb-10 space-y-6">
      {/* Avatar & Narrative Bio Header */}
      <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8 pt-2">
        {/* Halftone portrait: dots that follow the pointer. Tap it to scatter them. */}
        <div className="shrink-0 relative group">
          <Scene3D
            load={loadPortrait}
            options={PORTRAIT}
            apiRef={portrait}
            onClick={() => portrait.current?.scatter()}
            role="img"
            aria-label="Dan Denver De Leon, portrait made of ink dots"
            className="portrait relative w-44 h-44 md:w-60 md:h-60 overflow-hidden cursor-pointer"
            fallback={<img src="/avatar.png" alt="" className="w-full h-full object-cover grayscale contrast-125" />}
          />
        </div>

        {/* Bio Header Content */}
        <div className="flex-1 space-y-3">
          {/* Top Pill Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="badge badge-neutral font-mono text-[10px] tracking-wider uppercase">
              AI-Native
            </span>
            <span className="badge badge-outline font-mono text-[10px] tracking-wider uppercase">
              Front-End & Full Stack
            </span>
            <span className="badge badge-ghost font-mono text-[10px] text-base-content/70 gap-1.5">
              <span className="status-dot" />
              Available for Opportunities
            </span>
          </div>

          {/* Name & Role Title */}
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-sans text-base-content uppercase">
              Dan Denver De Leon
            </h1>
            <p
              onMouseEnter={runDecode}
              className="text-sm md:text-base font-mono font-medium text-base-content/70 mt-1 inline-flex items-center gap-2 cursor-default select-none"
            >
              <Code2 size={16} className="text-accent shrink-0" />
              <span ref={roleRef} aria-label={ROLE_TEXT}>
                {ROLE_TEXT}
              </span>
            </p>
          </div>

          {/* Engaging Narrative Bio */}
          <p className="text-sm md:text-base text-base-content/80 leading-relaxed font-sans max-w-2xl">
            I'm an <span className="font-semibold text-base-content">AI-native full-stack &amp; front-end developer</span> focused on building fast, clean, and reliable web applications. I specialize in <span className="font-semibold text-base-content">React, Next.js, and TypeScript</span> on the front end while shipping APIs, databases, and end-to-end features across the stack. AI coding agents are part of how I plan, build, and test every day—turning ideas into production software quickly and thoughtfully.
          </p>

          {/* Quick Contact & Resource Links Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2 text-xs font-mono">
            <a
              href="/Dan-Denver-De-Leon-Resume.pdf"
              download="DAN_DENVER_DE_LEON_RESUME.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ink btn-sm gap-1.5 font-mono text-xs tracking-wider shadow-xs rounded-lg"
            >
              <FileDown size={14} />
              Resume (CV)
              <Download size={11} />
            </a>
            <button
              onClick={handleCopyEmail}
              className="btn btn-outline btn-sm gap-1.5 font-mono text-xs rounded-lg border-base-300 hover:border-accent hover:bg-transparent hover:text-accent"
            >
              {copied ? <Check size={14} className="text-accent" /> : <Mail size={14} />}
              <span>{copied ? 'Copied Email' : 'Email Me'}</span>
            </button>
            <a
              href="https://github.com/Izuuii"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm bg-base-200/70 hover:bg-base-200 gap-1.5 font-mono text-xs rounded-lg"
            >
              <GithubIcon size={13} />
              GitHub
              <ArrowUpRight size={11} />
            </a>
            <a
              href="https://www.linkedin.com/in/dan-denver-de-leon-1887ab272/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm bg-base-200/70 hover:bg-base-200 gap-1.5 font-mono text-xs rounded-lg"
            >
              <LinkedinIcon size={13} />
              LinkedIn
              <ArrowUpRight size={11} />
            </a>
          </div>
        </div>
      </div>

      {/* Quick Stats Counter Bar with Count-Up + Cursor Spotlight Border */}
      <div
        ref={statsGridRef}
        onPointerMove={handleStatsPointerMove}
        onPointerLeave={handleStatsPointerLeave}
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono pt-4 border-t border-base-300/40"
      >
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            ref={(el) => { statCardRefs.current[idx] = el; }}
            className="stat-card relative p-3 rounded-xl bg-base-200/40 border border-base-300/40 overflow-hidden group"
          >
            <span className="relative z-10 text-base font-extrabold text-base-content tabular-nums block">
              <span ref={(el) => { statNumRefs.current[idx] = el; }}>{stat.target}</span>
              <span className="text-accent">{stat.suffix}</span>
            </span>
            <span className="relative z-10 text-[10px] text-base-content/70 uppercase tracking-widest block">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </header>
  );
}
