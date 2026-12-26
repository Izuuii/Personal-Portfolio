import { useState } from 'react';
import {
  Home as HomeIcon,
  FolderGit2,
  Briefcase,
  Layers,
  Award,
  Mail,
  Phone,
  Menu,
  X,
  ExternalLink,
  FileDown,
  Download
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import ThemeController from './ThemeController';
import { pathOf } from '../usePage';

export default function Sidebar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon, badge: 'Overview' },
    { id: 'projects', label: 'Projects', icon: FolderGit2, badge: '16' },
    { id: 'experience', label: 'Experience', icon: Briefcase, badge: '4 roles' },
    { id: 'stack', label: 'Stack', icon: Layers, badge: 'Skills' },
    { id: 'certifications', label: 'Certifications', icon: Award, badge: 'New' },
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Top Navbar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-base-100/90 backdrop-blur-md px-4 py-3 flex items-center justify-between shadow-xs">
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="avatar">
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img src="/avatar.png" alt="Dan Denver" className="object-cover" />
            </div>
          </div>
          <div>
            <h1 className="font-semibold text-sm tracking-tight">Dan Denver De Leon</h1>
            <p className="text-[10px] font-mono text-base-content/70 uppercase tracking-wider">AI-Native Developer</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeController compact={true} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="btn btn-ghost btn-xs btn-square"
            aria-label="Open menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-56 lg:w-60 bg-base-100 flex flex-col justify-between p-4 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        pt-16 lg:pt-6
      `}>
        {/* Brand / Profile Header */}
        <div className="space-y-4">
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 pb-3 cursor-pointer group"
          >
            {/* daisyUI 5 hover-3d avatar wrapper */}
            <div className="hover-3d shrink-0">
              <div className="avatar placeholder">
                <div className="w-10 rounded-full shadow-sm overflow-hidden bg-neutral text-neutral-content">
                  <img src="/avatar.png" alt="Dan Denver De Leon" className="object-cover" />
                </div>
              </div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="font-bold text-sm tracking-tight truncate">
                Dan Denver
              </h2>
              <p className="text-[9px] font-mono text-base-content/70 uppercase tracking-widest truncate">
                AI-Native Developer
              </p>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1">
            <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-base-content/70">
              Navigation
            </div>
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={pathOf(item.id)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // let the browser open a new tab
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-item relative overflow-hidden w-full h-9 flex items-center justify-between px-3 rounded-lg text-xs font-sans ${
                      isActive ? 'is-active text-neutral-content' : 'hover:bg-base-200/80 text-base-content/80'
                    }`}
                  >
                    {/* Ink fill: an orange edge leads, black follows */}
                    <span className="nav-ink bg-accent" aria-hidden="true" />
                    <span className="nav-ink nav-ink-top bg-neutral" aria-hidden="true" />

                    <span className="relative flex items-center gap-2.5">
                      <Icon size={14} className={isActive ? 'nav-icon' : 'text-base-content/70'} />
                      <span className="nav-roll">
                        <span>{item.label}</span>
                        <span className="font-semibold" aria-hidden="true">{item.label}</span>
                      </span>
                    </span>
                    <span className={`relative badge badge-xs badge-ghost font-mono border-0 transition-colors duration-300 ${
                      isActive ? 'text-neutral-content bg-white/20' : 'text-base-content/70 bg-base-200'
                    }`}>
                      {item.badge}
                    </span>
                  </a>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="space-y-4 pt-4 border-t border-base-300/40">
          {/* Quick Contact Info */}
          <div className="space-y-1.5 text-[11px] font-mono">
            <a
              href="/Dan-Denver-De-Leon-Resume.pdf"
              download="DAN_DENVER_DE_LEON_RESUME.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-base-content hover:text-base-content transition-colors font-medium bg-base-200/50 hover:bg-base-200 px-2 py-1.5 rounded-lg border border-base-300/40 shadow-2xs"
            >
              <FileDown size={13} className="shrink-0 text-accent" />
              <span>Resume (PDF)</span>
              <Download size={11} className="ml-auto opacity-60" />
            </a>
            <a
              href="mailto:denverdeleon21@gmail.com"
              className="flex items-center gap-2 text-base-content/70 hover:text-base-content transition-colors truncate px-1 py-0.5"
            >
              <Mail size={12} className="shrink-0" />
              <span className="truncate">denverdeleon21@gmail.com</span>
            </a>
            <a
              href="tel:+639982323125"
              className="flex items-center gap-2 text-base-content/70 hover:text-base-content transition-colors truncate px-1 py-0.5"
            >
              <Phone size={12} className="shrink-0" />
              <span>+63 998 232 3125</span>
            </a>
            <a
              href="https://github.com/Izuuii"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-base-content/70 hover:text-base-content transition-colors px-1 py-0.5"
            >
              <GithubIcon size={12} className="shrink-0" />
              <span>github.com/Izuuii</span>
              <ExternalLink size={10} className="ml-auto opacity-50" />
            </a>
            <a
              href="https://www.linkedin.com/in/dan-denver-de-leon-1887ab272/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-base-content/70 hover:text-base-content transition-colors px-1 py-0.5"
            >
              <LinkedinIcon size={12} className="shrink-0" />
              <span>LinkedIn Profile</span>
              <ExternalLink size={10} className="ml-auto opacity-50" />
            </a>
          </div>

          {/* Theme Switcher & Mute Bar */}
          <div className="pt-2 flex items-center justify-between border-t border-base-300/30">
            <ThemeController />
          </div>

          {/* Copyright Footer */}
          <div className="text-[10px] font-mono text-base-content/70 flex items-center justify-between">
            <span>© 2026 Dan Denver</span>
            <span>v1.0.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}
