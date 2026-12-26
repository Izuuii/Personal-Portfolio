import { useState } from 'react';
import { 
  GraduationCap, 
  Calendar, 
  CheckCircle2, 
  ExternalLink, 
  X, 
  ArrowLeft, 
  ArrowRight,
  Eye
} from 'lucide-react';
import BounceCards from './BounceCards';

export default function CertificationsEducation({ isPreview = false, onNavigate }) {
  const [selectedCertModal, setSelectedCertModal] = useState(null);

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
          rotation: '-rotate-1',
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
          rotation: 'rotate-1',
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
          rotation: '-rotate-2',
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
          rotation: '-rotate-2',
          image: '/Certs/Hackathon1st_Dan Denver M. De Leon (1).png',
          description: 'Awarded 1st Place Champion for outstanding full-stack web application design and execution during competitive hackathon.'
        },
        {
          id: 'quizbee-champion',
          title: 'IT Quiz Bee Champion',
          issuer: 'COMPUTER STUDIES',
          date: '2024',
          badge: 'Champion',
          rotation: 'rotate-2',
          image: '/Certs/IT_Quiz_Bee_Champion_Dan Denver M. De Leon (1).png',
          description: 'First Place Champion in annual IT & Computer Science Quiz Bee competition.'
        },
        {
          id: 'cert-dan-denver',
          title: 'Full-Stack Web Engineering Certificate',
          issuer: 'DAN DENVER CREDENTIALS',
          date: '2024',
          badge: 'Verified',
          rotation: '-rotate-1',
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
          rotation: 'rotate-1',
          image: '/Certs/Certificate of Participation_EliteDevs_DELEON (1).png',
          description: 'Recognized for active participation and software contribution in EliteDevs technical summit.'
        },
        {
          id: 'gamedev-workshop',
          title: 'Game Development Workshop',
          issuer: 'CSTC ACADEMY',
          date: 'July 2024',
          badge: 'Workshop',
          rotation: '-rotate-2',
          image: '/Certs/Dan Denver De Leon Game Development Workshop (July 27-28) - Certificate of Participation.png',
          description: 'Completed intensive 2-day Game Development and interactive logic workshop.'
        },
        {
          id: 'data-vis-workshop',
          title: 'Data Visualization Workshop',
          issuer: 'CSTC ACADEMY',
          date: 'August 2024',
          badge: 'Workshop',
          rotation: 'rotate-2',
          image: '/Certs/Dan Denver M. De Leon Data Visualization Workshop (August 3) - Certificate of Participation.png',
          description: 'Completed Data Visualization and dynamic analytics dashboard workshop.'
        },
        {
          id: 'skl-accreditation',
          title: 'Technical Accreditation',
          issuer: 'SKL CREDENTIALS',
          date: '2024',
          badge: 'Verified',
          rotation: '-rotate-1',
          image: '/Certs/SKL24071817213107968671.png',
          description: 'Verified technical skill accreditation for software development and web design.'
        }
      ]
    },
    {
      name: 'ONLINE CERTIFICATIONS',
      certs: [
        {
          id: 'udemy-react-fullstack',
          title: 'Full-Stack Web Development',
          issuer: 'UDEMY ACADEMY',
          date: '2024',
          badge: 'Udemy',
          rotation: '-rotate-1',
          image: '/Certs/UC-bdaf4a8a-ab88-4edb-8053-d9c2a52fadd4.jpg',
          description: 'Completed complete Full-Stack Web Development Bootcamp covering React, Node.js, Express, and MongoDB.'
        },
        {
          id: 'udemy-react-frontend',
          title: 'React & Modern Frontend',
          issuer: 'UDEMY ACADEMY',
          date: '2024',
          badge: 'Udemy',
          rotation: 'rotate-2',
          image: '/Certs/UC-43d19dd0-79f1-476f-85c6-54d6812dfec6.jpg',
          description: 'Certified in modern React.js state management, hooks, and responsive UI design.'
        },
        {
          id: 'udemy-javascript-mastery',
          title: 'JavaScript ES6+ Masterclass',
          issuer: 'UDEMY ACADEMY',
          date: '2024',
          badge: 'Udemy',
          rotation: '-rotate-2',
          image: '/Certs/UC-5e9a96e3-b674-4e79-8ad0-7a478fe9adae.jpg',
          description: 'Mastery certification in JavaScript ES6+, asynchronous programming, and DOM manipulation.'
        },
        {
          id: 'udemy-rest-api',
          title: 'REST API & Node.js',
          issuer: 'UDEMY ACADEMY',
          date: '2024',
          badge: 'Udemy',
          rotation: 'rotate-1',
          image: '/Certs/UC-db1e87b6-9e27-457d-87ec-dc436a7ca8e8.jpg',
          description: 'Certified in RESTful web API construction, Node.js backend services, and database integration.'
        },
        {
          id: 'udemy-uiux-tailwind',
          title: 'UI/UX & Tailwind CSS',
          issuer: 'UDEMY ACADEMY',
          date: '2024',
          badge: 'Udemy',
          rotation: '-rotate-1',
          image: '/Certs/UC-ddfad77d-a85e-46c9-86f8-47a94cf214b7.jpg',
          description: 'Certification in responsive UI design principles, layout hierarchy, and Tailwind CSS.'
        }
      ]
    }
  ];

  // Flatten all certs
  const allCerts = categories.flatMap(c => c.certs);

  // Top 5 certificates for BounceCards display on Home page (spotlights newest Claude Academy certs + honors)
  const bounceCerts = [
    'claude-academy-claude-code-in-action',
    'hackathon-1st',
    'claude-academy-introduction-to-model-context-protocol',
    'quizbee-champion',
    'udemy-react-fullstack'
  ].map(id => allCerts.find(c => c.id === id));

  const bounceImages = bounceCerts.map(c => c.image);

  const transformStyles = [
    "rotate(7deg) translate(-260px, 0px)",
    "rotate(-3deg) translate(-130px, -10px)",
    "rotate(0deg) translate(0px, -18px)",
    "rotate(4deg) translate(130px, -10px)",
    "rotate(-7deg) translate(260px, 0px)"
  ];

  return (
    <section id="certifications" className="py-10">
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
          <span><span className="text-accent">05</span> — certifications</span>
          <span className="h-0.5 w-6 bg-accent inline-block" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content font-sans mt-1">
          {isPreview ? 'Certifications & Credentials' : 'Certifications & Education'}
        </h2>
        <p className="text-sm text-base-content/70 mt-1.5 font-sans">
          Credentials across AI engineering, full-stack development, IoT, and UI/UX — each verifiable at its source.
        </p>
      </div>

      <div className="space-y-10">
        {/* HOME PAGE ONLY: React Bits Centered BounceCards Display (No Dark Container Boxes) */}
        {isPreview ? (
          <div className="py-6 flex flex-col items-center justify-center overflow-visible">
            <BounceCards
              className="custom-bounceCards"
              images={bounceImages}
              containerWidth={800}
              containerHeight={340}
              animationDelay={0.2}
              animationStagger={0.08}
              easeType="elastic.out(1, 0.5)"
              transformStyles={transformStyles}
              enableHover={true}
              onCardClick={(idx) => setSelectedCertModal(bounceCerts[idx])}
            />
          </div>
        ) : (
          /* DEDICATED PAGE: Clean, Level Framed Certificate Grid */
          categories.map((catGroup, gIdx) => (
            <div key={gIdx} className="space-y-4">
              <h3 className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest px-1">
                {catGroup.name}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {catGroup.certs.map((cert) => (
                  <div
                    key={cert.id}
                    onClick={() => setSelectedCertModal(cert)}
                    className="card card-sm group cursor-pointer bg-base-100/85 border border-base-300/60 hover:border-accent/60 hover:-translate-y-1 shadow-xs hover:shadow-lg transition-all duration-200 overflow-hidden"
                  >
                    <figure className="relative aspect-[4/3] bg-base-200/60 p-2.5 overflow-hidden border-b border-base-300/40">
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

        {/* Education Block Below (Only on Dedicated Page) */}
        {!isPreview && (
          <div id="education" className="bg-base-200/40 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-base-300/40">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-neutral text-neutral-content">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <span className="badge badge-neutral font-mono text-[10px] uppercase">Higher Education</span>
                    <h3 className="font-bold text-base text-base-content tracking-tight mt-0.5">
                      {education.degree}
                    </h3>
                  </div>
                </div>
                <span className="font-mono text-xs text-base-content/70 flex items-center gap-1">
                  <Calendar size={12} />
                  {education.years}
                </span>
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-xs font-mono font-semibold text-base-content/90">
                  {education.institution}
                </p>
                <p className="text-xs text-base-content/70">
                  Location: {education.location}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-base-300/40">
                <p className="text-[11px] font-mono uppercase tracking-wider text-base-content/70 mb-2">
                  Core Competencies & Specializations
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-base-content/80">
                  {education.courses.map((course, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 bg-base-100/60 p-2 rounded-md font-sans">
                      <CheckCircle2 size={12} className="text-accent shrink-0" />
                      <span className="text-[11px]">{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-base-300/40 flex items-center justify-between text-xs font-mono">
              <span className="text-base-content/70">Degree Status</span>
              <span className="badge badge-ghost badge-sm font-mono text-[10px]">Graduated 2025</span>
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
          <div className="modal-box max-w-3xl bg-base-100 shadow-2xl p-6 relative rounded-2xl">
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

              <div className="pt-3 border-t border-base-200 flex items-center justify-between">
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
