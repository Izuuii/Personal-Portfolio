import { useEffect } from 'react';
import { X, Layers, Calendar, CheckCircle, ExternalLink, Code2, Lock, GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <dialog className="modal modal-open bg-black/60 backdrop-blur-xs">
      <div className="modal-box max-w-2xl bg-base-100 border border-base-300 shadow-2xl p-6 relative rounded-2xl overflow-hidden">
        {/* Subtle halftone corner accent & architectural ticks */}
        <div className="modal-dots" aria-hidden="true" />
        <span className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-base-content/20 rounded-tl-xs" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-base-content/20 rounded-br-xs" aria-hidden="true" />

        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 text-base-content/70 hover:text-base-content z-10"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-neutral font-mono text-[10px] uppercase tracking-wider">
              {project.category}
            </span>
            <span className="badge badge-outline font-mono text-[10px] uppercase tracking-wider">
              {project.role}
            </span>
            {project.isPrivate && (
              <span className="badge badge-ghost font-mono text-[10px] uppercase tracking-wider flex items-center gap-1 text-base-content/70">
                <Lock size={10} />
                Private
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold tracking-tight text-base-content">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-base-content/70 flex items-center gap-2">
            <Calendar size={12} />
            {project.date}
          </p>
        </div>

        {/* Dotted Divider */}
        <div className="my-4 border-t border-dotted border-base-300/90" />

        {/* Project Description & Key Achievements */}
        <div className="space-y-4 text-sm text-base-content/80">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-base-content/70 mb-1 flex items-center gap-1.5">
              <Code2 size={13} />
              Project Overview
            </h4>
            <p className="text-sm leading-relaxed">
              {project.longDescription || project.subtitle}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-base-content/70 mb-2 flex items-center gap-1.5">
              <CheckCircle size={13} className="text-accent" />
              Key Deliverables & Responsibilities
            </h4>
            <ul className="space-y-2 text-sm">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-base-200/40 p-2.5 rounded-lg border border-base-200">
                  <span className="font-mono text-[10px] text-accent mt-0.5">0{idx + 1}.</span>
                  <span className="leading-normal">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Links List */}
          {project.links?.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-base-content/70 mb-2 flex items-center gap-1.5">
                <ExternalLink size={13} />
                Live Sites
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="badge badge-outline font-mono text-[11px] px-2.5 py-1 gap-1 hover:border-neutral"
                  >
                    {link.label}
                    <ExternalLink size={10} />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack List */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-base-content/70 mb-2 flex items-center gap-1.5">
              <Layers size={13} />
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech, idx) => (
                <span key={idx} className="badge badge-neutral badge-dash font-mono text-[11px] px-2.5 py-1">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="modal-action mt-6 pt-4 border-t border-dotted border-base-300/80 flex items-center justify-between">
          <div className="text-[11px] font-mono text-base-content/70">
            {project.isPrivate && !project.githubUrl ? (
              <span className="flex items-center gap-1.5 text-base-content/70">
                <Lock size={12} />
                Client / Proprietary Codebase
              </span>
            ) : (
              <span>Verified on GitHub</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onClose} 
              className="btn btn-sm btn-ghost font-mono text-xs"
            >
              Close
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline font-mono text-xs gap-1.5"
              >
                Live Site
                <ExternalLink size={12} />
              </a>
            )}
            {project.githubUrl ? (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-sm btn-ink font-mono text-xs gap-1.5 rounded-lg"
              >
                <GithubIcon size={12} />
                View Repository
                <ExternalLink size={12} />
              </a>
            ) : (
              <button 
                disabled 
                className="btn btn-sm btn-disabled font-mono text-xs gap-1.5 opacity-60"
              >
                <Lock size={12} />
                Private Codebase
              </button>
            )}
          </div>
        </div>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}
