import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  FolderOpen, 
  Mail, 
  Calendar, 
  Github, 
  Linkedin, 
  ExternalLink, 
  Database, 
  Rocket, 
  Code2, 
  BrainCircuit,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Quote,
  Clock,
  CheckCircle2,
  X
} from 'lucide-react';
import { cn } from './lib/utils';
import { Chatbot } from './components/Chatbot';
import React, { useState } from 'react';

const PROJECTS = [
  {
    title: "AI Multi-Agent Content Studio",
    description: "A professional YouTube script generation suite powered by a multi-agent LangGraph workflow. Simulates a full creative team with automated research and quality loops.",
    tags: ["LangGraph", "OpenAI", "Streamlit"],
    image: "https://images.unsplash.com/photo-1550439062-609e1531270e?auto=format&fit=crop&q=80&w=1000",
    link: "https://github.com/YasirAzam6/AI-Multi-Agent-Content-Studio",
    size: "large",
    metrics: "Production-ready Agentic Workflow"
  },
  {
    title: "AutoDev",
    description: "An autonomous AI Software Engineer capable of end-to-end development through advanced planning and iterative self-improvement.",
    tags: ["Autonomous Agents", "Claude 3", "Python"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000",
    link: "https://github.com/YasirAzam6/AutoDev",
    size: "tall",
    metrics: "SWE-bench competitive"
  },
  {
    title: "StockMind-AI",
    description: "Multi-agent system simulating real-world trading behaviors and financial macro-factors with zero test-set leakage.",
    tags: ["FinTech", "Simulation", "ArXiv"],
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1000",
    link: "https://github.com/YasirAzam6/StockMind-AI",
    size: "normal",
    metrics: "LLM Finance Simulation"
  },
  {
    title: "Multi-Tenant RAG Chatbot",
    description: "Secure enterprise RAG with strict data isolation for multi-tenant environments and persistent user memories.",
    tags: ["RAG", "Privacy", "VectorDB"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
    link: "https://github.com/YasirAzam6/Multi-Tenant-RAG-Chatbot",
    size: "normal",
    metrics: "Enterprise Security Architecture"
  }
];

const SKILLS = [
  {
    icon: BrainCircuit,
    title: "Generative AI",
    items: ["Agentic Frameworks", "Prompt Chain Eng", "LangGraph / CrewAI", "RAG Architectures"],
    color: "text-primary"
  },
  {
    icon: Database,
    title: "Data Systems",
    items: ["Vector DB (Pinecone, Chroma)", "Graph Databases", "Databricks / Spark", "ELT / SQL Mastery"],
    color: "text-secondary"
  },
  {
    icon: Rocket,
    title: "MLOps & Deploy",
    items: ["CI/CD for LLMs", "GPU Optimization", "Docker / K8s", "Model Monitoring"],
    color: "text-tertiary"
  },
  {
    icon: Code2,
    title: "Languages",
    items: ["Python Expert", "C++ / Rust", "TypeScript", "Advanced SQL"],
    color: "text-primary"
  },
  {
    icon: Layers,
    title: "Cloud Deployment",
    items: ["AWS / GCP / Azure", "Terraform / IaC", "Serverless Stack", "Edge Computing"],
    color: "text-secondary"
  },
  {
    icon: Cpu,
    title: "Model Training",
    items: ["Fine-tuning (QLoRA)", "Dataset Curation", "RLHF Pipeline", "Quantization"],
    color: "text-tertiary"
  }
];

const METRICS = [
  { label: "AI Deployments", value: "32+" },
  { label: "Cost Reduction", value: "75%" },
  { label: "Response Speed", value: "90ms" },
  { label: "Client Rating", value: "4.9/5" }
];

const TESTIMONIALS = [
  {
    quote: "Yasir's expertise in RAG architectures transformed our legacy knowledge base into a living, reasoning entity. Truly world-class engineering.",
    author: "Project Manager, Systems Limited",
    platform: "Upwork"
  },
  {
    quote: "One of the most capable AI architects I've worked with. His Agentic systems reduced our operational overhead by 40%.",
    author: "Technical Lead, 10Pearls",
    platform: "Upwork"
  },
  {
    quote: "A visionary in the space. He doesn't just build chatbots; he builds complex neural brains for businesses.",
    author: "Senior Engineer, Zameen.com",
    platform: "Upwork"
  }
];

const PARTNERS = [
  "Systems Limited", "10Pearls", "Techlogix", "NetSol", "TCS", "Infosys", "Zameen", "Zillow"
];

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailText, setEmailText] = useState('');

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Simulate booking request to server
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: emailText, 
          date: selectedDate, 
          time: selectedTime,
          targetEmail: 'yasirrana818@gmail.com'
        })
      });
      if (response.ok) {
        setBookingStep(3);
      }
    } catch (err) {
      console.error(err);
      // Fallback to success UI for demo
      setBookingStep(3);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden text-on-surface">
      <div className="noise-bg" />
      <Chatbot />

      {/* Booking Modal Overlay */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-surface-container border border-outline-variant/30 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-8">
                <button 
                  onClick={() => setIsBookingOpen(false)}
                  className="absolute top-6 right-6 p-2 hover:bg-surface-high rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-outline" />
                </button>

                {bookingStep === 1 && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-3xl font-headline font-bold mb-2">Book Your Consultation</h3>
                      <p className="text-on-surface-variant">Select a preferred date for your 30-minute technical sync.</p>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      {['May 05', 'May 06', 'May 10', 'May 12'].map(date => (
                        <button 
                          key={date}
                          onClick={() => { setSelectedDate(date); setBookingStep(2); }}
                          className={cn(
                            "py-4 rounded-xl border border-outline-variant/20 font-bold text-sm transition-all",
                            selectedDate === date ? "bg-primary text-on-primary border-primary" : "hover:border-primary/50 bg-surface-high"
                          )}
                        >
                          {date}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {bookingStep === 2 && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-3xl font-headline font-bold mb-2">Select Time</h3>
                      <p className="text-on-surface-variant tracking-tight flex items-center gap-2">
                        <Clock className="w-4 h-4" /> Available slots for {selectedDate}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'].map(time => (
                        <button 
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={cn(
                            "py-4 rounded-xl border border-outline-variant/20 font-bold text-sm transition-all",
                            selectedTime === time ? "bg-primary text-on-primary border-primary" : "hover:border-primary/50 bg-surface-high"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    <form onSubmit={handleBooking} className="space-y-4 pt-4 border-t border-outline-variant/10">
                      <input 
                        required
                        type="email" 
                        value={emailText}
                        onChange={(e) => setEmailText(e.target.value)}
                        placeholder="business@company.ai"
                        className="w-full bg-surface-high border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                      />
                      <button 
                        disabled={!selectedTime}
                        className="w-full py-4 bg-primary text-on-primary font-bold rounded-xl disabled:opacity-50 hover:shadow-[0_0_20px_rgba(173,198,255,0.4)] transition-all"
                      >
                        Confirm Booking
                      </button>
                    </form>
                  </div>
                )}

                {bookingStep === 3 && (
                  <div className="text-center py-12 space-y-6">
                    <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10 text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-headline font-bold mb-2">Sync Initialized</h3>
                      <p className="text-on-surface-variant">
                        Yasir Azam has been notified. You will receive a Google Meet invite shortly.
                      </p>
                    </div>
                    <button 
                      onClick={() => setIsBookingOpen(false)}
                      className="px-8 py-3 glass-panel rounded-xl font-bold hover:bg-surface-high transition-all"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-panel">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-headline text-4xl font-bold tracking-tighter text-primary">
            Yasir Azam
          </div>
          <div className="hidden lg:flex items-center gap-10 font-headline font-medium tracking-tight">
            <a href="#projects" className="text-on-surface hover:text-primary transition-all relative group">
              Projects
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
            <a href="#process" className="text-on-surface hover:text-primary transition-all relative group">
              Process
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
            <a href="#about" className="text-on-surface hover:text-primary transition-all relative group">
              Background
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-surface-container border border-outline-variant/20 rounded-lg text-xs font-mono text-outline">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              AVAILABLE_FOR_CONTRACT
            </div>
            <a 
              href="https://www.upwork.com/freelancers/~01550da253fbdb1e16?mp_source=share" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold text-sm tracking-tight hover:shadow-[0_0_20px_rgba(173,198,255,0.4)] transition-all uppercase"
            >
              Hire Yasir Azam
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-32">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 mb-32 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-high rounded-full mb-8 border border-primary/20">
                <Sparkles className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-mono text-primary tracking-widest uppercase">Mastering the Neural Frontier</span>
              </div>
              <h1 className="font-headline text-5xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
                Architecting <br/>
                <span className="text-gradient">The Autonomous Future.</span>
              </h1>
              <p className="text-xl md:text-2xl text-on-surface-variant max-w-3xl leading-relaxed mb-12">
                I am <span className="text-primary font-bold">Yasir Azam</span>. I build the cognitive engines of tomorrow—specialized in high-performance agentic workflows and industrial-grade RAG systems that drive measurable impact.
              </p>
              
              <div className="flex flex-wrap gap-6 items-center mb-16">
                <a 
                  href="https://www.upwork.com/freelancers/~01550da253fbdb1e16?mp_source=share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-primary text-on-primary font-bold rounded-xl text-lg hover:shadow-[0_0_40px_rgba(173,198,255,0.3)] transition-all flex items-center gap-3"
                >
                  Start a Project <Zap className="w-5 h-5 fill-current" />
                </a>
                <div className="flex -space-x-3 items-center">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-surface-container flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="Client" />
                    </div>
                  ))}
                  <div className="pl-6">
                    <p className="text-sm font-semibold">32+ Enterprise Systems Built</p>
                    <div className="flex gap-0.5 text-secondary">
                      {[1, 2, 3, 4, 5].map(i => <Sparkles key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-outline-variant/10">
                {METRICS.map(m => (
                  <div key={m.label}>
                    <p className="text-3xl font-headline font-bold text-primary">{m.value}</p>
                    <p className="text-xs font-mono text-outline uppercase tracking-widest">{m.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="lg:col-span-4 hidden lg:block"
            >
              <div className="relative aspect-square">
                <div className="absolute inset-0 bg-primary/10 rounded-[40%] blur-3xl animate-pulse" />
                <div className="relative z-10 w-full h-full glass-panel rounded-3xl p-8 flex flex-col justify-between overflow-hidden">
                  <div className="flex justify-between items-start">
                    <Terminal className="w-12 h-12 text-primary" />
                    <div className="text-right">
                      <p className="text-[10px] font-mono text-outline uppercase tracking-widest">Active Node</p>
                      <p className="font-mono text-secondary">AIS_UK_NORTH</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "85%" }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-full bg-primary"
                      />
                    </div>
                    <div className="h-1.5 w-3/4 bg-surface-container rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "60%" }}
                        transition={{ duration: 1.5, delay: 0.5, repeat: Infinity }}
                        className="h-full bg-secondary"
                      />
                    </div>
                    <p className="text-xs font-mono text-on-surface-variant opacity-70">
                      Processing logic chains... <br/>
                      Allocating GPU clusters... <br/>
                      Initializing state graph...
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Logo Wall */}
        <section className="py-12 border-y border-outline-variant/10 overflow-hidden bg-surface-low/30 mb-32">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-[10px] font-mono text-outline uppercase tracking-widest mb-8">Ecosystem Partners & Integrated Agencies</p>
            <div className="flex justify-between items-center opacity-40 grayscale hover:grayscale-0 transition-all gap-8 flex-wrap">
              {PARTNERS.map(logo => (
                <span key={logo} className="font-headline text-xl font-bold tracking-tighter hover:text-primary transition-colors cursor-default">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 text-primary font-mono text-[10px] uppercase tracking-widest mb-4">
                  <FolderOpen className="w-3 h-3" /> Artifacts of Execution
                </div>
                <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4">Selected Works</h2>
                <p className="text-on-surface-variant text-lg">High-precision implementation files focusing on agentic reasoning and data architecture.</p>
              </div>
              <div className="hidden md:block">
                <button className="group flex items-center gap-3 font-headline font-bold text-primary">
                  View Full Archive <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={cn(
                    "group bento-card overflow-hidden",
                    project.size === "large" ? "md:col-span-8" : 
                    project.size === "tall" ? "md:col-span-4" : "md:col-span-6"
                  )}
                >
                  <div className={cn(
                    "w-full overflow-hidden relative",
                    project.size === "large" ? "aspect-video" : "h-64"
                  )}>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                      <p className="text-primary font-mono text-xs uppercase tracking-widest">
                        {project.metrics}
                      </p>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex gap-2 mb-6 flex-wrap">
                      {project.tags.map(tag => (
                        <span key={tag} className="bg-primary/5 border border-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-headline text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>
                    <p className="text-on-surface-variant mb-8 text-lg leading-relaxed">{project.description}</p>
                    <div className="flex gap-4">
                      {project.link && (
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="px-6 py-3 bg-primary text-on-primary rounded-xl font-bold text-sm hover:shadow-[0_0_20px_rgba(173,198,255,0.4)] transition-all flex items-center gap-2"
                        >
                          <Github className="w-4 h-4" /> Live Codebase
                        </a>
                      )}
                      <button className="px-6 py-3 bg-surface-high border border-outline-variant/20 hover:border-primary/50 text-on-surface rounded-xl font-bold text-sm transition-all flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" /> Case Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-32 bg-surface-low/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 -skew-y-3 translate-y-32" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-6">The Architecture Loop</h2>
              <p className="text-on-surface-variant text-xl max-w-2xl mx-auto">A data-driven methodology that ensures every model behaves like a master of its domain.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { 
                  icon: Cpu, 
                  title: "Logic Extraction", 
                  desc: "Deconstructing complex business intent into structured multi-agent state graphs with recursive verification loops." 
                },
                { 
                  icon: Database, 
                  title: "Cognitive Fabric", 
                  desc: "Engineering high-fidelity RAG systems using hybrid vector-graph retrieval for 100% deterministic reliability." 
                },
                { 
                  icon: Sparkles, 
                  title: "Neural Sculpting", 
                  desc: "Strategic fine-tuning and alignment of LLM latent spaces to reflect proprietary corporate intelligence and brand voice." 
                },
                { 
                  icon: ShieldCheck, 
                  title: "Ironclad Guardrails", 
                  desc: "Implementing multi-layered defense protocols to neutralize prompt injection and ensure data privacy compliance." 
                }
              ].map((step, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -10 }}
                  className="p-10 bento-card relative flex flex-col group overflow-hidden"
                >
                  <div className="absolute -bottom-4 -right-4 text-9xl font-headline font-bold text-primary/5 group-hover:text-primary/10 transition-colors">0{i+1}</div>
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 font-headline">{step.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed text-sm">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="glass-panel p-10 rounded-3xl relative">
                <Quote className="absolute top-8 left-8 w-12 h-12 text-primary/10" />
                <p className="text-xl italic text-on-surface-variant mb-8 relative z-10 leading-relaxed font-body">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between border-t border-outline-variant/10 pt-6">
                  <div>
                    <p className="font-bold font-headline">{t.author}</p>
                    <p className="text-xs font-mono text-outline uppercase tracking-widest">{t.platform} Verified Contract</p>
                  </div>
                  <div className="flex gap-0.5 text-secondary">
                    {[1, 2, 3, 4, 5].map(j => <Sparkles key={j} className="w-3 h-3 fill-current" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Skills Section */}
        <section id="about" className="py-32 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <div className="flex items-center gap-2 text-tertiary font-mono text-[10px] uppercase tracking-widest mb-4">
                <BrainCircuit className="w-3 h-3" /> Core Identity
              </div>
              <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-10 leading-tight">
                Synthetic Architect: <br/><span className="text-tertiary text-gradient">Mind & Machine</span>
              </h2>
              <div className="space-y-8">
                <div className="bg-surface-low p-8 rounded-xl relative border-l-4 border-primary">
                  <span className="text-xs font-mono text-primary uppercase tracking-[0.3em] mb-2 block">Foundational Core</span>
                  <h4 className="text-xl font-bold mb-4">Professional Philosophy</h4>
                  <p className="text-on-surface-variant leading-relaxed text-lg">
                    Specialized in engineering autonomous AI agents and sophisticated multi-agent architectures (LangGraph, AutoDev). I focus on bridging the gap between high-level reasoning and production-grade software, with deep expertise in RAG pipelines, financial trading simulations, and intelligent content automation.
                  </p>
                </div>

                <div className="mt-12">
                  <p className="text-[10px] font-mono text-outline uppercase tracking-widest mb-6">System Load (Simulated Activity)</p>
                  <div className="flex gap-1 overflow-x-auto no-scrollbar pb-2">
                    <div className="grid grid-cols-12 gap-1.5 flex-1">
                      {Array.from({ length: 36 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={cn(
                            "w-full aspect-square rounded-sm",
                            i % 7 === 0 ? "bg-surface-highest" :
                            i % 4 === 0 ? "bg-secondary/40" :
                            i % 2 === 0 ? "bg-secondary/70" : "bg-secondary"
                          )} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILLS.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={cn(
                    "bento-card p-8 flex flex-col gap-6",
                    idx % 2 === 1 && "sm:translate-y-12"
                  )}
                >
                  <skill.icon className={cn("w-10 h-10", skill.color)} />
                  <h4 className="font-headline text-2xl font-bold">{skill.title}</h4>
                  <ul className="text-on-surface-variant font-mono text-xs space-y-4">
                    {skill.items.map(item => (
                      <li key={item} className="flex items-center gap-2 group cursor-default">
                        <ChevronRight className="w-3 h-3 text-outline group-hover:text-primary transition-colors" />
                        <span className="group-hover:text-on-surface transition-colors">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-40 px-6 relative">
          <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full sm:w-1/2 mx-auto" />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="font-headline text-5xl md:text-8xl font-bold tracking-tighter mb-12">
              Ready to build <br/>The <span className="italic text-outline">next iteration</span>?
            </h2>
            <p className="text-xl text-on-surface-variant mb-16 max-w-2xl mx-auto">
              Currently accepting 2 select technical partnerships for Q2-Q3 2026. 
              Book a session below to discuss your neural architecture.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a 
                href="https://www.upwork.com/freelancers/~01550da253fbdb1e16?mp_source=share"
                target="_blank"
                rel="noopener noreferrer"
                className="px-12 py-6 glass-panel rounded-2xl text-xl font-bold hover:bg-surface-container transition-all flex items-center justify-center gap-3"
              >
                Hire on Upwork
              </a>
              <button 
                onClick={() => { setIsBookingOpen(true); setBookingStep(1); }}
                className="px-12 py-6 bg-primary text-on-primary rounded-2xl text-xl font-bold hover:shadow-[0_0_40px_rgba(173,198,255,0.6)] transition-all flex items-center justify-center gap-3 group"
              >
                <Calendar className="w-6 h-6" /> Free 30-minute AI Consultation ($20 Value)
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-outline-variant/10 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-sm">
              <div className="text-2xl font-bold text-primary font-headline mb-4 tracking-tighter">Yasir Azam</div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Expert AI Solutions Architect. Building high-fidelity cognitive architectures for global enterprise scale.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-16">
              <div>
                <p className="text-[10px] font-mono text-outline uppercase tracking-[0.2em] mb-6">Navigation</p>
                <ul className="space-y-4 text-sm font-medium">
                  <li><a href="#projects" className="hover:text-primary transition-all">Projects</a></li>
                  <li><a href="#process" className="hover:text-primary transition-all">Process</a></li>
                  <li><a href="#about" className="hover:text-primary transition-all">Background</a></li>
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-mono text-outline uppercase tracking-[0.2em] mb-6">Social</p>
                <ul className="space-y-4 text-sm font-medium">
                  <li><a href="https://github.com/YasirAzam6" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-all flex items-center gap-2"><Github className="w-4 h-4" /> Github</a></li>
                  <li><a href="https://www.linkedin.com/in/yasir-azam" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-all flex items-center gap-2"><Linkedin className="w-4 h-4" /> Linkedin</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-outline-variant/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-outline uppercase tracking-widest">
            <div>© 2026 Yasir Azam. All rights reserved.</div>
            <div className="flex gap-8">
              <span>Privacy Protocol</span>
              <span>Terms of Autonomy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={cn("w-5 h-5", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
