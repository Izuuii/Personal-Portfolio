import { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  ExternalLink,
  X,
  ArrowRight,
  Eye
} from './Icons';
import CertFanDeck from './CertFanDeck';
import { DotTrail, PageBreadcrumb } from './SectionChrome';

export default function CertificationsEducation({ isPreview = false, onNavigate }) {
  const [selectedCertModal, setSelectedCertModal] = useState(null);

  const handleCertGridPointerMove = (e) => {
    e.currentTarget.querySelectorAll('.stat-card').forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      card.style.setProperty('--spot-o', '1');
    });
  };

  const handleCertGridPointerLeave = (e) => {
    e.currentTarget.querySelectorAll('.stat-card').forEach((card) => {
      card.style.setProperty('--spot-o', '0');
    });
  };

  const education = {
    degree: 'Bachelor of Science in Information Technology',
    shortDegree: 'BSIT Graduate',
    institution: 'College of Sciences, Technology, and Communications Inc. (CSTC)',
    years: '2021 – 2025',
    honors: 'Fresh Graduate with Capstone Excellence',
    location: 'Sariaya, Quezon, Philippines',
    courses: [
      'Web Systems & Development (React, PHP, Node.js)',
      'Database Management Systems (MySQL, MongoDB)',
      'UI/UX Design & Frontend Engineering',
      'Embedded Systems & IoT Integration (Arduino)'
    ]
  };

  const categories = [
    {
      name: 'CLAUDE ACADEMY',
      certs: [
        {
          id: 'claude-academy-claude-code-in-action',
          title: 'Claude Code in Action',
          issuer: 'CLAUDE ACADEMY',
          date: 'November 25, 2026',
          badge: 'Claude Academy',
          image: '/Certs/claude-academy-claude-code-in-action.png',
          verifyUrl: 'https://academy.claude.com/verify/111db99656bb70a0f1d062cee0dd7408',
          description: 'Completed the Claude Code in Action course from Claude Academy.'
        },
        {
          id: 'claude-academy-introduction-to-model-context-protocol',
          title: 'Introduction to Model Context Protocol',
          issuer: 'CLAUDE ACADEMY',
          date: 'November 25, 2026',
          badge: 'Claude Academy',
          image: '/Certs/claude-academy-introduction-to-model-context-protocol.png',
          verifyUrl: 'https://academy.claude.com/verify/84065d2d1f7c4afdba8d5ccd5570ac4e',
          description: 'Completed the Introduction to Model Context Protocol (MCP) course from Claude Academy.'
        },
        {
          id: 'claude-academy-claude-code-101',
          title: 'Claude Code 101',
          issuer: 'CLAUDE ACADEMY',
          date: 'November 25, 2026',
          badge: 'Claude Academy',
          image: '/Certs/claude-academy-claude-code-101.png',
          verifyUrl: 'https://academy.claude.com/verify/9a7d2cab4bcfb54b68104ad575591308',
          description: 'Completed the Claude Code 101 course from Claude Academy.'
        }
      ]
    },
    {
      name: 'COMPETITIONS & HONORS',
      certs: [
        {
          id: 'hackathon-1st',
          title: '1st Place Champion — Hackathon 2024',
          issuer: 'ELITEDEVS / CSTC',
          date: '2024',
          badge: '1st Place',
          image: '/Certs/Hackathon1st_Dan Denver M. De Leon (1).png',
          description: 'Awarded 1st Place Champion for outstanding full-stack web application design and execution during competitive hackathon.'
        },
        {
          id: 'quizbee-champion',
          title: 'IT Quiz Bee Champion',
          issuer: 'COMPUTER STUDIES',
          date: '2024',
          badge: 'Champion',
          image: '/Certs/IT_Quiz_Bee_Champion_Dan Denver M. De Leon (1).png',
          description: 'First Place Champion in annual IT & Computer Science Quiz Bee competition.'
        },
        {
          id: 'cert-dan-denver',
          title: 'Full-Stack Web Engineering Certificate',
          issuer: 'DAN DENVER CREDENTIALS',
          date: '2024',
          badge: 'Verified',
          image: '/Certs/Certificate - Dan Denver De Leon.png',
          description: 'Official certification verifying proficiency in full-stack web architectures, APIs, and modern frontend frameworks.'
        }
      ]
    },
    {
      name: 'WORKSHOPS & ACCREDITATION',
      certs: [
        {
          id: 'elite-devs',
          title: 'EliteDevs Participation',
          issuer: 'ELITEDEVS COMMUNITY',
          date: '2024',
          badge: 'Participant',
          image: '/Certs/Certificate of Participation_EliteDevs_DELEON (1).png',
          description: 'Recognized for active participation and software contribution in EliteDevs technical summit.'
        },
        {
          id: 'gamedev-workshop',
          title: 'Game Development Workshop',
          issuer: 'CSTC ACADEMY',
          date: 'July 2024',
          badge: 'Workshop',
          image: '/Certs/Dan Denver De Leon Game Development Workshop (July 27-28) - Certificate of Participation.png',
          description: 'Completed intensive 2-day Game Development and interactive logic workshop.'
        },
        {
          id: 'data-vis-workshop',
          title: 'Data Visualization Workshop',
          issuer: 'CSTC ACADEMY',
          date: 'August 2024',
          badge: 'Workshop',
          image: '/Certs/Dan Denver M. De Leon Data Visualization Workshop (August 3) - Certificate of Participation.png',
          description: 'Completed Data Visualization and dynamic analytics dashboard workshop.'
        },
        {
          id: 'skl-accreditation',
          title: 'Technical Accreditation',
          issuer: 'SKL CREDENTIALS',
          date: '2024',
          badge: 'Verified',
          image: '/Certs/SKL24071817213107968671.png',
          description: 'Verified technical skill accreditation for software development and web design.'
        }
      ]
    },
    {
      name: 'ONLINE CERTIFICATIONS',
      certs: [
        {
          id: 'udemy-react-ai-chatbot',
          title: 'React.js AI Chatbot (ChatGPT, Gemini & DeepSeek)',
          issuer: 'UDEMY',
          date: 'Feb 28, 2025',
          badge: 'Udemy',
          image: '/Certs/UC-5e9a96e3-b674-4e79-8ad0-7a478fe9adae.jpg',
          verifyUrl: 'https://ude.my/UC-5e9a96e3-b674-4e79-8ad0-7a478fe9adae',
          description: 'Built an interactive React.js AI chatbot integrating ChatGPT, Google Gemini, and DeepSeek APIs.'
        },
        {
          id: 'udemy-aws-responsive',
          title: 'Build & Deploy Responsive Websites on AWS',
          issuer: 'UDEMY',
          date: 'March 19, 2026',
          badge: 'Udemy',
          image: '/Certs/UC-43d19dd0-79f1-476f-85c6-54d6812dfec6.jpg',
          verifyUrl: 'https://ude.my/UC-43d19dd0-79f1-476f-85c6-54d6812dfec6',
          description: '13.5-hour course covering building and deploying responsive web applications on AWS.'
        },
        {
          id: 'udemy-html-css-js',
          title: 'HTML, CSS, & JavaScript — Certification Course',
          issuer: 'UDEMY',
          date: 'Jan 6, 2025',
          badge: 'Udemy',
          image: '/Certs/UC-db1e87b6-9e27-457d-87ec-dc436a7ca8e8.jpg',
          verifyUrl: 'https://ude.my/UC-db1e87b6-9e27-457d-87ec-dc436a7ca8e8',
          description: 'Foundational certification in core HTML, CSS, and JavaScript web development.'
        },
        {
          id: 'udemy-bootstrap',
          title: 'HTML, CSS, & Bootstrap — Certification Course',
          issuer: 'UDEMY',
          date: 'Oct 2, 2023',
          badge: 'Udemy',
          image: '/Certs/UC-ddfad77d-a85e-46c9-86f8-47a94cf214b7.jpg',
          verifyUrl: 'https://ude.my/UC-ddfad77d-a85e-46c9-86f8-47a94cf214b7',
          description: '7-hour course on responsive layout design with HTML, CSS, and Bootstrap.'
        },
        {
          id: 'udemy-html-foundations',
          title: 'Learn HTML — For Beginners',
          issuer: 'UDEMY',
          date: 'Sept 28, 2023',
          badge: 'Udemy',
          image: '/Certs/UC-bdaf4a8a-ab88-4edb-8053-d9c2a52fadd4.jpg',
          verifyUrl: 'https://ude.my/UC-bdaf4a8a-ab88-4edb-8053-d9c2a52fadd4',
          description: 'Foundational HTML structure and semantic web markup course.'
        }
      ]
    }
  ];

  // Flatten all certs
  const allCerts = categories.flatMap(c => c.certs);

  // Top 5 balanced featured credentials (Claude Code in Action sits front-and-center at index 2)
  const featuredCerts = [
    'claude-academy-claude-code-101',
    'hackathon-1st',
    'claude-academy-claude-code-in-action',
    'udemy-react-ai-chatbot',
    'claude-academy-introduction-to-model-context-protocol'
  ].map(id => allCerts.find(c => c.id === id)).filter(Boolean);

  return (
    <section id="certifications" className="py-10">
      {/* Retro terminal breadcrumb on dedicated page */}
      {!isPreview && onNavigate && (
        <PageBreadcrumb
          route="certifications"
          meta={`${allCerts.length} credentials`}
          onBack={() => onNavigate('home')}
        />
      )}

      {/* Section Label Header */}
      <div className="mb-8">
        <div className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest flex items-center gap-2.5">
          <span><span className="text-accent">05</span> — certifications</span>
          <DotTrail />
        </div>
        <h2 className="font-dot text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content mt-1 leading-tight">
          {isPreview ? 'Certifications & Credentials' : 'Certifications & Education'}
        </h2>
        <p className="text-sm text-base-content/70 mt-1.5 font-sans">
          Credentials across AI engineering, full-stack development, IoT, and UI/UX — each verifiable at its source.
        </p>
      </div>

      <div className="space-y-10">
        {/* HOME PAGE ONLY: Landscape Fanned Card Deck with Parting Physics & Live Caption Bar */}
        {isPreview ? (
          <CertFanDeck
            certs={featuredCerts}
            onSelect={(cert) => setSelectedCertModal(cert)}
          />
        ) : (
          /* DEDICATED PAGE: Clean, Level Framed Certificate Grid */
          categories.map((catGroup, gIdx) => (
            <div key={gIdx} className="space-y-4">
              <h3 className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest px-1">
                {catGroup.name}
              </h3>

              <div
                onPointerMove={handleCertGridPointerMove}
                onPointerLeave={handleCertGridPointerLeave}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {catGroup.certs.map((cert) => (
                  <div
                    key={cert.id}
                    onClick={() => setSelectedCertModal(cert)}
                    className="stat-card card card-sm relative group cursor-pointer bg-base-100/85 border border-dotted border-base-300/85 hover:-translate-y-1 shadow-xs hover:shadow-lg transition-all duration-200 overflow-hidden"
                  >
                    <figure className="relative aspect-[4/3] bg-base-200/60 p-2.5 overflow-hidden border-b border-dotted border-base-300/70">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-contain rounded-md group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="btn btn-ink btn-xs font-mono text-[10px] gap-1 shadow-md rounded-lg">
                          <Eye size={12} />
                          Preview
                        </span>
                      </div>
                    </figure>
                    <div className="card-body gap-1.5 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-base-content/60 truncate">
                          {cert.issuer}
                        </span>
                        {cert.verifyUrl && (
                          <span className="badge badge-xs badge-soft font-mono text-[9px] text-accent border-accent/30">
                            Verified
                          </span>
                        )}
                      </div>
                      <h4 className="font-sans font-semibold text-sm text-base-content leading-snug line-clamp-2">
                        {cert.title}
                      </h4>
                      <span className="font-mono text-[10px] text-base-content/60">
                        {cert.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

        {/* Education Dark Ink Showcase Slab (Only on Dedicated Page) */}
        {!isPreview && (
          <div id="education" className="engineering-slab bg-neutral text-neutral-content rounded-2xl p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between border border-white/10 shadow-xl">
            <div className="slab-dots" aria-hidden="true" />
            <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-white/20 rounded-tl-xs" aria-hidden="true" />
            <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-white/20 rounded-tr-xs" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/20 rounded-bl-xs" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/20 rounded-br-xs" aria-hidden="true" />

            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-dotted border-white/15">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-[#ff6a3d]">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <span className="badge badge-outline border-white/25 text-white/90 font-mono text-[10px] uppercase tracking-widest">
                      Higher Education
                    </span>
                    <h3 className="font-dot font-extrabold text-lg sm:text-xl text-white tracking-tight mt-1 leading-snug">
                      {education.degree}
                    </h3>
                  </div>
                </div>
                <span className="font-mono text-xs text-white/75 flex items-center gap-1.5 shrink-0">
                  <Calendar size={12} className="text-[#ff6a3d]" />
                  {education.years}
                </span>
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-xs font-mono font-semibold text-white/95">
                  {education.institution}
                </p>
                <p className="text-xs text-neutral-content/75">
                  Location: {education.location}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-dotted border-white/15">
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/65 mb-2.5">
                  Core Competencies &amp; Specializations
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/85">
                  {education.courses.map((course, idx) => (
                    <li key={idx} className="flex items-center gap-2 bg-white/[0.06] border border-white/10 p-2.5 rounded-lg font-sans">
                      <CheckCircle2 size={13} className="text-[#ff6a3d] shrink-0" />
                      <span className="text-xs">{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative z-10 mt-5 pt-3.5 border-t border-dotted border-white/15 flex items-center justify-between text-xs font-mono">
              <span className="text-white/65">Degree Status</span>
              <span className="badge badge-outline border-white/20 text-white/90 badge-sm font-mono text-[10px]">Graduated 2025</span>
            </div>
          </div>
        )}
      </div>

      {/* Preview See More Button */}
      {isPreview && onNavigate && (
        <div className="mt-8 text-center sm:text-right">
          <button
            onClick={() => onNavigate('certifications')}
            className="btn btn-ink btn-sm font-mono text-xs gap-2 rounded-xl group"
          >
            <span>View All Certifications ({allCerts.length})</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* High-Res Certificate Preview Modal */}
      {selectedCertModal && (
        <dialog className="modal modal-open bg-black/70 backdrop-blur-sm z-50">
          <div className="modal-box max-w-3xl bg-base-100 border border-base-300 shadow-2xl p-6 relative rounded-2xl overflow-hidden">
            <div className="modal-dots" aria-hidden="true" />
            <span className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-base-content/20 rounded-tl-xs" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-base-content/20 rounded-br-xs" aria-hidden="true" />
            <button
              onClick={() => setSelectedCertModal(null)}
              className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 text-base-content/70 hover:text-base-content z-10 bg-base-100/80"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="space-y-4">
              {/* Modal Title & Header */}
              <div className="pr-8">
                <span className="badge badge-neutral font-mono text-[10px] uppercase mb-1">
                  {selectedCertModal.badge}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-base-content">
                  {selectedCertModal.title}
                </h3>
                <p className="text-xs font-mono text-base-content/70">
                  Issued by {selectedCertModal.issuer} • {selectedCertModal.date}
                </p>
              </div>

              {/* Full Image Preview Container */}
              <div className="rounded-xl overflow-hidden border border-base-300 bg-neutral/5 flex items-center justify-center max-h-[70vh]">
                <img
                  src={selectedCertModal.image}
                  alt={selectedCertModal.title}
                  className="max-h-[68vh] w-auto object-contain rounded-lg shadow-sm"
                />
              </div>

              <p className="text-sm leading-relaxed text-base-content/80">
                {selectedCertModal.description}
              </p>

              <div className="pt-3 border-t border-dotted border-base-300/80 flex items-center justify-between">
                <a
                  href={selectedCertModal.image}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-xs btn-outline font-mono text-[11px] gap-1"
                >
                  Open Original Image
                  <ExternalLink size={10} />
                </a>
                {selectedCertModal.verifyUrl && (
                  <a
                    href={selectedCertModal.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-xs btn-outline font-mono text-[11px] gap-1 ml-2 mr-auto"
                  >
                    Verify
                    <ExternalLink size={10} />
                  </a>
                )}
                <button
                  onClick={() => setSelectedCertModal(null)}
                  className="btn btn-sm btn-ink font-mono text-xs rounded-lg"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={() => setSelectedCertModal(null)}>close</button>
          </form>
        </dialog>
      )}
    </section>
  );
}
