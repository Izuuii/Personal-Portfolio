import { useState } from 'react';
import { ArrowRight, ExternalLink } from './Icons';
import ProjectModal from './ProjectModal';
import EngineIllustration from './EngineIllustration';
import Reveal from './Reveal';
import { DotTrail, PageBreadcrumb } from './SectionChrome';

export default function Projects({ isPreview = false, onNavigate }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const projects = [
    {
      id: 'skew-ai',
      title: 'SKEW - AI News Bias Analysis & Semantic Vector Search Engine',
      subtitle: 'Automated news ingestion & bias detection platform with 1536-dim vector embeddings, Supabase pgvector cosine search, and Next.js App Router.',
      longDescription: 'An automated news intelligence ecosystem that scrapes breaking articles via Oxylabs, parses DOM with Cheerio, performs multi-dimensional bias framing and sentiment analysis with OpenAI GPT-4o-mini & Vercel AI SDK, and indexes articles with 1536-dimensional vector embeddings into Supabase PostgreSQL for sub-second semantic similarity search.',
      category: 'AI & Systems',
      role: 'AI & Full Stack Engineer',
      date: '2026',
      stack: ['Next.js', 'TypeScript', 'Supabase', 'pgvector', 'Vercel AI SDK', 'OpenAI API', 'Cheerio', 'Oxylabs', 'Clerk'],
      highlights: [
        'Engineered automated hourly scraping pipeline with Cheerio and Oxylabs scheduler.',
        'Integrated Supabase pgvector with custom RPC cosine distance function for instant semantic article matching.',
        'Built structured LLM political framing and sentiment extraction engine with Zod schema validation.'
      ],
      featured: true,
      githubUrl: 'https://github.com/Izuuii/SKEW'
    },
    {
      id: 'indigo-app',
      title: 'Indigo App - Full Stack Ride-Hailing Platform',
      subtitle: 'Engineered real-time ride-hailing & dispatch telemetry across mobile apps and Web Admin portal using WebSockets & TanStack Query.',
      longDescription: 'Engineered during junior developer role at MK International Trading. Built end-to-end telemetry workflows across Rider App, Customer App, and Web Admin management interface using WebSockets and TanStack Query state caching.',
      category: 'Full Stack',
      role: 'Junior Full Stack Developer',
      date: 'July 2025 – Oct 2025',
      stack: ['React Native', 'React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Firebase', 'WebSockets', 'TanStack Query'],
      highlights: [
        'Architected real-time rider location tracking and dispatch telemetry using WebSockets.',
        'Engineered responsive Web Admin portal with live interactive map telemetry and user session management.',
        'Optimized client-side data fetching with TanStack Query caching and automated push notification flows.'
      ],
      featured: true,
      githubUrl: null,
      isPrivate: true
    },
    {
      id: 'bookhub',
      title: 'Bookhub - Production-grade University Library Management System',
      subtitle: 'Modern university library platform with Next.js 15, Turbopack, Radix UI primitives, React Hook Form, and Zod validation.',
      longDescription: 'A production-grade library management application built with Next.js 15 and React 19. Features comprehensive book borrowing workflows, role-based member management, accessible UI components powered by Radix UI and Tailwind CSS, and robust schema validation using Zod.',
      category: 'Full Stack',
      role: 'Full Stack Engineer',
      date: '2025',
      stack: ['Next.js 15', 'React 19', 'TypeScript', 'Turbopack', 'Tailwind CSS', 'Radix UI', 'Zod', 'React Hook Form'],
      highlights: [
        'Architected server-side rendered catalog and borrow-tracking workflows with Next.js 15 and Turbopack.',
        'Crafted accessible, reusable UI component library using Radix UI primitives and Tailwind CSS.',
        'Implemented end-to-end form state management and strict schema enforcement using React Hook Form and Zod.'
      ],
      featured: true,
      githubUrl: 'https://github.com/Izuuii/Bookhub---A-production-grade-University-Library-Management-System'
    },
    {
      id: 'acadflow',
      title: 'AcadFlow - Centralized DepEd School Forms & Analytics',
      subtitle: 'Automated reporting engine digitizing DepEd SF 1–SF 10 calculations & digital certificate generation for Castañas National High School.',
      longDescription: 'Team commission project designed to eliminate manual paper-based school form processing. Features automated DepEd SF 1 to SF 10 calculations, digital certificate issuance, and administrative analytics dashboards.',
      category: 'IoT & Capstone',
      role: 'Full Stack Developer',
      date: 'Jul – Dec 2025',
      stack: ['React.js', 'Tailwind CSS', 'DaisyUI', 'Laravel', 'MySQL', 'Zustand', 'Chart.js'],
      highlights: [
        'Built Excel exports for DepEd School Forms SF1–SF9 that match the official formats.',
        'Built certificate generation for students.',
        'Built the student dashboard, grades table, attendance cards, and achievements pages.'
      ],
      featured: true,
      githubUrl: null,
      isPrivate: true
    },
    {
      id: 'beemo-iot',
      title: 'BeeMo - IoT-Enabled Stingless Beehive Management System',
      subtitle: 'IoT-enabled web system for real-time hive temperature, humidity, and weight monitoring with descriptive analytics.',
      longDescription: 'An IoT-enabled web-based system designed to enhance and improve the honey production of stingless bees through continuous monitoring and regulating of parameters with Descriptive Analytics (CAPSTONE PROJECT).',
      category: 'IoT & Capstone',
      role: 'Lead Capstone & IoT Developer',
      date: '2024 – 2025',
      stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'PHP', 'Chart.js', 'Arduino'],
      highlights: [
        'Engineered IoT hardware sensor integrations using Arduino for real-time monitoring of beehive temperature, humidity, and weight metrics.',
        'Developed interactive descriptive analytics dashboards powered by Chart.js to optimize honey production conditions.',
        'Built a web-based management platform in PHP, Bootstrap, and JavaScript for beehive parameter tracking and automated threshold alerts.'
      ],
      featured: false,
      githubUrl: null,
      isPrivate: true
    },
    {
      id: 'farm-blog',
      title: 'FARM Blog - Asynchronous FastAPI & Python Backend',
      subtitle: 'Full-stack blog platform powered by Python 3.12, FastAPI async REST API, SQLAlchemy, aiosqlite, and ImageKit.io.',
      longDescription: 'A high-performance blog platform built using the FARM stack (FastAPI, React, MongoDB/SQLite). Employs Python 3.12 with uv package management, aiosqlite async ORM querying, robust JWT authentication via fastapi-users, and cloud media delivery through ImageKit.io.',
      category: 'Full Stack',
      role: 'Backend / Python Developer',
      date: '2025 – 2026',
      stack: ['Python 3.12', 'FastAPI', 'SQLAlchemy', 'aiosqlite', 'FastAPI-Users', 'ImageKit.io', 'Uvicorn'],
      highlights: [
        'Engineered asynchronous REST API endpoints leveraging FastAPI and Python 3.12 with uv package manager.',
        'Configured async database layer with SQLAlchemy and aiosqlite for non-blocking database queries.',
        'Integrated ImageKit.io SDK for automated image optimization, transformations, and cloud hosting.'
      ],
      featured: false,
      githubUrl: 'https://github.com/Izuuii/FARM-BLOG-APP'
    },
    {
      id: 'contentcraft',
      title: 'ContentCraft - Scalable MERN Blog Application',
      subtitle: 'Full-stack MERN blog platform with user authentication (bcrypt & JWT), complete CRUD features, and AWS S3 image storage.',
      longDescription: 'A full-stack blog application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Features user authentication (bcrypt & JWT) and complete CRUD functionality, allowing users to create, read, update, and delete blog posts. Includes AWS S3 integration for uploading and displaying blog post images.',
      category: 'Full Stack',
      role: 'Full Stack MERN Developer',
      date: '2024 – 2025',
      stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AWS S3', 'Tailwind CSS', 'JWT', 'bcrypt'],
      highlights: [
        'Engineered complete CRUD operations allowing users to create, read, update, and delete blog posts.',
        'Integrated AWS S3 cloud storage for high-availability uploading and serving of blog post media assets.',
        'Implemented secure authentication and user authorization using bcrypt password hashing and JSON Web Tokens (JWT).'
      ],
      featured: false,
      githubUrl: 'https://github.com/Izuuii/ContentCraft---A-Scalable-Blog-Application-MERN-AWS-S3-'
    },
    {
      id: 'velvet-pour',
      title: 'Velvet Pour - GSAP Interactive Mixology Showcase',
      subtitle: 'High-aesthetic creative web experience showcasing advanced GSAP 3 scroll-triggered animations and fluid micro-interactions.',
      longDescription: 'A creative frontend demonstration highlighting modern animation craft. Built with React 19, Vite, and GSAP (@gsap/react), featuring synchronized scroll-driven bottle reveals, staggered typography entrances, and physics-inspired ease curves.',
      category: 'Front-End',
      role: 'Creative Frontend Developer',
      date: '2025',
      stack: ['React 19', 'GSAP 3', '@gsap/react', 'Tailwind CSS', 'Vite', 'JavaScript'],
      highlights: [
        'Designed bespoke timeline choreographies and scroll-triggered animations using GSAP 3 and @gsap/react.',
        'Achieved 60fps smooth animations with hardware-accelerated transform matrix calculations.',
        'Implemented responsive typography and fluid layouts adapting seamlessly across desktop and mobile screens.'
      ],
      featured: false,
      githubUrl: 'https://github.com/Izuuii/gsap_cocktails'
    },
    {
      id: 'ai-chatbot',
      title: 'Multi-Model AI Chatbot (ChatGPT, Gemini, DeepSeek)',
      subtitle: 'Interactive web AI-powered chatbot integrating ChatGPT, Gemini, and DeepSeek models for dynamic, intelligent conversations.',
      longDescription: 'An interactive web AI-powered chatbot that integrates AI models (ChatGPT, Gemini, DeepSeek) to provide dynamic and intelligent conversations within a unified, responsive interface.',
      category: 'AI & Systems',
      role: 'Frontend & AI Engineer',
      date: '2024 – 2025',
      stack: ['React.js', 'Tailwind CSS', 'OpenAI API', 'Google Gemini API', 'DeepSeek API', 'JavaScript'],
      highlights: [
        'Integrated multiple AI model provider APIs (ChatGPT, Gemini, DeepSeek) into a unified dynamic conversation engine.',
        'Engineered real-time chat response handling with dynamic prompt controls and model switching.',
        'Styled custom dark/light UI themes and fluid chat component micro-interactions using Tailwind CSS.'
      ],
      featured: false,
      githubUrl: 'https://github.com/Izuuii/react_ai-chatbot'
    },
    {
      id: 'legacy-global-portal',
      title: 'LegacyGlobal - Multi-Role B2B Project Portal',
      subtitle: 'Portal connecting Legacy Global admins, clients, and tri-party partners: projects, proposals, contracts, KYC, invoices, and reports.',
      longDescription: 'A B2B portal for Legacy Global S.A. that matches tri-party partners (legal and engineering firms) with clients. Each role has its own workspace: admins manage matching and execution, clients review proposals and sign contracts, and partners submit projects. Includes real-time updates over Socket.io, automated emails at every contract step, KYC document management, multi-role invoicing, and downloadable PDF reports.',
      category: 'Commissions',
      role: 'Full Stack Developer (top contributor)',
      date: 'Dec 2025 – Feb 2026',
      stack: ['React', 'TypeScript', 'TanStack Query', 'Radix UI', 'Tailwind CSS', 'Express', 'MongoDB', 'Socket.io', 'Redis', 'AWS S3', 'GitHub Actions'],
      highlights: [
        'Built role-specific workspaces for Admin, Client, and Tri-party users, with bulk approve and reject actions.',
        'Built the project, proposal, and contract flow, with emails when a contract is sent, signed, requested, or declined.',
        'Implemented multi-role invoicing, a project progress timeline, and downloadable PDF reports.',
        'Set up staging CI/CD with GitHub Actions, PM2, and nginx, and wrote the deployment guide.'
      ],
      featured: true,
      githubUrl: 'https://github.com/Legacy-Globalsa/LegacyGlobalsa-Frontend',
      isPrivate: true
    },
    {
      id: 'lggm-finance',
      title: 'LGGM - Personal Finance PWA',
      subtitle: 'Installable finance tracker for transactions, money accounts, obligations, and monthly budgets, secured with Supabase Row Level Security.',
      longDescription: 'A progressive web app for tracking transactions, money accounts, obligations, and monthly budgets, with charts and an audit log. Data lives in Supabase with Row Level Security policies, behind an Express API hardened with Helmet, rate limiting, and request validation. Deployed with GitHub Actions.',
      category: 'Full Stack',
      role: 'Full Stack Developer (built nearly all of it)',
      date: 'Apr – May 2026',
      stack: ['React', 'TypeScript', 'TanStack Query', 'Supabase', 'Zod', 'React Hook Form', 'Recharts', 'PWA', 'Express', 'GitHub Actions'],
      highlights: [
        'Designed the Supabase schema with Row Level Security policies and an audit log.',
        'Built transaction and money-account editing with validated forms (React Hook Form and Zod).',
        'Made it installable as a PWA, with auto-refresh and charts built in Recharts.'
      ],
      featured: false,
      githubUrl: 'https://github.com/Legacy-Globalsa/LGGM-Frontend',
      liveUrl: 'https://lggm.vercel.app'
    },
    {
      id: 'legashop-api',
      title: 'LegaShop - Marketplace REST API',
      subtitle: 'Django REST Framework backend for a multi-vendor marketplace: accounts, orders, vendors, reviews, and delivery estimates.',
      longDescription: 'The backend API for the LegaShop marketplace, built with Django REST Framework, JWT authentication, PostgreSQL, and Cloudinary for images.',
      category: 'Commissions',
      role: 'Backend Developer',
      date: 'Apr – May 2026',
      stack: ['Python', 'Django REST Framework', 'JWT', 'PostgreSQL', 'Cloudinary'],
      highlights: [
        'Built user account and address management, and order management that restores stock when an order is cancelled.',
        'Built vendor features, reviews, and dashboards.',
        'Added maps and delivery-time estimates.'
      ],
      featured: false,
      githubUrl: null,
      isPrivate: true
    },
    {
      id: 'legacy-business-websites',
      title: '18 Business Websites for Legacy Global S.A. & Subsidiaries',
      subtitle: 'Corporate and brand websites for the Legacy Global group: 15 live on Vercel, plus multilingual (EN/AR/VI) corporate sites.',
      longDescription: 'Over Nov 2025 – May 2026 I built and shipped 18 business websites for Legacy Global S.A. and its subsidiary brands: construction, logistics, fitness, oil, real estate, tech, creative services, and more. They include the multilingual Legacy Global and Oasis360 corporate sites (English, Arabic, Vietnamese) with animated backgrounds, a booking page, and Docker/nginx deployment, plus 16 subsidiary brand sites deployed on Vercel. A few started as Lovable-generated scaffolds that I customized and deployed.',
      category: 'Commissions',
      role: 'Frontend Developer',
      date: 'Nov 2025 – May 2026',
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Three.js / OGL', 'i18next', 'Docker', 'nginx', 'Vercel'],
      highlights: [
        'Shipped 18 business websites across the Legacy Global group; 15 are live on Vercel (links below).',
        'Built the Legacy Global and Oasis360 corporate sites in English, Arabic, and Vietnamese (i18next), with animated backgrounds and a booking page.',
        'Containerized the corporate sites with Docker and nginx, and set up Vercel deployments for the subsidiary sites.',
        'Kept every site responsive across desktop, tablet, and mobile.'
      ],
      links: [
        { label: 'LegaBuild', url: 'https://lega-build.vercel.app' },
        { label: 'LegaCreativ', url: 'https://legacreativ.vercel.app' },
        { label: 'LegaDeal', url: 'https://legadeal.vercel.app' },
        { label: 'LegaExpress', url: 'https://legaexpress.vercel.app' },
        { label: 'LegaFab', url: 'https://legafab.vercel.app' },
        { label: 'LegaFit', url: 'https://legafit.vercel.app' },
        { label: 'LegaForce', url: 'https://legaforce-ten.vercel.app' },
        { label: 'LegaHub', url: 'https://lega-hub.vercel.app' },
        { label: 'LegaLand', url: 'https://legaland.vercel.app' },
        { label: 'LegaOil', url: 'https://legaoil.vercel.app' },
        { label: 'LegaServ', url: 'https://legaserv.vercel.app' },
        { label: 'LegaWorkx', url: 'https://lega-workx.vercel.app' },
        { label: 'LegaTech', url: 'https://legatech-lemon.vercel.app' },
        { label: 'LegaLink', url: 'https://legalink-mu.vercel.app' },
        { label: 'Oriental Metals', url: 'https://oriental-metals-connect.vercel.app' }
      ],
      featured: false,
      githubUrl: null,
      isPrivate: true
    },
    {
      id: 'appliloan',
      title: 'AppliLoan - Cooperative Appliance Loan Management System',
      subtitle: 'Web-Based Information Management & Descriptive Analytics System for Sariaya Multi-Purpose Cooperative.',
      longDescription: 'AppliLoan improves cooperative operations by handling appliance loan applications and client records while incorporating descriptive analytics capabilities for administrators to gain actionable insights.',
      category: 'Commissions',
      role: 'Lead Developer (Freelance)',
      date: 'Jul – Nov 2025',
      stack: ['React.js', 'Tailwind CSS', 'DaisyUI', 'Laravel', 'MySQL', 'Zustand'],
      highlights: [
        'Built loan applications, payment integration, and interest calculations (5% per term, capped at 25%).',
        'Added OTP sign-up and password reset, plus automated emails for approvals, due-soon, and past-due payments.',
        'Built QR and barcode scanning for clerks, member dividends, and analytics dashboards for administrators.',
        'Built the Laravel REST API and deployed the system.'
      ],
      featured: false,
      githubUrl: 'https://github.com/Izuuii/AppliLoan',
      isPrivate: true
    },
    {
      id: 'movie-app',
      title: 'Watchbase - A Production-grade React Native Movie Database',
      subtitle: 'Mobile movie browsing app built with React Native, NativeWind, Appwrite backend, and TMDB API integration.',
      longDescription: 'A cross-platform mobile application built with React Native and NativeWind. Features TMDB API integration for browsing trending movies, Appwrite user authentication, and bookmarking favorite titles.',
      category: 'Mobile App',
      role: 'Mobile / React Native Developer',
      date: '2024 – 2025',
      stack: ['React Native', 'NativeWind', 'Appwrite', 'TMDB API', 'JavaScript'],
      highlights: [
        'Developed cross-platform mobile app using React Native and NativeWind styling.',
        'Integrated TMDB REST API to display real-time movie categories, ratings, and trailers.',
        'Implemented Appwrite backend for user authentication, session persistence, and saving favorites.'
      ],
      featured: false,
      githubUrl: 'https://github.com/Izuuii/Watchbase---A-Production-grade-React-Native-Movie-Database'
    },
    {
      id: 'pitch-tents-clone',
      title: 'PitchTents Outdoor Gear & Rental E-Commerce',
      subtitle: 'Modern frontend e-commerce platform for outdoor gear rentals with interactive booking calendars and gear filter matrix.',
      longDescription: 'A sleek, high-aesthetic e-commerce web application featuring equipment rental booking date selection, dynamic inventory search, interactive shopping cart, and smooth responsive UI micro-interactions.',
      category: 'Front-End',
      role: 'Frontend Engineer',
      date: '2024',
      stack: ['React.js', 'Tailwind CSS', 'DaisyUI', 'Zustand', 'Vite'],
      highlights: [
        'Built fluid rental booking calendar date pickers and dynamic price calculation state flows.',
        'Implemented rich micro-animations using DaisyUI and Tailwind CSS design tokens.',
        'Structured modular client-side state management with Zustand.'
      ],
      featured: false,
      githubUrl: 'https://github.com/Izuuii/pitch-clone'
    },
  ];

  const categories = ['All', 'AI & Systems', 'Full Stack', 'Front-End', 'IoT & Capstone', 'Commissions', 'Mobile App'];

  const displayedProjects = isPreview
    ? projects.filter(p => p.featured)
    : (selectedFilter === 'All' ? projects : projects.filter(p => p.category === selectedFilter));

  return (
    <section id="projects" className="py-10">
      {/* Retro terminal breadcrumb on dedicated page */}
      {!isPreview && onNavigate && (
        <PageBreadcrumb
          route="projects"
          meta={`${projects.length} works`}
          onBack={() => onNavigate('home')}
        />
      )}

      {/* Section Header */}
      <div className="flex flex-col gap-5 mb-8">
        <div>
          <div className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest flex items-center gap-2.5">
            <span><span className="text-accent">01</span> — projects &amp; engineering craft</span>
            <DotTrail />
          </div>
          <h2 className="font-dot text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content mt-1 leading-tight">
            {isPreview ? 'Featured Projects' : 'All Projects & Works'}
          </h2>
        </div>

        {/* Tactile mechanical keycap filters with per-category counts */}
        {!isPreview && (
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
              const active = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(cat)}
                  className={`keycap-sm inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] cursor-pointer select-none ${
                    active
                      ? 'is-active-key bg-base-content text-base-100 border-base-content font-semibold'
                      : 'bg-base-100/90 text-base-content/75 border-base-300/80 hover:border-accent hover:text-accent'
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />}
                  <span>{cat}</span>
                  <span className={`text-[10px] ${active ? 'text-base-100/70' : 'text-base-content/45'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Projects List View */}
      <div className="divide-y divide-dotted divide-base-300/80">
        {displayedProjects.map((project) => (
          <Reveal key={project.id}>
          <div
            onClick={() => setActiveModalProject(project)}
            className="relative group py-5 px-3 sm:px-4 rounded-xl hover:bg-base-200/40 transition-all duration-200 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden"
          >
            <span className="row-bar" aria-hidden="true" />

            {/* Left Details Column */}
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-base-content tracking-tight">
                  {project.title}
                </h3>
                <span className="badge badge-neutral font-mono text-[9px] uppercase tracking-wider">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="badge badge-ghost font-mono text-[9px] uppercase tracking-wider text-base-content/70">
                    Featured
                  </span>
                )}
              </div>

              <p className="text-sm text-base-content/75 leading-relaxed font-sans line-clamp-2">
                {project.subtitle}
              </p>

              {/* Tech Stack Pills (capped on row for visual clarity; full stack in modal) */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.slice(0, 5).map((tech, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[11px] text-base-content/75 bg-base-200/80 px-2 py-0.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 5 && (
                  <span className="font-mono text-[11px] text-base-content/60 bg-base-200/50 px-2 py-0.5 rounded-md">
                    +{project.stack.length - 5}
                  </span>
                )}
              </div>
            </div>

            {/* Right Meta & CTA Column */}
            <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 font-mono text-xs pt-2 md:pt-0 border-t md:border-t-0 border-base-300/30">
              <div className="text-left md:text-right">
                <div className="text-[11px] font-semibold text-base-content/80">
                  {project.role}
                </div>
                <div className="text-[10px] text-base-content/70 uppercase tracking-wider">
                  {project.date}
                </div>
              </div>

              <button className="btn btn-ink btn-xs font-mono text-[11px] gap-1 group-hover:translate-x-0.5 transition-transform rounded-lg">
                <span>Details</span>
                <ExternalLink size={11} />
              </button>
            </div>
          </div>
          </Reveal>
        ))}
      </div>

      {/* High-Contrast Dark Ink Engineering Showcase Slab */}
      <div className="engineering-slab mt-8 mb-6 rounded-2xl overflow-hidden bg-neutral text-neutral-content border border-white/10 shadow-xl p-5 sm:p-7 relative group">
        {/* Subtle halftone dot texture & restrained architectural corner ticks */}
        <div className="slab-dots" aria-hidden="true" />
        <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-white/20 rounded-tl-xs" aria-hidden="true" />
        <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-white/20 rounded-tr-xs" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/20 rounded-bl-xs" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/20 rounded-br-xs" aria-hidden="true" />

        <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 relative">
          {/* Seamless Floating Blueprint Engine (no inner box container) */}
          <div className="w-full md:w-[46%] shrink-0">
            <EngineIllustration alt="Two hands assembling a machine from blocks labelled Agent, Engine, Core, Tools, APIs, Services, Data Flow and Connectors" />
          </div>

          {/* Architecture & Engineering Process Banner Description */}
          <div className="space-y-3.5 font-sans">
            <span className="badge badge-outline border-dotted border-white/30 text-white/90 font-mono text-[10px] uppercase tracking-widest">
              Agentic Engineering &amp; Craft
            </span>
            <h3 className="font-dot text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              How I Engineer with Agents &amp; Skills
            </h3>
            <p className="text-sm text-neutral-content/80 leading-relaxed font-sans">
              I use AI coding agents every day, with rules around them. I write <span className="font-semibold text-white">modular agent skills</span> (<code className="text-[#ff6a3d] font-mono text-xs bg-white/10 border border-dotted border-white/20 px-1.5 py-0.5 rounded">.agents/skills</code>) and connect tools through <span className="font-semibold text-white">MCP</span>, so agents like <span className="font-semibold text-white">Claude, Cursor, and Antigravity</span> follow each project's patterns. Tests, automated checks, and human review decide what gets merged.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[10px] text-white/85">
              <span className="bg-white/[0.06] px-2.5 py-1 rounded-md border border-dotted border-white/20 font-semibold hover:border-[#ff6a3d] hover:text-white transition-colors">MODULAR AGENT SKILLS</span>
              <span className="bg-white/[0.06] px-2.5 py-1 rounded-md border border-dotted border-white/20 font-semibold hover:border-[#ff6a3d] hover:text-white transition-colors">AGENTIC WORKFLOWS</span>
              <span className="bg-white/[0.06] px-2.5 py-1 rounded-md border border-dotted border-white/20 font-semibold hover:border-[#ff6a3d] hover:text-white transition-colors">MCP TOOL CALLING</span>
              <span className="bg-white/[0.06] px-2.5 py-1 rounded-md border border-dotted border-white/20 font-semibold hover:border-[#ff6a3d] hover:text-white transition-colors">STATE CACHING</span>
              <span className="bg-white/[0.06] px-2.5 py-1 rounded-md border border-dotted border-white/20 font-semibold hover:border-[#ff6a3d] hover:text-white transition-colors">REST &amp; WEBSOCKET APIS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Preview See More Button */}
      {isPreview && onNavigate && (
        <div className="mt-8 text-center sm:text-right">
          <button
            onClick={() => onNavigate('projects')}
            className="btn btn-ink btn-sm font-mono text-xs gap-2 rounded-xl group"
          >
            <span>View All Works ({projects.length})</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* Project Detail Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
