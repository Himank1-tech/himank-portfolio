import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Copy, 
  Check, 
  ExternalLink, 
  Play, 
  Terminal, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  TrendingUp, 
  Award, 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  ArrowUpRight,
  Code2,
  Sparkles,
  ChevronRight,
  ChevronDown,
  MapPin,
  Send,
  FileText,
  Activity,
  Server,
  Database,
  Radio,
  Eye,
  Download
} from 'lucide-react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTerminalTab, setActiveTerminalTab] = useState('yatralekha');
  const [expandedArchitecture, setExpandedArchitecture] = useState(null);

  const copyEmail = () => {
    navigator.clipboard.writeText('himankbatra2005@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const toggleArchitecture = (id) => {
    setExpandedArchitecture(expandedArchitecture === id ? null : id);
  };

  const categories = ['All', 'Distributed Systems & Cloud', 'Agentic AI & Computer Vision', 'Quantitative FinTech'];

  const projects = [
    {
      id: 'yatralekha',
      title: 'YatraLekha',
      category: 'Distributed Systems & Cloud',
      badge: 'Transport OS & Freight Marketplace',
      tagline: 'Multi-tenant commercial transport operating system with real-time freight load dispatching and offline-first PWA sync.',
      stack: ['Next.js', 'React 18', 'Node.js', 'Neon PostgreSQL', 'AWS S3', 'Server-Sent Events (SSE)', 'Google Gemini AI', 'PWA'],
      highlights: [
        'Real-time Server-Sent Events (SSE) freight load board delivering sub-100ms dispatch synchronization across thousands of concurrent truckers.',
        'Offline-first Service Worker PWA with vector clock conflict resolution, allowing drivers to log expenses and deliveries in highway dead-zones.',
        'PIN-secured RTO statutory compliance vault with AWS S3 presigned URLs, offloading high-bandwidth document transfers entirely from Node.js RAM.',
        'Embedded Google Gemini AI copilot for contextual route risk triage, diesel consumption forecasting, and freight billing dispute analysis.'
      ],
      metrics: [
        { label: 'Dispatch Push Latency', val: '<100ms' },
        { label: 'Cloud Architecture', val: 'Neon Serverless + S3' },
        { label: 'Offline Resilience', val: '100% PWA Sync' }
      ],
      deepArchitecture: {
        problem: 'Highway freight brokers charge 15% commissions while drivers lose cell connectivity on remote transit corridors (NH-53), causing unverified paper permits and delayed payments.',
        solution: 'Engineered a unidirectional SSE stream for live load broadcasts over HTTP/2, client-side IndexedDB caching for offline sync, and AWS S3 presigned URLs with 4-digit PIN authentication for instantaneous on-road RTO verification.',
        tradeoff: 'Selected SSE over WebSockets because 99% of freight load board traffic is server-to-client push; SSE auto-reconnects natively with Last-Event-ID across cell towers and uses 1/10th the idle server memory of full-duplex WebSockets.'
      },
      liveUrl: 'https://web-phi-plum-44.vercel.app/',
      githubUrl: 'https://github.com/Himank1-tech/yatralekha',
      videoUrl: 'https://youtu.be/ovIi3qBQy6Q',
      accentGlow: 'from-cyan-500/20 to-cyan-500/5',
      borderColor: 'group-hover:border-cyan-500/50',
      badgeStyle: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
    },
    {
      id: 'aegissoc',
      title: 'Aegis SOC',
      category: 'Agentic AI & Computer Vision',
      badge: 'Multi-Vector Threat Detection',
      tagline: 'Deep learning pre-download malware triage pipeline transforming raw binary byte streams into 2D Markovian spatial textures.',
      stack: ['FastAPI', 'PyTorch', 'ResNet-50', 'Grad-CAM', 'Gmail API', 'WhatsApp QR Ingestion', 'Vercel', 'Python'],
      highlights: [
        'Pre-download malware triage pipeline inspecting PE binaries (.exe, .dll) and media payloads before client filesystem execution.',
        'Nataraj spatial byte-mapping converting raw uncompressed executable bytes into 2D grayscale textures for deep convolutional pattern analysis.',
        'Fine-tuned ResNet-50 architecture classifying 25 distinct malware families with 94%+ detection accuracy on holdout benchmarks.',
        'Visual explainability powered by Grad-CAM neural attention heatmaps, providing security analysts with verifiable audit trails.'
      ],
      metrics: [
        { label: 'Detection Accuracy', val: '94%+' },
        { label: 'Malware Families', val: '25 Classes' },
        { label: 'Visual Auditing', val: 'Grad-CAM Heatmaps' }
      ],
      deepArchitecture: {
        problem: 'Traditional signature-based antivirus scanners fail on zero-day polymorphic and packed malware, while dynamic sandboxing causes 5-minute execution delays.',
        solution: 'Built a spatial representation pipeline using Nataraj byte-to-image conversion, fine-tuned a pre-trained ResNet-50 with frozen feature layers, and derived mathematical Grad-CAM heatmaps filtered via ReLU to localize malicious bytecode sections.',
        tradeoff: 'Enforced Nearest-Neighbor interpolation when resizing binary images to 224x224, preventing bilinear or bicubic algorithms from blurring discrete opcode boundaries and destroying model classification fidelity.'
      },
      liveUrl: 'https://aegis-soc-security.vercel.app/',
      githubUrl: 'https://github.com/Himank1-tech/threat-detection-ui',
      videoUrl: 'https://youtu.be/bH-n4xYR4Z4',
      accentGlow: 'from-indigo-500/25 to-indigo-500/5',
      borderColor: 'group-hover:border-indigo-500/50',
      badgeStyle: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      id: 'quantumfloor',
      title: 'QuantumFloor Pro',
      category: 'Quantitative FinTech',
      badge: 'Autonomous AI Trading Floor',
      tagline: 'Multi-agent algorithmic trading and backtesting terminal orchestrating Smart Money Concepts with deterministic risk governors.',
      stack: ['FastAPI', 'React 18', 'Vite', 'Model Context Protocol (MCP)', 'Python', 'Render', 'TypeScript'],
      highlights: [
        'High-performance quantitative terminal executing institutional price-action analysis across Indian equities (NSE/BSE) and global forex.',
        'Strict mathematical algorithmic detection of Market Structure: Break of Structure (BOS), Change of Character (CHoCH), and Liquidity Sweeps.',
        'Adversarial Bull vs. Bear dual-agent debate consensus orchestrated over Model Context Protocol (MCP) JSON-RPC 2.0 tools.',
        'Deterministic mathematical RiskGovernor enforcing Half-Kelly position sizing, maximum daily drawdown hard stops (3%), and kill switches.'
      ],
      metrics: [
        { label: 'Markets Analyzed', val: 'NSE/BSE & Forex' },
        { label: 'Agent Consensus', val: 'MCP JSON-RPC 2.0' },
        { label: 'Risk Protection', val: 'Half-Kelly Governor' }
      ],
      deepArchitecture: {
        problem: 'LLMs in quantitative finance hallucinate price levels and blow up trading accounts when given direct execution authority.',
        solution: 'Decoupled analysis from execution: LLM agents debate market bias over MCP, while a strictly deterministic Python RiskGovernor validates all trades against hard mathematical volatility limits, account balance limits, and max drawdown stops.',
        tradeoff: 'Implemented strictly causal window slicing during historical backtesting to completely prevent lookahead bias and modeled slippage and exchange commissions to ensure real-world alpha replication.'
      },
      liveUrl: 'https://quantumfloor-pro.onrender.com/',
      githubUrl: 'https://github.com/Himank1-tech/quantumfloor-pro',
      videoUrl: 'https://youtu.be/rb33UOjQDRU',
      accentGlow: 'from-cyan-500/15 to-indigo-500/20',
      borderColor: 'group-hover:border-cyan-400/50',
      badgeStyle: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20'
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const skillCategories = [
    {
      name: 'Languages & Core Systems',
      accent: 'cyan',
      skills: ['Java (JVM internals, Multithreading, GC, Collections)', 'Python (asyncio, GIL, Generators)', 'TypeScript', 'JavaScript (ES6+)', 'SQL (PostgreSQL, MySQL)', 'C++']
    },
    {
      name: 'Agentic AI & Deep Learning Stack',
      accent: 'indigo',
      skills: ['LangGraph (StateGraph, Checkpointing)', 'CrewAI', 'Model Context Protocol (MCP)', 'Enterprise RAG Pipelines', 'QLoRA / LoRA Fine-Tuning', 'PyTorch', 'ResNet-50', 'Grad-CAM', 'Google Gemini API', 'HNSW Vector Search']
    },
    {
      name: 'Full-Stack Systems & Cloud Infrastructure',
      accent: 'cyan',
      skills: ['Next.js (App Router, RSC, ISR)', 'React 18', 'FastAPI (ASGI, Uvicorn)', 'Node.js (Express)', 'PostgreSQL (Neon Serverless)', 'AWS S3 Presigned URLs', 'Server-Sent Events (SSE)', 'Progressive Web Apps (PWA)', 'Docker', 'Vercel', 'Render', 'Power BI & DAX']
    },
    {
      name: 'Core CS & System Design',
      accent: 'indigo',
      skills: ['15 High-Frequency DSA Patterns', 'Object-Oriented Design & SOLID Principles', 'Database Management (ACID, WAL, B-Tree, GIN)', 'Operating Systems (Paging, Deadlocks, Mutex)', 'Computer Networks (HTTP/3, TCP Handshake, TLS 1.3)']
    }
  ];

  const experiences = [
    {
      role: 'Python & Power BI Intern',
      company: 'Edutantr',
      period: 'Jun 2025 – Jul 2025',
      type: 'Software & Data Engineering Internship',
      accent: 'cyan',
      points: [
        'Automated end-to-end ETL pipelines in Python (Pandas, NumPy, SQLAlchemy) to extract, validate, and normalize high-volume academic datasets.',
        'Engineered an analytical Star Schema data warehouse and developed advanced DAX measures with CALCULATE() filter context transitions, reducing executive reporting latency by 98% (from 48 hours to under 10 minutes).'
      ]
    },
    {
      role: 'Technical Community Mentor & Member',
      company: 'Google Developer Groups (GDG) on Campus, SPPU',
      period: 'Aug 2025 – May 2026',
      type: 'Developer Community Leadership',
      accent: 'indigo',
      points: [
        'Organized and hosted large-scale technical bootcamps and hands-on workshops covering Cloud systems, Next.js full-stack architectures, and Generative AI at Savitribai Phule Pune University.',
        'Directly mentored 500+ student developers across SPPU in Git version control hygiene, REST API construction, and clean architectural design patterns.'
      ]
    },
    {
      role: 'Head of Sports Department & Tournament Director (36-Month Tenure)',
      company: 'Savitribai Phule Pune University (SPPU)',
      period: '2023 – 2026',
      type: 'Operations, Logistics & Athletic Governance',
      accent: 'cyan',
      points: [
        'Governed university athletic department operations over a 36-month multi-year tenure, directing logistics, referee scheduling, and facility management across 8 major inter-collegiate tournaments hosting 1,200+ athletes.',
        'Formulated standardized dispute-escalation frameworks that resolved heated on-court umpire appeals objectively, ensuring 100% tournament completion with zero disruptions.',
        'Competed as a competitive Table Tennis athlete representing SPPU, securing 3 inter-collegiate championship podium titles.'
      ]
    }
  ];

  const certifications = [
    {
      title: 'AI Engineer Agentic Track: Complete Agent & MCP Architecture',
      issuer: 'Udemy',
      hours: '21h',
      date: 'Nov 2026',
      id: 'UC-f78c59d9-4ec6-422b-bff6-8d3d99da2c9d',
      url: 'https://www.udemy.com/certificate/UC-f78c59d9-4ec6-422b-bff6-8d3d99da2c9d/',
      accent: 'indigo'
    },
    {
      title: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA & Agents',
      issuer: 'Udemy',
      hours: '33.5h',
      date: 'Oct 2026',
      id: 'UC-e6384159-5817-4415-b063-dbe4ccbd7054',
      url: 'https://www.udemy.com/certificate/UC-e6384159-5817-4415-b063-dbe4ccbd7054/',
      accent: 'cyan'
    },
    {
      title: 'The Complete Full-Stack Web Development Bootcamp',
      issuer: 'Udemy',
      hours: '62h',
      date: 'Aug 2026',
      id: 'UC-458445ef-982c-4521-9889-b98c306c0149',
      url: 'https://www.udemy.com/certificate/UC-458445ef-982c-4521-9889-b98c306c0149/',
      accent: 'indigo'
    }
  ];

  const honors = [
    {
      title: 'Smart India Hackathon (SIH) 2026',
      subtitle: 'National Finalist (Top 50 of 300+ entries)',
      tag: 'National Hackathon',
      accent: 'cyan'
    },
    {
      title: 'HACK2IGNITE 2026 & Space Hackathon',
      subtitle: 'National Finalist (Top 50 Teams Nationwide)',
      tag: 'AI Communication',
      accent: 'indigo'
    },
    {
      title: 'SPPU Table Tennis Championships',
      subtitle: '3x Inter-Collegiate University Champion',
      tag: 'University Athletics',
      accent: 'cyan'
    },
    {
      title: 'LeetCode Problem Solving',
      subtitle: 'Solved 100+ DSA Problems across Graphs, DP & Trees',
      tag: 'Algorithms & Data Structures',
      accent: 'indigo'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Background ambient lighting - strictly Cyan & Indigo dual illumination */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[35rem] h-[35rem] bg-cyan-500/10 rounded-full blur-[140px]"></div>
        <div className="absolute top-1/3 -right-40 w-[36rem] h-[36rem] bg-indigo-500/12 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-10 left-1/4 w-[38rem] h-[38rem] bg-cyan-500/8 rounded-full blur-[160px]"></div>
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/5 py-3.5 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 font-bold tracking-tight text-lg text-white group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black text-sm shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              HB
            </span>
            <div className="flex flex-col">
              <span className="text-white group-hover:text-cyan-400 transition-colors leading-tight">Himank Sachin Batra</span>
              <span className="text-[10px] font-mono font-normal text-slate-400">Software Engineer &bull; AI Systems</span>
            </div>
          </a>

          <nav className="flex items-center gap-3 sm:gap-6 text-sm font-medium text-slate-300">
            <a href="#systems" className="hover:text-cyan-400 transition-colors hidden sm:inline">Systems</a>
            <a href="#telemetry" className="hover:text-cyan-400 transition-colors hidden md:inline">Live Telemetry</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors hidden lg:inline">Skills</a>
            <a href="#experience" className="hover:text-indigo-400 transition-colors hidden sm:inline">Experience</a>
            <a href="#playbook" className="hover:text-cyan-400 text-cyan-300 font-semibold transition-colors flex items-center gap-1">
              <BookOpen size={14} />
              <span>Interview Guide</span>
            </a>
            
            <a 
              href="/resume.pdf"
              download="Himank_Sachin_Batra_Master_Resume.pdf"
              className="px-3.5 py-1.5 text-xs rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/20 flex items-center gap-1.5"
            >
              <Download size={13} />
              <span>Resume PDF</span>
            </a>

            <button 
              onClick={copyEmail}
              className="px-3 py-1.5 text-xs rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-cyan-400 transition-all flex items-center gap-1 font-mono hidden xl:flex"
              title="Click to copy email address"
            >
              {copied ? <Check size={12} className="text-cyan-400" /> : <Copy size={12} />}
              <span>{copied ? 'Copied!' : 'Copy Email'}</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl mx-auto px-6 sm:px-12 py-10 sm:py-16 z-10 w-full space-y-24">

        {/* HERO SECTION */}
        <section className="space-y-8 pt-2">
          {/* Recruiter Availability Callout */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono font-medium bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span>Actively Interviewing for SDE-1, Full-Stack & AI Systems Roles</span>
          </div>

          <div className="space-y-5 max-w-4xl">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Architecting <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">Resilient Distributed Systems</span> & <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Autonomous AI</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
              Final-year Computer Engineering undergraduate (Class of 2027) with deep systems knowledge in <span className="text-white font-medium">Java DSA internals, Next.js, FastAPI, Neon PostgreSQL</span>, and autonomous multi-agent systems via <span className="text-white font-medium">LangGraph, Model Context Protocol (MCP), and PyTorch</span>. Proven record of shipping 3 production platforms with zero-fluff engineering.
            </p>
          </div>

          {/* Quantified Impact Benchmark Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-2">
            <div className="glass-card p-4 rounded-xl border border-white/5 hover:border-cyan-500/40 transition-colors">
              <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">3</div>
              <div className="text-xs text-slate-400 mt-1">Production Systems Shipped</div>
            </div>
            <div className="glass-card p-4 rounded-xl border border-white/5 hover:border-indigo-500/40 transition-colors">
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 font-mono">&lt;100ms</div>
              <div className="text-xs text-slate-400 mt-1">Real-Time SSE Dispatch Sync</div>
            </div>
            <div className="glass-card p-4 rounded-xl border border-white/5 hover:border-cyan-500/40 transition-colors">
              <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">94%+</div>
              <div className="text-xs text-slate-400 mt-1">ResNet-50 25-Class Accuracy</div>
            </div>
            <div className="glass-card p-4 rounded-xl border border-white/5 hover:border-indigo-500/40 transition-colors">
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 font-mono">1,200+</div>
              <div className="text-xs text-slate-400 mt-1">Athletes Led Across 8 Tournaments</div>
            </div>
          </div>

          {/* Action Call-To-Actions for Recruiters */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a 
              href="#systems"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
            >
              <span>Explore Flagship Systems</span>
              <ChevronRight size={16} />
            </a>

            <a 
              href="/resume.pdf" 
              download="Himank_Sachin_Batra_Master_Resume.pdf"
              className="px-5 py-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-medium text-sm transition-all flex items-center gap-2"
            >
              <FileText size={16} />
              <span>Download Master Resume (PDF)</span>
            </a>

            <a 
              href="#playbook"
              className="px-5 py-3 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-medium text-sm transition-all flex items-center gap-2"
            >
              <BookOpen size={16} />
              <span>Interview Defense Playbook (60 Pgs)</span>
            </a>

            <a 
              href="https://github.com/Himank1-tech" 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 text-white font-medium text-sm transition-all flex items-center gap-1.5"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>

            <a 
              href="https://linkedin.com/in/himank-batra" 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/30 text-indigo-300 font-medium text-sm transition-all flex items-center gap-1.5"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>

        {/* INTERACTIVE LIVE SYSTEMS TELEMETRY CONSOLE */}
        <section id="telemetry" className="space-y-4 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-2">
                <Activity size={14} className="text-cyan-400 animate-pulse" />
                <span>Production Telemetry & Architectural Insights</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">Live Systems Verification Console</h2>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Interactive Architectural Simulator
            </div>
          </div>

          <div className="terminal-window rounded-2xl overflow-hidden border border-slate-800">
            {/* Terminal Top Bar */}
            <div className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800 flex flex-wrap justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                <span className="text-xs font-mono text-slate-400 ml-2 font-medium">systems_monitor --profile=himank_batra</span>
              </div>

              {/* Terminal Tabs */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => setActiveTerminalTab('yatralekha')}
                  className={`px-3 py-1 text-xs font-mono rounded-md transition-all ${
                    activeTerminalTab === 'yatralekha'
                      ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  yatralekha.sys
                </button>
                <button
                  onClick={() => setActiveTerminalTab('aegissoc')}
                  className={`px-3 py-1 text-xs font-mono rounded-md transition-all ${
                    activeTerminalTab === 'aegissoc'
                      ? 'bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  aegis_soc.worker
                </button>
                <button
                  onClick={() => setActiveTerminalTab('quantumfloor')}
                  className={`px-3 py-1 text-xs font-mono rounded-md transition-all ${
                    activeTerminalTab === 'quantumfloor'
                      ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  quantumfloor.quant
                </button>
              </div>
            </div>

            {/* Terminal Output Body */}
            <div className="p-6 font-mono text-xs sm:text-sm text-slate-300 space-y-3 bg-slate-950/80 leading-relaxed overflow-x-auto">
              {activeTerminalTab === 'yatralekha' && (
                <div className="space-y-2">
                  <div className="text-slate-500">// YATRA-LEKHA LOGISTICS DISPATCH & TELEMETRY ENGINE</div>
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Radio size={14} className="animate-spin" />
                    <span>[SSE-DISPATCH] HTTP/2 Push Stream Active &bull; Connection Pool: Neon Serverless (pgBouncer warm)</span>
                  </div>
                  <div className="text-slate-300 pl-4 border-l-2 border-cyan-500/40 space-y-1">
                    <div>&gt; Event: LOAD_PUBLISHED &bull; Origin: Nagpur Steel Yard &bull; Dest: Pune MIDC &bull; Latency: 78ms</div>
                    <div>&gt; PWA-SYNC: Highway dead-zone detected (NH-53 corridor) &bull; Queued 4 offline transactions to IndexedDB</div>
                    <div>&gt; VAULT-AUTH: RTO Inspector 4-digit PIN verified &bull; AWS S3 Presigned URL generated (TTL: 900s, 0 Node RAM consumed)</div>
                    <div>&gt; GEMINI-COPILOT: Route fuel optimization complete &bull; Expected diesel consumption: 312L &plusmn; 4%</div>
                  </div>
                  <div className="text-emerald-400 text-xs pt-1">&bull; System Health: 100% OPERATIONAL &bull; Active Shippers: 150+ &bull; RTO Impoundments: 0</div>
                </div>
              )}

              {activeTerminalTab === 'aegissoc' && (
                <div className="space-y-2">
                  <div className="text-slate-500">// AEGIS-SOC CYBERSECURITY THREAT TRIAGE PIPELINE</div>
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Eye size={14} />
                    <span>[VISION-TRIAGE] Nataraj Byte-to-Image Converter Active &bull; CNN: ResNet-50 Fine-Tuned</span>
                  </div>
                  <div className="text-slate-300 pl-4 border-l-2 border-indigo-500/40 space-y-1">
                    <div>&gt; Ingestion: Gmail Attachment intercepted: invoice_manifest_update.exe (Size: 218 KB)</div>
                    <div>&gt; Nataraj Transform: Byte-stream mapped to 256-width grayscale 2D spatial texture in 12ms</div>
                    <div>&gt; ResNet-50 Forward Pass: Logit max: 0.964 &bull; Classified malware family: Ramnit (Trojan Banker)</div>
                    <div>&gt; Grad-CAM Layer-4 Backprop: Gradient heatmap rendered via ReLU &bull; Localized packed shellcode at offset 0x4F00</div>
                  </div>
                  <div className="text-emerald-400 text-xs pt-1">&bull; Detection Status: THREAT QUARANTINED BEFORE DISK EXECUTION &bull; Holdout Benchmark: 94%+ Accuracy</div>
                </div>
              )}

              {activeTerminalTab === 'quantumfloor' && (
                <div className="space-y-2">
                  <div className="text-slate-500">// QUANTUMFLOOR-PRO AUTONOMOUS AGENT TRADING FLOOR</div>
                  <div className="flex items-center gap-2 text-sky-400">
                    <TrendingUp size={14} />
                    <span>[MCP-ORCHESTRATOR] JSON-RPC 2.0 Agentic Floor &bull; Risk: Deterministic Half-Kelly Governor</span>
                  </div>
                  <div className="text-slate-300 pl-4 border-l-2 border-sky-500/40 space-y-1">
                    <div>&gt; Market Feed: NIFTY 50 15m OHLCV &bull; Causal Pivot Detection (depth k=3)</div>
                    <div>&gt; SMC Engine: Bullish CHoCH confirmed at 24,180 &bull; Consequent Encroachment Fair Value Gap at 24,120</div>
                    <div>&gt; Dual-Agent Debate: BullAgent (confidence 0.82) vs BearAgent (confidence 0.35) &bull; Consensus: LONG</div>
                    <div>&gt; RiskGovernor Check: Half-Kelly allocated 1.8% equity &bull; Hard stop-loss at 24,090 &bull; Daily drawdown: 0.4% / max 3.0%</div>
                  </div>
                  <div className="text-emerald-400 text-xs pt-1">&bull; Execution Status: ORDER ROUTED WITH 0-LOOKAHEAD BIAS &bull; Alpha Preservation: Verified</div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FLAGSHIP PRODUCTION SYSTEMS */}
        <section id="systems" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">Flagship Architecture</div>
              <h2 className="text-3xl font-bold text-white tracking-tight mt-1">Production Deployed Systems</h2>
            </div>
            
            {/* Interactive Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {filteredProjects.map((proj) => (
              <div 
                key={proj.id}
                className={`glass-card group rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden transition-all duration-300 ${proj.borderColor}`}
              >
                {/* Ambient glow accent */}
                <div className={`absolute top-0 right-0 w-80 h-80 bg-gradient-to-br ${proj.accentGlow} rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 opacity-50 group-hover:opacity-100 transition-opacity`}></div>

                <div className="relative z-10 space-y-6">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-bold text-white tracking-tight">{proj.title}</h3>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono font-medium border ${proj.badgeStyle}`}>
                          {proj.badge}
                        </span>
                        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          <span>Live &amp; Deployed</span>
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mt-1">{proj.tagline}</p>
                    </div>

                    {/* Interactive Production Action Links */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-0">
                      <a 
                        href={proj.liveUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-3.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/35 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        <ExternalLink size={13} />
                        <span>Live App</span>
                      </a>
                      <a 
                        href={proj.githubUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-medium flex items-center gap-1.5 transition-all"
                      >
                        <Github size={13} />
                        <span>GitHub</span>
                      </a>
                      <a 
                        href={proj.videoUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/35 text-xs font-medium flex items-center gap-1.5 transition-all"
                      >
                        <Play size={13} />
                        <span>Architecture Demo</span>
                      </a>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((tech, idx) => (
                      <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Engineering Highlights */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-300">
                    {proj.highlights.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 bg-black/30 p-3 rounded-xl border border-white/5">
                        <span className="text-cyan-400 font-mono text-xs mt-0.5">▹</span>
                        <span className="leading-snug">{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Quantified Metrics Benchmark Footer */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/5">
                    {proj.metrics.map((m, idx) => (
                      <div key={idx} className="text-center sm:text-left">
                        <div className="text-xs text-slate-400 font-mono">{m.label}</div>
                        <div className="text-sm font-bold text-cyan-300 font-mono mt-0.5">{m.val}</div>
                      </div>
                    ))}
                  </div>

                  {/* Expandable Architecture & Deep Trade-Offs Accordion */}
                  <div className="pt-2">
                    <button
                      onClick={() => toggleArchitecture(proj.id)}
                      className="w-full text-left px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 flex justify-between items-center transition-all group"
                    >
                      <span className="flex items-center gap-2 font-medium text-cyan-300">
                        <Terminal size={13} />
                        <span>{expandedArchitecture === proj.id ? 'Hide Engineering Deep-Dive & Trade-offs' : 'View Code Architecture & Hardest Trade-off Solved'}</span>
                      </span>
                      <ChevronDown size={14} className={`transform transition-transform ${expandedArchitecture === proj.id ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
                    </button>

                    {expandedArchitecture === proj.id && (
                      <div className="mt-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono space-y-3 leading-relaxed text-slate-300">
                        <div>
                          <strong className="text-rose-400 uppercase tracking-wider block mb-1">The High-Stakes Bottleneck:</strong>
                          <p>{proj.deepArchitecture.problem}</p>
                        </div>
                        <div>
                          <strong className="text-cyan-400 uppercase tracking-wider block mb-1">Architecture Implementation:</strong>
                          <p>{proj.deepArchitecture.solution}</p>
                        </div>
                        <div>
                          <strong className="text-indigo-400 uppercase tracking-wider block mb-1">Senior Interview Trade-off Defense:</strong>
                          <p>{proj.deepArchitecture.tradeoff}</p>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNICAL STACK MATRIX */}
        <section id="skills" className="space-y-6 scroll-mt-24">
          <div className="border-b border-white/10 pb-4">
            <div className="text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider">Technical Proficiency</div>
            <h2 className="text-3xl font-bold text-white tracking-tight mt-1">Skills &amp; Architectural Matrix</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((cat, idx) => {
              const isCyan = cat.accent === 'cyan';
              return (
                <div 
                  key={idx} 
                  className={`glass-card p-6 rounded-2xl border border-white/5 space-y-4 hover:border-${isCyan ? 'cyan' : 'indigo'}-500/40 transition-colors`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${isCyan ? 'bg-cyan-400 shadow-sm shadow-cyan-400/50' : 'bg-indigo-400 shadow-sm shadow-indigo-400/50'}`}></span>
                    <h3 className="font-semibold text-white tracking-wide text-base">{cat.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className={`px-3 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-300 transition-all ${
                          isCyan 
                            ? 'hover:bg-cyan-500/10 hover:text-cyan-300 hover:border-cyan-500/30' 
                            : 'hover:bg-indigo-500/10 hover:text-indigo-300 hover:border-indigo-500/30'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE & LEADERSHIP TIMELINE */}
        <section id="experience" className="space-y-6 scroll-mt-24">
          <div className="border-b border-white/10 pb-4">
            <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">Career &amp; Leadership</div>
            <h2 className="text-3xl font-bold text-white tracking-tight mt-1">Experience &amp; Leadership Timeline</h2>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, idx) => {
              const isCyan = exp.accent === 'cyan';
              return (
                <div 
                  key={idx} 
                  className={`glass-card p-6 sm:p-7 rounded-2xl border border-white/5 space-y-3 relative hover:border-${isCyan ? 'cyan' : 'indigo'}-500/35 transition-colors`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <div className={`text-sm font-medium ${isCyan ? 'text-cyan-400' : 'text-indigo-400'}`}>{exp.company}</div>
                    </div>
                    <div className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/10 w-fit">
                      {exp.period}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1 text-sm text-slate-300">
                    {exp.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2">
                        <span className={`text-xs mt-1 ${isCyan ? 'text-cyan-400' : 'text-indigo-400'}`}>▹</span>
                        <p className="leading-relaxed">{pt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Education Card */}
            <div className="glass-card p-6 sm:p-7 rounded-2xl border border-white/5 space-y-2 hover:border-indigo-500/40 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="text-lg font-bold text-white">Bachelor of Technology in Computer Engineering</h3>
                  <div className="text-sm text-indigo-400 font-medium">G H Raisoni College of Engineering and Management, Pune</div>
                </div>
                <div className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/10 w-fit">
                  Class of 2027
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
                  Cumulative CGPA: 7.5 / 10.0
                </span>
                <span className="text-xs text-slate-400 font-mono">Affiliated to Savitribai Phule Pune University (SPPU)</span>
              </div>
            </div>
          </div>
        </section>

        {/* VERIFIED CREDENTIALS & HONORS */}
        <section id="credentials" className="space-y-6 scroll-mt-24">
          <div className="border-b border-white/10 pb-4">
            <div className="text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider">Verifiable Credentials</div>
            <h2 className="text-3xl font-bold text-white tracking-tight mt-1">Certifications &amp; National Honors</h2>
          </div>

          <div className="space-y-6">
            {/* Udemy Professional Tracks */}
            <div className="space-y-3">
              <div className="text-sm font-semibold text-slate-300 font-mono">Udemy Engineering Tracks (116.5 Hours)</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {certifications.map((cert, idx) => {
                  const isCyan = cert.accent === 'cyan';
                  return (
                    <a 
                      key={idx}
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`glass-card p-5 rounded-xl border border-white/5 flex flex-col justify-between group transition-all ${
                        isCyan ? 'hover:border-cyan-500/50' : 'hover:border-indigo-500/50'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className={`flex items-center justify-between text-xs font-mono ${isCyan ? 'text-cyan-400' : 'text-indigo-400'}`}>
                          <span>{cert.issuer} Verified ({cert.hours})</span>
                          <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                        <div className={`font-semibold text-white text-sm transition-colors ${
                          isCyan ? 'group-hover:text-cyan-300' : 'group-hover:text-indigo-300'
                        }`}>
                          {cert.title}
                        </div>
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 pt-3 border-t border-white/5 mt-3">
                        ID: {cert.id.slice(0, 15)}... | {cert.date}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* National Competitions & Hackathons */}
            <div className="space-y-3 pt-2">
              <div className="text-sm font-semibold text-slate-300 font-mono">Competitive Wins &amp; National Hackathons</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {honors.map((h, idx) => {
                  const isCyan = h.accent === 'cyan';
                  return (
                    <div 
                      key={idx} 
                      className={`glass-card p-4 rounded-xl border border-white/5 space-y-1.5 transition-colors ${
                        isCyan ? 'hover:border-cyan-500/40' : 'hover:border-indigo-500/40'
                      }`}
                    >
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                        isCyan 
                          ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' 
                          : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                      }`}>
                        {h.tag}
                      </span>
                      <div className="font-bold text-white text-sm pt-1">{h.title}</div>
                      <div className="text-xs text-slate-400 leading-snug">{h.subtitle}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 60-PAGE INTERVIEW DEFENSE PLAYBOOK CENTER */}
        <section id="playbook" className="space-y-6 scroll-mt-24">
          <div className="glass-card rounded-2xl p-8 sm:p-10 border border-cyan-500/30 relative overflow-hidden bg-gradient-to-br from-cyan-950/20 via-slate-900/60 to-indigo-950/20">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    <BookOpen size={13} />
                    <span>60-PAGE PUBLICATION-GRADE PLAYBOOK</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
                    Resume Mastery &amp; Technical Interview Defense Guide
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                    An exhaustive, zero-fluff manual built specifically for Tier-1 SDE-1, Full-Stack, and AI Systems interviews. Covers first-principles intuitions, compilable Java templates for all 15 DSA patterns, transformer mathematics, and 36 code-grounded flagship project defenses.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a 
                    href="/resume.pdf"
                    download="Himank_Sachin_Batra_Master_Resume.pdf"
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
                  >
                    <Download size={16} />
                    <span>Download PDF (60 Pgs)</span>
                  </a>

                  <a 
                    href="/interview-guide.html"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={15} />
                    <span>Open Interactive App</span>
                  </a>
                </div>
              </div>

              {/* Curriculum Overview Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="text-cyan-400 font-bold">Module 1: Flagship Defense</div>
                  <div className="text-slate-400">36 tough interviewer grill-me Q&amp;As across YatraLekha, Aegis SOC &amp; QuantumFloor.</div>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="text-indigo-400 font-bold">Module 2: Java DSA &amp; Engines</div>
                  <div className="text-slate-400">15 compilable patterns with dry runs, JVM G1GC internals, HashMap mechanics &amp; GIL.</div>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="text-sky-400 font-bold">Module 3-7: AI, Cloud &amp; STAR</div>
                  <div className="text-slate-400">Attention, KV Cache, RAG, LoRA, React Fiber, PostgreSQL ACID, OS &amp; SPPU stories.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RECRUITER CONTACT & CALL TO ACTION */}
        <section id="contact" className="space-y-6 scroll-mt-24">
          <div className="glass-card rounded-2xl p-8 sm:p-10 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/15 via-indigo-500/15 to-transparent rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl space-y-6">
              <div className="space-y-2">
                <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">Get In Touch</div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Let's Build Something Exceptional</h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  I am actively interviewing for <span className="text-white font-medium">Software Engineer, AI Systems Architect, and Full-Stack roles</span>. Whether you have an open high-impact role or want to grill my systems architecture, feel free to reach out directly.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a 
                  href="mailto:himankbatra2005@gmail.com"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                >
                  <Send size={15} />
                  <span>Send Direct Email</span>
                </a>

                <button 
                  onClick={copyEmail}
                  className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 text-white font-medium text-sm transition-all flex items-center gap-2"
                >
                  {copied ? <Check size={16} className="text-cyan-400" /> : <Copy size={16} />}
                  <span>{copied ? 'Copied to Clipboard!' : 'Copy himankbatra2005@gmail.com'}</span>
                </button>

                <a 
                  href="https://linkedin.com/in/himank-batra" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-5 py-3 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-medium text-sm transition-all flex items-center gap-2"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn Profile</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-cyan-400" />
                  <span>Pune, Maharashtra, India</span>
                </div>
                <div>Status: Available Immediately</div>
                <div>Notice Period: Immediate Joiner</div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="pt-8 pb-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Himank Sachin Batra &bull; SDE &amp; AI Systems Engineer &bull; SPPU
          </div>
          <div className="flex items-center gap-5">
            <a href="https://github.com/Himank1-tech" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GitHub</a>
            <a href="https://linkedin.com/in/himank-batra" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
            <a href="mailto:himankbatra2005@gmail.com" className="hover:text-cyan-400 transition-colors">Email</a>
            <a href="/resume.pdf" download="Himank_Sachin_Batra_Master_Resume.pdf" className="hover:text-cyan-400 transition-colors">Resume PDF</a>
          </div>
        </footer>

      </main>
    </div>
  );
}
