import { useRef, useState } from 'react';
import { Mail, ArrowUpRight, Code2, Check, FileDown, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Scene3D from './Scene3D';

const loadPortrait = () => import('../three/portrait');
const PORTRAIT = { src: '/avatar.png' };

export default function HeroHeader() {
  const [copied, setCopied] = useState(false);
  const portrait = useRef(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('denverdeleon21@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
            <p className="text-sm md:text-base font-mono font-medium text-base-content/70 mt-1 flex items-center gap-2">
              <Code2 size={16} className="text-accent shrink-0" />
              AI-NATIVE DEVELOPER | FRONT-END & FULL STACK
            </p>
          </div>

          {/* Engaging Narrative Bio */}
          <p className="text-sm md:text-base text-base-content/80 leading-relaxed font-sans max-w-2xl">
            I'm an <span className="font-semibold text-base-content">AI-native developer</span> who is strongest in the front end. I build web apps with <span className="font-semibold text-base-content">React, Next.js, and TypeScript</span>, and work on the back end when a feature needs it. AI coding agents are part of how I plan, build, and test every day. At Anervea, I build interfaces for healthcare and pharma products, including AI chat and an interactive knowledge graph.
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

      {/* Quick Stats Counter Bar (Positioned Below Hero Bio Header) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono pt-4 border-t border-base-300/40">
        <div className="relative p-3 rounded-xl bg-base-200/40 border border-base-300/40 overflow-hidden group">
          <span className="relative z-10 text-base font-extrabold text-base-content block">30<span className="text-accent">+</span></span>
          <span className="relative z-10 text-[10px] text-base-content/70 uppercase tracking-widest block">Projects Built</span>
        </div>
        <div className="relative p-3 rounded-xl bg-base-200/40 border border-base-300/40 overflow-hidden group">
          <span className="relative z-10 text-base font-extrabold text-base-content block">4<span className="text-accent">+</span></span>
          <span className="relative z-10 text-[10px] text-base-content/70 uppercase tracking-widest block">Work Roles</span>
        </div>
        <div className="relative p-3 rounded-xl bg-base-200/40 border border-base-300/40 overflow-hidden group">
          <span className="relative z-10 text-base font-extrabold text-base-content block">640<span className="text-accent">+</span></span>
          <span className="relative z-10 text-[10px] text-base-content/70 uppercase tracking-widest block">Merged PRs</span>
        </div>
        <div className="relative p-3 rounded-xl bg-base-200/40 border border-base-300/40 overflow-hidden group">
          <span className="relative z-10 text-base font-extrabold text-base-content block">1<span className="text-accent">st</span></span>
          <span className="relative z-10 text-[10px] text-base-content/70 uppercase tracking-widest block">Hackathon Champ</span>
        </div>
      </div>
    </header>
  );
}
