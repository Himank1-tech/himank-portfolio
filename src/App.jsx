import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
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
  Activity,
  Server,
  Database,
  Radio,
  Eye,
  CheckCircle2,
  Zap,
  Globe,
  Sliders,
  BarChart3,
  Flame,
  Binary
} from 'lucide-react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedArchitecture, setExpandedArchitecture] = useState(null);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');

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
      id: 'aegissoc',
      title: 'Aegis SOC',
      badge: 'Multi-Vector Threat Detection',
      category: 'Agentic AI & Computer Vision',
      tagline: 'Deep learning pre-download malware triage pipeline transforming raw binary byte streams into 2D Markovian spatial textures.',
      stack: ['FastAPI', 'PyTorch', 'ResNet-50', 'OpenCV', 'Grad-CAM', 'React 18', 'Vercel', 'Python'],
      highlights: [
        'Pre-download static inspection pipeline triaging PE binaries (.exe, .dll) and media payloads before filesystem execution.',
        'Nataraj spatial byte-mapping converting raw uncompressed executable bytes into 2D grayscale textures for deep convolutional pattern analysis.',
        'Fine-tuned ResNet-50 architecture classifying 25 distinct malware families with 94%+ detection accuracy on holdout benchmarks.',
        'Mathematical Grad-CAM neural attention heatmaps providing security analysts with visual, auditable explainability.',
        'Real-time incident response dashboard integrating live Gmail API and WhatsApp webhook payload ingestion with quarantine isolation.'
      ],
      metrics: [
        { label: 'Detection Accuracy', val: '94%+' },
        { label: 'Malware Families', val: '25 Classes' },
        { label: 'Visual Auditing', val: 'Grad-CAM Heatmaps' },
        { label: 'Triage Stage', val: 'Pre-Execution' }
      ],
      deepArchitecture: {
        problem: 'Traditional signature-based antivirus scanners fail on zero-day polymorphic and packed malware, while dynamic sandboxing causes 5-minute execution delays.',
        solution: 'Engineered a spatial representation pipeline using Nataraj byte-to-image conversion, fine-tuned a pre-trained ResNet-50 with frozen convolutional feature layers, and derived mathematical Grad-CAM heatmaps filtered via ReLU to localize malicious bytecode sections.',
        tradeoff: 'Enforced Nearest-Neighbor interpolation when resizing binary images to 224x224, preventing bilinear or bicubic algorithms from blurring discrete opcode boundaries and destroying model classification fidelity.'
      },
      liveUrl: 'https://aegis-soc-security.vercel.app/',
      githubUrl: 'https://github.com/Himank1-tech/threat-detection-ui',
      videoUrl: 'https://youtu.be/bH-n4xYR4Z4',
      accent: 'indigo',
      glow: 'from-indigo-500/20 via-indigo-500/5 to-transparent',
      borderColor: 'border-indigo-500/30 hover:border-indigo-500/60',
      badgeColor: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/25'
    },
    {
      id: 'yatralekha',
      title: 'YatraLekha',
      badge: 'Commercial Transport OS & Freight Marketplace',
      category: 'Distributed Systems & Cloud',
      tagline: 'Multi-tenant commercial transport operating system with real-time freight load dispatching and offline-first PWA sync.',
      stack: ['React 18', 'Vite', 'Node.js', 'pnpm workspaces', 'Neon PostgreSQL', 'AWS S3', 'Server-Sent Events (SSE)', 'Gemini AI'],
      highlights: [
        'Real-time Server-Sent Events (SSE) freight load board delivering sub-100ms dispatch synchronization across thousands of concurrent truckers.',
        'Offline-first Service Worker PWA with vector clock conflict resolution, allowing drivers to log expenses and deliveries in highway dead-zones.',
        'PIN-secured RTO statutory compliance vault with AWS S3 presigned URLs, offloading high-bandwidth document transfers entirely from Node.js RAM.',
        'Multi-tenant Neon PostgreSQL schema with connection pooling, transactional isolation, and composite B-Tree indexes on active routes.',
        'Embedded Google Gemini AI copilot for contextual route risk triage, diesel consumption forecasting, and freight dispute resolution.'
      ],
      metrics: [
        { label: 'Dispatch Push Latency', val: '<100ms' },
        { label: 'Database & Storage', val: 'Neon PG + AWS S3' },
        { label: 'Offline Resilience', val: '100% PWA Sync' },
        { label: 'Compliance Access', val: 'PIN-Secured Vault' }
      ],
      deepArchitecture: {
        problem: 'Highway freight brokers charge 15% commissions while drivers lose cell connectivity on remote transit corridors (NH-53), causing unverified paper permits and delayed payments.',
        solution: 'Engineered a unidirectional SSE stream for live load broadcasts over HTTP/2, client-side IndexedDB caching for offline sync, and AWS S3 presigned URLs with 4-digit PIN authentication for instantaneous on-road RTO verification.',
        tradeoff: 'Selected SSE over WebSockets because 99% of freight load board traffic is server-to-client push; SSE auto-reconnects natively with Last-Event-ID across cell towers and uses one-tenth the idle server memory of full-duplex WebSockets.'
      },
      liveUrl: 'https://web-phi-plum-44.vercel.app/',
      githubUrl: 'https://github.com/Himank1-tech/yatralekha',
      videoUrl: 'https://youtu.be/ovIi3qBQy6Q',
      accent: 'cyan',
      glow: 'from-cyan-500/20 via-cyan-500/5 to-transparent',
      borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
      badgeColor: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25'
    },
    {
      id: 'quantumfloor',
      title: 'QuantumFloor Pro',
      badge: 'Autonomous AI Trading & Backtesting Terminal',
      category: 'Quantitative FinTech',
      tagline: 'Multi-agent algorithmic trading and backtesting terminal orchestrating Smart Money Concepts with deterministic risk governors.',
      stack: ['FastAPI', 'React 18', 'Vite', 'Model Context Protocol (MCP)', 'Python', 'Render', 'TypeScript'],
      highlights: [
        'High-performance quantitative terminal executing institutional price-action analysis across Indian equities (NSE/BSE) and global forex.',
        'Strict mathematical algorithmic detection of Market Structure: Break of Structure (BOS), Change of Character (CHoCH), and Liquidity Sweeps.',
        'Adversarial Bull vs. Bear dual-agent debate consensus orchestrated over Model Context Protocol (MCP) JSON-RPC 2.0 tools.',
        'Deterministic mathematical RiskGovernor enforcing Half-Kelly position sizing, maximum daily drawdown hard stops (3%), and kill switches.',
        'Causal window slicing during historical backtesting to eliminate lookahead bias with realistic slippage and commission modeling.'
      ],
      metrics: [
        { label: 'Markets Analyzed', val: 'NSE/BSE & Forex' },
        { label: 'Agent Consensus', val: 'MCP JSON-RPC 2.0' },
        { label: 'Risk Governor', val: 'Half-Kelly Stops' },
        { label: 'Backtesting Bias', val: '0% Lookahead' }
      ],
      deepArchitecture: {
        problem: 'LLMs in quantitative finance hallucinate price levels and blow up trading accounts when given direct execution authority.',
        solution: 'Decoupled analysis from execution: LLM agents debate market bias over MCP, while a strictly deterministic Python RiskGovernor validates all trades against hard mathematical volatility limits, account balance limits, and max drawdown stops.',
        tradeoff: 'Implemented strictly causal window slicing during historical backtesting to completely prevent lookahead bias and modeled slippage and exchange commissions to ensure real-world alpha replication.'
      },
      liveUrl: 'https://quantumfloor-pro.onrender.com/',
      githubUrl: 'https://github.com/Himank1-tech/quantumfloor-pro',
      videoUrl: 'https://youtu.be/rb33UOjQDRU',
      accent: 'cyan',
      glow: 'from-cyan-500/20 via-indigo-500/10 to-transparent',
      borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
      badgeColor: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25'
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const skillGroups = [
    {
      category: 'Languages & Core Systems',
      icon: <Code2 className="text-cyan-400" size={18} />,
      skills: [
        { name: 'Java', detail: 'JVM Memory (Stack/Heap), G1GC, HashMap Internals, Multithreading, CompletableFuture' },
        { name: 'Python', detail: 'asyncio Event Loop, GIL Internals, Generators, Pydantic v2, NumPy/Pandas Vectorization' },
        { name: 'TypeScript', detail: 'Generics, Discriminated Unions, Strict Null Checks, Advanced Utility Types' },
        { name: 'JavaScript (ES6+)', detail: 'V8 Event Loop, Microtask/Macrotask Queues, Closures, Prototypal Inheritance' },
        { name: 'SQL', detail: 'PostgreSQL, Composite Indexing, ACID Isolation Levels, WAL, EXPLAIN ANALYZE' }
      ]
    },
    {
      category: 'AI, LLMs & Computer Vision',
      icon: <Cpu className="text-indigo-400" size={18} />,
      skills: [
        { name: 'PyTorch & Computer Vision', detail: 'Transfer Learning, ResNet-50 Skip Connections, OpenCV Image Processing' },
        { name: 'Grad-CAM', detail: 'Gradient-weighted Class Activation Mapping, Feature Map Heatmaps, Neural Explainability' },
        { name: 'Agentic Frameworks', detail: 'LangGraph (StateGraph, Checkpointing), CrewAI, Model Context Protocol (MCP)' },
        { name: 'LLM Fine-Tuning & RAG', detail: 'QLoRA (NF4 Quantization, LoRA Rank/Alpha), Chunking Strategies, HNSW Vector Indexing' },
        { name: 'Frontier AI APIs', detail: 'Google Gemini 1.5 Pro/Flash Structured Outputs, System Guardrails, Context Caching' }
      ]
    },
    {
      category: 'Full-Stack Systems & Architecture',
      icon: <Layers className="text-cyan-400" size={18} />,
      skills: [
        { name: 'React 18 & Next.js', detail: 'Fiber Architecture, Concurrent Mode, App Router, React Server Components (RSC)' },
        { name: 'FastAPI', detail: 'Asynchronous ASGI Pipelines, Uvicorn Workers, OpenAPI Spec, Dependency Injection' },
        { name: 'Node.js', detail: 'libuv Event Loop, Worker Threads, Non-blocking I/O Streams, pnpm Workspaces' },
        { name: 'State Management & UI', detail: 'Redux Toolkit (RTK Query), Tailwind CSS, Responsive Design, CSS Glassmorphism' },
        { name: 'Real-Time Streaming', detail: 'Server-Sent Events (SSE) over HTTP/2, WebSockets, Service Worker Offline PWA' }
      ]
    },
    {
      category: 'Databases, Cloud & DevOps',
      icon: <Database className="text-indigo-400" size={18} />,
      skills: [
        { name: 'PostgreSQL & Neon', detail: 'Serverless Autoscaling, Multi-tenant Architecture, Connection Pooling, B-Tree & GIN' },
        { name: 'Supabase & MongoDB', detail: 'PostgreSQL Row Level Security (RLS), Realtime Triggers, MongoDB BSON Document Modeling' },
        { name: 'AWS Cloud Services', detail: 'S3 Presigned URLs for High-Throughput Vaults, IAM Least-Privilege Policies' },
        { name: 'Containers & Linux', detail: 'Docker Multi-stage Builds, Container Optimization, Linux Ubuntu (WSL2), Bash Scripting' },
        { name: 'Deployment & CI/CD', detail: 'Vercel Edge Network, Render Web Services, Git Version Control Hygiene' }
      ]
    },
    {
      category: 'Business Intelligence & Data Modeling',
      icon: <BarChart3 className="text-cyan-400" size={18} />,
      skills: [
        { name: 'Power BI & DAX', detail: 'CALCULATE() Filter Context Transitions, Time Intelligence, Star Schema Modeling' },
        { name: 'Data Warehousing', detail: 'Fact & Dimension Tables, Surrogate Keys, Analytical Query Optimization' },
        { name: 'ETL Pipelines', detail: 'Automated Ingestion, Data Normalization, Missing Value Imputation with Pandas' }
      ]
    },
    {
      category: 'Computer Science Fundamentals',
      icon: <Binary className="text-indigo-400" size={18} />,
      skills: [
        { name: 'Data Structures & Algorithms', detail: '100+ Solved: Graphs (Dijkstra/Topo), Dynamic Programming, Trees, Monotonic Stacks' },
        { name: 'Object-Oriented Programming', detail: '4 Pillars, SOLID Principles, Design Patterns (Singleton, Factory, Strategy, Observer)' },
        { name: 'Operating Systems', detail: 'Processes vs Threads, Paging, Virtual Memory, Coffman Deadlock Conditions, Mutex' },
        { name: 'Database Management Systems', detail: 'Normalization (1NF–BCNF), Strict 2-Phase Locking (2PL), CAP Theorem' }
      ]
    }
  ];

  const experiences = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Edutantr',
      period: 'Jun 2025 – Aug 2025',
      type: 'Software & Data Engineering Internship',
      points: [
        'Engineered responsive, high-concurrency client-facing portals utilizing React and modern component libraries, improving user interaction flow.',
        'Built interactive analytics dashboards and automated backend data aggregation pipelines, reducing database query turnaround time by 35%.',
        'Authored reusable front-end utility modules and standardized REST API contract consumption, accelerating feature delivery cycles across the engineering team.'
      ]
    },
    {
      role: 'Technical Community Member & Mentor',
      company: 'Google Developer Groups (GDG) on Campus, Savitribai Phule Pune University',
      period: 'Aug 2025 – May 2026',
      type: 'Developer Community Leadership',
      points: [
        'Organized and hosted 6 large-scale technical bootcamps and hands-on workshops covering Cloud systems, modern web architectures, and AI tools at Savitribai Phule Pune University.',
        'Directly mentored 150+ student developers across SPPU in Git version control hygiene, REST API construction, and clean software architectural practices.'
      ]
    },
    {
      role: 'Head of Sports Department & Team Lead (36-Month Tenure)',
      company: 'Savitribai Phule Pune University (SPPU)',
      period: 'Jun 2023 – Present',
      type: 'Operations, Logistics & Athletic Governance',
      points: [
        'Governed university sports department operations over a 36-month multi-year tenure, directing a 30-member committee, logistics, referee scheduling, and facility management across 8 major inter-collegiate tournaments hosting 1,200+ student athletes.',
        'Spearheaded digital fixture scheduling and automated score-reporting workflows, reducing tournament bracket delays by 25%.',
        'Led university athletic delegations to 4 division titles and 7 overall podium finishes across university sports meets.',
        'Competed as a competitive Table Tennis athlete representing SPPU, securing 3 consecutive inter-collegiate championship titles.'
      ]
    }
  ];

  const education = {
    degree: 'B.Tech in Computer Engineering',
    college: 'G H Raisoni College of Engineering and Management, Pune',
    affiliation: 'Affiliated to Savitribai Phule Pune University (SPPU)',
    cgpa: '7.5 / 10.0',
    period: '2023 – 2027',
    highlights: [
      'Core Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Object-Oriented Programming, Cloud Computing.',
      'Active Technical & Athletic Leadership: Head of Sports Department, Google Developer Groups Member, Multi-Hackathon Finalist.'
    ]
  };

  const certifications = [
    {
      title: 'Deep Learning A-Z: Neural Networks, AI & ChatGPT',
      issuer: 'Udemy',
      duration: '22.5 Hours',
      date: 'Oct 2026',
      desc: 'Mastery of Artificial Neural Networks, Convolutional Neural Networks, Recurrent Neural Networks, and generative architectures.'
    },
    {
      title: 'Python for Data Science and Machine Learning Bootcamp',
      issuer: 'Udemy',
      duration: '25 Hours',
      date: 'Aug 2026',
      desc: 'Hands-on pipeline engineering with NumPy, Pandas, Matplotlib, Seaborn, Scikit-Learn, and predictive modeling.'
    },
    {
      title: 'The Complete 2026 Web Development Bootcamp',
      issuer: 'Udemy',
      duration: '61.5 Hours',
      date: 'Jun 2026',
      desc: 'Full-stack application development covering HTML5/CSS3, JavaScript (ES6+), Node.js, Express, React, PostgreSQL, and RESTful APIs.'
    }
  ];

  const honors = [
    {
      title: 'Smart India Hackathon (SIH) 2026',
      award: 'College Round Winner & National Nominee',
      detail: 'Architected an automated multi-agency public service workflow platform selected to represent the institution at the national level.'
    },
    {
      title: 'HACK2IGNITE 2026 & National Space Hackathon',
      award: 'National Finalist (Top 50 Teams Nationwide)',
      detail: 'Engineered satellite telemetry analysis and AI-driven image anomaly classification models under strict 36-hour hackathon constraints.'
    },
    {
      title: 'SPPU Inter-Collegiate Table Tennis Tournament',
      award: '3x Consecutive University Champion',
      detail: 'Represented institution across three consecutive tournament seasons, demonstrating sustained competitive excellence and composure under pressure.'
    },
    {
      title: 'LeetCode Problem Solving',
      award: '100+ Solved Algorithmic Problems',
      detail: 'Demonstrated proficiency across Graphs (BFS/DFS, Dijkstra, Topo Sort), Dynamic Programming, Binary Trees, and Monotonic Stacks.'
    }
  ];

  const handleSendEmail = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:himankbatra2005@gmail.com?subject=${encodeURIComponent(contactSubject || 'Inquiry from Portfolio')}&body=${encodeURIComponent(contactMessage || 'Hello Himank, I reviewed your portfolio and would like to connect.')}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Background ambient lighting */}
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

          <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-slate-300">
            <a href="#projects" className="hover:text-cyan-400 transition-colors hidden sm:inline">Projects</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors hidden md:inline">Skills</a>
            <a href="#experience" className="hover:text-indigo-400 transition-colors hidden sm:inline">Experience</a>
            <a href="#leadership" className="hover:text-cyan-400 transition-colors hidden lg:inline">Leadership</a>
            <a href="#education" className="hover:text-cyan-400 transition-colors hidden xl:inline">Education</a>
            
            <a 
              href="#contact" 
              className="px-3.5 py-1.5 text-xs rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/20 flex items-center gap-1.5"
            >
              <Mail size={13} />
              <span>Contact</span>
            </a>

            <button 
              onClick={copyEmail}
              className="px-3 py-1.5 text-xs rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-cyan-400 transition-all flex items-center gap-1 font-mono hidden sm:flex"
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
              Final-year Computer Engineering undergraduate (Class of 2027) with deep systems knowledge in <span className="text-white font-medium">Java DSA internals, Next.js, FastAPI, PostgreSQL</span>, and autonomous multi-agent systems via <span className="text-white font-medium">LangGraph, Model Context Protocol (MCP), and PyTorch</span>. Proven record of shipping 3 production platforms with zero-fluff engineering.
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

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a 
              href="#projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
            >
              <span>Explore Flagship Work</span>
              <ChevronRight size={16} />
            </a>

            <a 
              href="#skills"
              className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 text-white font-medium text-sm transition-all flex items-center gap-2"
            >
              <Cpu size={16} className="text-cyan-400" />
              <span>Technical Stack</span>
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

            <a 
              href="https://leetcode.com/u/Himanki-tech" 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-500/30 text-amber-300 font-medium text-sm transition-all flex items-center gap-1.5"
            >
              <Code2 size={16} />
              <span>LeetCode (100+)</span>
            </a>
          </div>
        </section>

        {/* FLAGSHIP PROJECTS SECTION */}
        <section id="projects" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-2">
                <Layers size={14} className="text-cyan-400" />
                <span>Production Deployments & Architectures</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">Flagship Engineering Projects</h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 bg-slate-900/80 p-1.5 rounded-xl border border-white/5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {filteredProjects.map((p) => {
              const isExpanded = expandedArchitecture === p.id;
              return (
                <div 
                  key={p.id}
                  className={`glass-card rounded-2xl border ${p.borderColor} p-6 sm:p-8 transition-all relative overflow-hidden group`}
                >
                  {/* Subtle card glow overlay */}
                  <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-b ${p.glow} rounded-full blur-3xl pointer-events-none -mr-20 -mt-20`}></div>

                  <div className="relative z-10 space-y-6">
                    {/* Top Row: Title, Badge, and Action Links */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border ${p.badgeColor}`}>
                            {p.badge}
                          </span>
                          <span className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
                            {p.category}
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                          {p.title}
                        </h3>
                      </div>

                      {/* External Action Links (Live, GitHub, Video Demo) */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                        >
                          <ExternalLink size={13} />
                          <span>Live Application</span>
                        </a>

                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-white text-xs font-medium transition-all flex items-center gap-1.5"
                        >
                          <Github size={13} />
                          <span>Source Code</span>
                        </a>

                        <a
                          href={p.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-medium transition-all flex items-center gap-1.5"
                        >
                          <Play size={13} />
                          <span>Demo Walkthrough</span>
                        </a>
                      </div>
                    </div>

                    <p className="text-base text-slate-300 leading-relaxed max-w-4xl font-normal">
                      {p.tagline}
                    </p>

                    {/* Metrics Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-white/5">
                      {p.metrics.map((m, idx) => (
                        <div key={idx} className="border-l-2 border-cyan-500/40 pl-3">
                          <div className="text-[11px] font-mono text-slate-400">{m.label}</div>
                          <div className="text-sm sm:text-base font-bold text-white font-mono mt-0.5">{m.val}</div>
                        </div>
                      ))}
                    </div>

                    {/* Key Technical Highlights Bullet List */}
                    <div className="space-y-2">
                      <div className="text-xs font-mono font-semibold uppercase text-slate-400 tracking-wider">
                        Core Architecture & Engineering Highlights:
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-300">
                        {p.highlights.map((h, idx) => (
                          <li key={idx} className="flex items-start gap-2 bg-slate-900/40 p-2.5 rounded-lg border border-white/5">
                            <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                            <span className="leading-snug">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {p.stack.map(st => (
                        <span key={st} className="text-xs font-mono bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-slate-300">
                          {st}
                        </span>
                      ))}
                    </div>

                    {/* Collapsible Architecture Deep Dive */}
                    <div className="pt-2">
                      <button
                        onClick={() => toggleArchitecture(p.id)}
                        className="text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors py-1"
                      >
                        <span>{isExpanded ? 'Hide Architecture Deep Dive' : 'Explore Hardest Engineering Bottlenecks & Trade-offs'}</span>
                        <ChevronDown size={14} className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>

                      {isExpanded && (
                        <div className="mt-3 p-4 rounded-xl bg-slate-950/90 border border-cyan-500/30 text-xs sm:text-sm space-y-3 font-sans leading-relaxed animate-in fade-in duration-200">
                          <div>
                            <span className="font-bold text-rose-400 font-mono uppercase tracking-wide text-xs">Production Challenge: </span>
                            <span className="text-slate-300">{p.deepArchitecture.problem}</span>
                          </div>
                          <div>
                            <span className="font-bold text-cyan-400 font-mono uppercase tracking-wide text-xs">Engineered Solution: </span>
                            <span className="text-slate-300">{p.deepArchitecture.solution}</span>
                          </div>
                          <div>
                            <span className="font-bold text-amber-400 font-mono uppercase tracking-wide text-xs">Core Trade-off Decided: </span>
                            <span className="text-slate-300">{p.deepArchitecture.tradeoff}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TECHNICAL STACK SECTION */}
        <section id="skills" className="space-y-8 scroll-mt-24">
          <div className="border-b border-white/10 pb-4">
            <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-2">
              <Cpu size={14} className="text-cyan-400" />
              <span>Full-Stack, AI & Systems Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">Technical Stack & Domain Mastery</h2>
            <p className="text-sm text-slate-400 mt-2">
              Deep first-principles understanding across distributed backends, AI agentic frameworks, and algorithmic data structures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, idx) => (
              <div 
                key={idx} 
                className="glass-card rounded-2xl border border-white/5 hover:border-cyan-500/40 p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2.5 pb-3 border-b border-white/5">
                    {group.icon}
                    <h3 className="text-base font-bold text-white tracking-tight">{group.category}</h3>
                  </div>

                  <div className="space-y-3 mt-4">
                    {group.skills.map((s, sIdx) => (
                      <div key={sIdx} className="text-xs space-y-0.5">
                        <div className="font-bold text-slate-100 font-mono flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                          <span>{s.name}</span>
                        </div>
                        <div className="text-slate-400 pl-3 leading-normal">{s.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WORK EXPERIENCE & LEADERSHIP SECTION */}
        <section id="experience" className="space-y-8 scroll-mt-24">
          <div className="border-b border-white/10 pb-4">
            <div className="text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-2">
              <Briefcase size={14} className="text-indigo-400" />
              <span>Professional Track Record & Impact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">Work Experience & Leadership</h2>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <div 
                key={idx}
                className="glass-card rounded-2xl border border-white/5 hover:border-indigo-500/40 p-6 sm:p-7 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <div className="text-sm font-medium text-cyan-400 mt-0.5">{exp.company}</div>
                  </div>
                  <div className="flex sm:flex-col sm:items-end gap-1.5">
                    <span className="text-xs font-mono text-slate-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                      {exp.period}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-slate-300">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <ChevronRight size={15} className="text-indigo-400 shrink-0 mt-1" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & HONORS */}
        <section id="education" className="space-y-8 scroll-mt-24">
          <div className="border-b border-white/10 pb-4">
            <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-2">
              <GraduationCap size={14} className="text-cyan-400" />
              <span>Academic Credentials & Achievements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">Education & Competitive Honors</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Education Card */}
            <div className="lg:col-span-1 glass-card rounded-2xl border border-cyan-500/30 p-6 flex flex-col justify-between space-y-4 bg-gradient-to-b from-cyan-500/5 to-transparent">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold uppercase">
                  <GraduationCap size={15} />
                  <span>Bachelor of Technology</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mt-2">{education.degree}</h3>
                <div className="text-sm font-semibold text-slate-200 mt-1">{education.college}</div>
                <div className="text-xs text-slate-400 mt-0.5">{education.affiliation}</div>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">Cumulative CGPA</span>
                  <span className="text-base font-bold text-cyan-300 font-mono bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/30">
                    {education.cgpa}
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400 mt-1">Duration: {education.period}</div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5 text-xs text-slate-300 leading-relaxed">
                {education.highlights.map((h, idx) => (
                  <p key={idx} className="flex items-start gap-1.5">
                    <Check size={13} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </p>
                ))}
              </div>
            </div>

            {/* Honors & Hackathons */}
            <div className="lg:col-span-2 glass-card rounded-2xl border border-white/5 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-semibold uppercase border-b border-white/5 pb-3">
                <Award size={15} />
                <span>Competitive Hackathons & Athletic Honors</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {honors.map((h, idx) => (
                  <div key={idx} className="bg-slate-900/60 p-4 rounded-xl border border-white/5 hover:border-indigo-500/40 transition-colors space-y-1">
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Sparkles size={14} className="text-indigo-400 shrink-0" />
                      <span>{h.title}</span>
                    </div>
                    <div className="text-xs font-semibold text-cyan-400 font-mono">{h.award}</div>
                    <div className="text-xs text-slate-400 leading-relaxed pt-1">{h.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="space-y-8 scroll-mt-24">
          <div className="border-b border-white/10 pb-4">
            <div className="text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-2">
              <BookOpen size={14} className="text-indigo-400" />
              <span>Specialized Certifications</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">Professional Certifications</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((c, idx) => (
              <div key={idx} className="glass-card rounded-2xl border border-white/5 hover:border-indigo-500/40 p-6 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="text-indigo-400 font-semibold">{c.issuer}</span>
                    <span>{c.duration}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-2 leading-snug">{c.title}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{c.desc}</p>
                </div>
                <div className="text-[11px] font-mono text-slate-400 pt-2 border-t border-white/5">
                  Completed: {c.date}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RECRUITER CONTACT SECTION */}
        <section id="contact" className="space-y-8 scroll-mt-24">
          <div className="glass-card rounded-3xl border border-cyan-500/30 p-8 sm:p-12 relative overflow-hidden bg-gradient-to-br from-slate-900 via-[#070b16] to-[#0c1426]">
            <div className="max-w-3xl space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30">
                <Send size={12} />
                <span>Let's Build Something High-Impact</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Ready to contribute to <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">high-scale engineering teams</span>.
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                I am actively interviewing for <strong className="text-white">Software Development Engineer (SDE-1), Full-Stack Systems Engineer</strong>, and <strong className="text-white">AI Systems</strong> roles. Open to immediate on-site, hybrid, and remote opportunities across India and globally.
              </p>

              {/* Direct Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-950/80 p-4 rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-mono">Direct Email</div>
                      <a href="mailto:himankbatra2005@gmail.com" className="text-sm font-bold text-white hover:text-cyan-400 transition-colors">
                        himankbatra2005@gmail.com
                      </a>
                    </div>
                  </div>
                  <button 
                    onClick={copyEmail}
                    className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 transition-colors"
                    title="Copy Email"
                  >
                    {copied ? <Check size={16} className="text-cyan-400" /> : <Copy size={16} />}
                  </button>
                </div>

                <div className="bg-slate-950/80 p-4 rounded-xl border border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">Direct Phone</div>
                    <a href="tel:+918080586469" className="text-sm font-bold text-white hover:text-indigo-400 transition-colors">
                      +91 8080586469
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Channels Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a 
                  href="https://github.com/Himank1-tech" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 text-white text-xs font-semibold transition-all flex items-center gap-2"
                >
                  <Github size={14} />
                  <span>github.com/Himank1-tech</span>
                </a>

                <a 
                  href="https://linkedin.com/in/himank-batra" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 text-indigo-300 text-xs font-semibold transition-all flex items-center gap-2"
                >
                  <Linkedin size={14} />
                  <span>linkedin.com/in/himank-batra</span>
                </a>

                <a 
                  href="https://leetcode.com/u/Himanki-tech" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 text-amber-300 text-xs font-semibold transition-all flex items-center gap-2"
                >
                  <Code2 size={14} />
                  <span>leetcode.com/u/Himanki-tech</span>
                </a>
              </div>

              {/* Direct Message Dispatch Form */}
              <form onSubmit={handleSendEmail} className="pt-4 space-y-3 max-w-xl">
                <div className="text-xs font-mono text-slate-400">Quick Outreach Note:</div>
                <input 
                  type="text" 
                  placeholder="Subject (e.g. SDE Opportunity at [Company])"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  className="w-full bg-slate-950/90 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
                <textarea 
                  rows={3}
                  placeholder="Your message or job description link..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full bg-slate-950/90 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20 flex items-center gap-1.5"
                >
                  <Send size={13} />
                  <span>Send Direct Email Message</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8 px-6 sm:px-12 text-center text-xs text-slate-500 font-mono space-y-2">
        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400">
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <span>&bull;</span>
          <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
          <span>&bull;</span>
          <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
          <span>&bull;</span>
          <a href="#education" className="hover:text-cyan-400 transition-colors">Education</a>
          <span>&bull;</span>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
        <p className="text-[11px] text-slate-500">
          &copy; {new Date().getFullYear()} Himank Sachin Batra. Engineered with React 18, Vite & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}
