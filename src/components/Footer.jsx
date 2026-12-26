import { useRef, useState } from 'react';
import { Mail, Phone, ArrowUp, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Scene3D from './Scene3D';

const EMAIL = 'denverdeleon21@gmail.com';
const CONTACT = { accent: '#ff6a3d' };
const loadContact = () => import('../three/contact');

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const sea = useRef(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    sea.current?.ripple();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 mt-8">
      {/* Contact Callout Banner over a moving sea of dots */}
      <div className="bg-neutral text-neutral-content rounded-2xl mb-10 relative overflow-hidden shadow-lg">
        <Scene3D
          load={loadContact}
          options={CONTACT}
          apiRef={sea}
          className="absolute inset-0"
          fallback={<div className="absolute top-0 right-0 w-48 h-48 bg-halftone-dots opacity-15 mask-radial-fade" />}
        />

        <div className="relative p-6 pb-24 sm:p-8 sm:pb-28 md:px-10 md:pt-12 md:pb-28 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="badge badge-outline border-white/30 text-white font-mono text-[10px] uppercase tracking-widest">
              Let's Connect
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight uppercase font-sans">
              Ready to collaborate or hire?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-content/80 font-sans leading-relaxed">
              I'm currently available for Full Stack, Front-End, and AI engineering opportunities, freelance projects, and technical initiatives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleCopyEmail}
              className="btn btn-sm bg-white text-black hover:bg-neutral-200 border-0 font-mono text-xs gap-1.5 shadow-md"
            >
              {copied ? <Check size={14} className="text-accent-strong" /> : <Copy size={14} />}
              {copied ? 'Email Copied!' : 'Copy Email'}
            </button>
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => sea.current?.ripple()}
              className="btn btn-sm bg-accent-strong hover:brightness-110 border-0 text-white font-mono text-xs gap-1.5 shadow-md"
            >
              <Mail size={14} />
              Send Email
            </a>
          </div>
        </div>
      </div>

      {/* Footer Navigation & Copyright */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-base-content/70">
        <div>
          <p className="font-semibold text-base-content text-sm tracking-tight">Dan Denver De Leon</p>
          <p className="text-[11px] text-base-content/70">AI-Native Front-End & Full Stack Developer • Philippines</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px]">
          <a 
            href="mailto:denverdeleon21@gmail.com" 
            className="hover:text-base-content transition-colors flex items-center gap-1"
          >
            <Mail size={12} />
            Email
          </a>
          <a 
            href="tel:+639982323125" 
            className="hover:text-base-content transition-colors flex items-center gap-1"
          >
            <Phone size={12} />
            +63 998 232 3125
          </a>
          <a 
            href="https://github.com/Izuuii" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-base-content transition-colors flex items-center gap-1"
          >
            <GithubIcon size={12} />
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/dan-denver-de-leon-1887ab272/" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-base-content transition-colors flex items-center gap-1"
          >
            <LinkedinIcon size={12} />
            LinkedIn
          </a>
          <button 
            onClick={scrollToTop} 
            className="btn btn-ghost btn-xs btn-square hover:bg-base-200 ml-2"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
