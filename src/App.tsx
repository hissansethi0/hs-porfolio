import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Layers, 
  Code2, 
  Laptop, 
  Smartphone, 
  MapPin, 
  Mail, 
  ExternalLink, 
  BookOpen, 
  Star, 
  ChevronRight, 
  Sparkles, 
  Menu, 
  X, 
  ArrowUp, 
  Check, 
  Copy, 
  Terminal, 
  Send,
  Monitor,
  Heart
} from 'lucide-react';

// --- Types ---
interface Project {
  id: string;
  name: string;
  website: string;
  category: 'websites' | 'tools';
  description: string;
  features: string[];
  tech: string[];
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  comment: string;
  rating: number;
}

// --- SVG TikTok Logo & Custom Branding ---
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

// Logo Component with automatic image fallback
function BrandLogo({ className = "h-8" }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/logo.jpeg"
        alt="HS-Programmer"
        className={className}
        onError={() => setImgError(true)}
        referrerPolicy="no-referrer"
      />
    );
  }

  // Exact reproduction of the HS-Programmer logo visually as direct SVG
  return (
    <div className="flex items-center gap-2 select-none">
      <svg className="w-10 h-10" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Left bracket `<` */}
        <path d="M45 25L15 50L45 75" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Intertwined HS Lettering */}
        {/* Blue 'H' Portion */}
        <path d="M65 25V75M65 50H95M95 25V50" stroke="#1DA1F2" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Blue 'S' Portion */}
        <path d="M95 50C110 50 120 40 120 35C120 28 110 25 100 25C90 25 85 30 85 35" stroke="#1DA1F2" strokeWidth="10" strokeLinecap="round" />
        <path d="M95 50C80 50 70 60 70 65C70 72 80 75 90 75C105 75 120 70 120 60V75" stroke="#1DA1F2" strokeWidth="10" strokeLinecap="round" />
        
        {/* Dark Left Leg Accent */}
        <path d="M65 65V75" stroke="#1b1f28" strokeWidth="10" strokeLinecap="round" />

        {/* Right bracket `>` */}
        <path d="M140 25L170 50L140 75" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="flex flex-col">
        <span className="font-sans font-extrabold tracking-widest text-[#FFFFFF] text-sm md:text-base leading-none">
          HS-PROGRAMMER
        </span>
        <span className="text-[10px] text-[#1DA1F2] tracking-widest uppercase font-mono mt-0.5">
          Premium Dev
        </span>
      </div>
    </div>
  );
}

// Canvas Particles Effect
function CanvasParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
    }> = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Initialize particles
    const particleCount = Math.min(60, Math.floor((window.innerWidth * window.innerHeight) / 25000));
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Gentle grid layout lines for tech look
      ctx.strokeStyle = 'rgba(29, 161, 242, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 100;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw and update particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(29, 161, 242, ${p.alpha})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        // Loop boundaries
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'All' | 'websites' | 'tools'>('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formMessage, setFormMessage] = useState('');
  
  // Custom interactive Code Playground State
  const [playgroundCmd, setPlaygroundCmd] = useState('');
  const [playgroundLogs, setPlaygroundLogs] = useState<string[]>([
    "// Welcome to HS-Programmer Sandbox",
    "// Feel free to invoke Hissan's code utility helpers below.",
    "// Custom helper command suggestions: help, skills, contact, status"
  ]);

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // References for scroll spy
  const sectionRefs = {
    home: useRef<HTMLElement>(null),
    about: useRef<HTMLElement>(null),
    skills: useRef<HTMLElement>(null),
    projects: useRef<HTMLElement>(null),
    services: useRef<HTMLElement>(null),
    blog: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  };

  // Simulated Loading state progression
  useEffect(() => {
    const start = Date.now();
    const duration = 2400; // 2.4s loading
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(100, Math.floor((elapsed / duration) * 100));
      setLoadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 300);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const currScroll = window.scrollY + 160;
      for (const [section, ref] of Object.entries(sectionRefs)) {
        const el = ref.current;
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (currScroll >= top && currScroll < bottom) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hissansethi0@gmail.com');
    setCopiedEmail(true);
    triggerToast("Email address copied to clipboard!", "success");
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handlePlaygroundSubmit = (e: FormEvent) => {
    e.preventDefault();
    const query = playgroundCmd.trim().toLowerCase();
    if (!query) return;

    let res = "";
    if (query === 'help') {
      res = "Available commands:\n  help        - List helper commands\n  skills      - Outputs detailed technical proficiencies\n  contact     - Display Peshawar HQ communications metrics\n  status      - Current freelance availability stats\n  clear       - Wipe log interface";
    } else if (query === 'skills') {
      res = "CORE COMPETENCIES:\n  [HTML / CSS / JavaScript]  ➔  100% Expert\n  [TypeScript / React / Node] ➔ Production Ready\n  [Mobile App Optimization]  ➔ High Core Web Vitals";
    } else if (query === 'contact') {
      res = "FREELANCE COMMUNICATIONS MAP:\n  Location: Peshawar, Pakistan (GMT+5)\n  Direct Mail: hissansethi0@gmail.com\n  Active Response SLA: < 12 Hours Worldwide";
    } else if (query === 'status') {
      res = "SYSTEM METRICS:\n  Freelance Status: AVAILABLE ✓\n  Weekly Load: 2 slots remaining for Q2-Q3 2026\n  Location Status: High-Performance Student Coder";
    } else if (query === 'clear') {
      setPlaygroundLogs([]);
      setPlaygroundCmd('');
      return;
    } else {
      res = `HS-Command '${query}' not indexed. Type 'help' to audit system instructions.`;
    }

    setPlaygroundLogs(prev => [...prev, `> ${playgroundCmd}`, res]);
    setPlaygroundCmd('');
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const name = formData.get('name') as string;
    const message = formData.get('message') as string;

    // Simple validation
    if (!email || !name || !message) {
      setFormStatus('error');
      setFormMessage('Please fill in all required fields.');
      triggerToast('All fields are required.', 'info');
      return;
    }

    try {
      const response = await fetch('https://formspree.io/f/xvzneyqg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject: formData.get('subject') || 'New Hire Request',
          message
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormMessage('Thank you! Hissan Sethi will get in touch with you shortly.');
        triggerToast('Message sent successfully!', 'success');
        // Reset form
        (e.target as HTMLFormElement).reset();
      } else {
        setFormStatus('error');
        setFormMessage('Something went wrong. Please check your connection and try again.');
        triggerToast('Unable to deliver message.', 'info');
      }
    } catch (err) {
      setFormStatus('error');
      setFormMessage('Failed to transmit. Direct mailing hissansethi0@gmail.com is fully online.');
      triggerToast('Communication timeout.', 'info');
    }
  };

  const scrollToRef = (ref: React.RefObject<HTMLElement | null>) => {
    if (ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 80,
        behavior: 'smooth'
      });
      setMenuOpen(false);
    }
  };

  // --- Dynamic Structured Data Injects ---
  const projects: Project[] = [
    {
      id: 'hs-cloud',
      name: 'HS Cloud',
      website: 'https://hs-cloud.netlify.app',
      category: 'websites',
      description: 'A free cloud storage platform that provides users with 10GB of secure cloud storage. Features file management, accessibility across devices, fast uploads, simple interface, and scalable storage options.',
      features: ['10GB Free Storage', 'Fast Uploads', 'Secure Storage', 'Device Accessibility', 'User-Friendly Interface'],
      tech: ['React', 'Tailwind CSS', 'IndexedDB API', 'Cloud Infrastructure', 'Web Storage API']
    },
    {
      id: 'hs-weathering',
      name: 'HS Weathering',
      website: 'https://hs-weathering.netlify.app',
      category: 'websites',
      description: 'A weather application focused on Pakistan, providing real-time forecasts, weather insights, city-based weather tracking, temperature monitoring and easy-to-read weather information.',
      features: ['Pakistan Weather Data', 'Real-Time Updates', 'City Search', 'Forecast Tracking', 'Responsive Design'],
      tech: ['Geocoding API', 'Weather Forecast API', 'React Hooks', 'Responsive Charts']
    },
    {
      id: 'hs-calculation',
      name: 'HS Calculation',
      website: 'https://hs-calculation.netlify.app',
      category: 'tools',
      description: 'A smart mathematical calculation tool designed to help students and professionals perform quick and accurate calculations efficiently.',
      features: ['Fast Calculations', 'User Friendly', 'Mathematical Tools', 'Accurate Results', 'Mobile Optimized'],
      tech: ['Expression Evaluator', 'React State', 'Flexbox/Grid layout', 'Scientific Modes']
    },
    {
      id: 'hs-mobile-marketing',
      name: 'HS Mobile Marketing',
      website: 'https://hs-mobile-marketing.netlify.app',
      category: 'websites',
      description: 'A mobile marketplace platform helping users buy, sell and discover mobile devices easily with a clean and modern experience.',
      features: ['Buy & Sell Phones', 'Product Listings', 'User-Friendly Interface', 'Mobile Optimized', 'Fast Navigation'],
      tech: ['Tailwind Cards', 'Search Queries', 'Responsive Image CDN', 'Freelance Prototyping']
    }
  ];

  const services: Service[] = [
    {
      id: 'srv-1',
      title: 'Business Website Development',
      description: 'Increase sales with robust business platforms styled carefully to reflect luxury trust.',
      benefits: ['Optimized Lead Funnels', 'Pristine Desktop & Mobile Layouts', 'Integrated Web Security Solutions']
    },
    {
      id: 'srv-2',
      title: 'Portfolio Website Creation',
      description: 'Sleek, high-impact representations for designers, tech figures, and executives aiming to establish premium presence.',
      benefits: ['Fast, Modern Animations', 'Elegant Typography Choices', 'Optimized Scroll Engagement']
    },
    {
      id: 'srv-3',
      title: 'Landing Page Design',
      description: 'Conversion-driven design crafted strictly to turn curious traffic into paying customers.',
      benefits: ['Clear Hierarchy CTA Structures', 'Subtle Micro-Interactions', 'Lightweight Load Footprint']
    },
    {
      id: 'srv-4',
      title: 'Website Maintenance & Updates',
      description: 'Continuous validation, platform updates, and dependency maintenance preventing layout breaks.',
      benefits: ['Weekly Safety Audits', 'Immediate Layout Patches', 'Speed Recovery Checks']
    },
    {
      id: 'srv-5',
      title: 'Custom Web Applications',
      description: 'Custom React interfaces handling advanced requirements with state management and dynamic logic.',
      benefits: ['Scalable Hook Structures', 'Responsive Database Pipelines', 'Pristine Code Architecture']
    },
    {
      id: 'srv-6',
      title: 'Mobile-Friendly Optimization',
      description: 'Upgrading slow desktop layouts into fluid, hyper-responsive mobile masterpieces.',
      benefits: ['High Core Web Vitals Ratings', 'Touch-friendly Target Heights', 'Smooth Page Transition Effects']
    }
  ];

  const blogPosts: BlogPost[] = [
    {
      id: 'blog-1',
      title: 'Mastering Modern Web Development in 2026',
      excerpt: 'Learn the exact stack required to build blazing fast web experiences with React, Vite, and tailwindCSS.',
      category: 'Web Development',
      date: 'June 18, 2026',
      readTime: '5 min read',
      content: `Web development in 2026 has progressed beyond simple layout tricks. To build high-impact production platforms, developers must embrace compiling systems that completely eliminate hydration overhead. 

Key performance architectures include:
• React 19 Client Actions for managing complex server states seamlessly.
• CSS-compiled engines that parse styling definitions at compile-time instead of blocking paint routines.
• Lazy loading dynamic libraries to preserve precious main-thread execution time.

As a student developer based in Peshawar, I enforce these high-performance principles across all regional and international freelance projects. This ensures clients obtain extreme value.`
    },
    {
      id: 'blog-2',
      title: '5 Essential JavaScript Tips to Write Cleaner Code',
      excerpt: 'Enhance your daily coding style with modern ES Next features that prevent common memory leaks and improve readability.',
      category: 'JavaScript Tips',
      date: 'May 28, 2026',
      readTime: '4 min read',
      content: `Clean JavaScript is the foundation of beautiful web applications. By mastering fundamental optimizations, your React platforms run faster and are significantly easier to scale:

1. Use Optional Chaining safely without cluttering statements with '&&' checks.
2. Replace nested loops with highly performant Map structures for O(1) lookups.
3. Memoize computed values strictly using React hook structures to prevent infinite rendering cycles.
4. Implement AbortController to terminate stale network requests, especially inside search input triggers.
5. Use primitive key values inside arrays to keep React's virtual DOM reconciliation optimal.`
    },
    {
      id: 'blog-3',
      title: 'How Freelancing is Changing for Student Programmers',
      excerpt: 'An insider look into remote freelance dynamics, balancing university schedules, and building global client relationships.',
      category: 'Freelancing',
      date: 'May 10, 2026',
      readTime: '6 min read',
      content: `Navigating university computer science classes while delivering business platforms for absolute global clients is a challenging but immense journey.

The system for student freelance success relies on:
• Extreme Communication Transparency: Responding to client enquiries in under 12 hours builds deep trust.
• Reliable Deadlines: Packaging features as small weekly releases instead of one risky delivery.
• Luxury Craft: Building bespoke visual identities (using tailored Typography instead of generic templates) distinguishes you from the crowd.

Hissan Sethi (HS-Programmer) provides full transparency, assuring world-class results for clients in North America, Europe, and Asia.`
    },
    {
      id: 'blog-4',
      title: 'Website Optimization: Crucial Steps for Double-Speed Loads',
      excerpt: 'Step-by-step techniques to improve Core Web Vitals, minimize Largest Contentful Paint, and rank higher on Google search queries.',
      category: 'Website Optimization',
      date: 'April 19, 2026',
      readTime: '5 min read',
      content: `Slow websites completely destroy conversion statistics. If your landing page takes more than 2 seconds to load, you've likely lost 40% of potential leads.

To double load speeds immediately:
• Convert standard PNG/JPEG imagery to webp with high compression.
• Use Next-gen DNS routing servers or CDNs for all assets.
• Defer non-critical third-party analytics pixels until after key UI structures render.
• Keep CSS footprints minimal by relying on Tailwind CSS's compiled utility outputs.

By applying these optimizations to assets, Hissan Sethi helps customers guarantee fluid, instantaneous, high-ranking websites.`
    },
    {
      id: 'blog-5',
      title: 'UI/UX Design Secrets for Ultra-High Conversion',
      excerpt: 'Move beyond basic templates. Find out how custom typography hierarchy and negative space drive user action organically.',
      category: 'UI/UX Design',
      date: 'March 29, 2026',
      readTime: '5 min read',
      content: `The secret of luxury websites stems from 'Architectural Honesty'—using clean space and purposeful pairings instead of cluttered boxes and distracting visuals.

Key principles to convert visitors to customers:
1. Touch Target Density: Keeping button boundaries at a minimum of 44x44px for smooth thumb navigation on mobile screens.
2. Micro-interactions: Utilizing subtle color shifting and slide transitions on buttons to guide cursor direction.
3. Hierarchy Balance: Making primary headings extremely prominent using dark high-contrast weights while setting body summaries in highly readable muted grays.`
    },
    {
      id: 'blog-6',
      title: 'Modern Web Trends in 2026: What Lies Ahead',
      excerpt: 'An ultimate guide to real-time sync systems, fluid animations, and high fidelity aesthetic frameworks.',
      category: 'Modern Web Trends',
      date: 'February 12, 2026',
      readTime: '7 min read',
      content: `The modern web is transitioning rapidly from basic static brochures to fully immersive digital spaces.

The key aspects ruling 2026 trends are:
• Micro-animations to guide visual pacing.
• Glassmorphism overlays providing beautiful layer separation on high resolution displays.
• Native dark mode defaults preserving eye safety for long-form night browsing.
• Pure client sandboxes where visitors can test calculations or preview tools instantly.

Embracing these trends ensures your platform stands out among millions of competitors.`
    }
  ];

  const testimonials: Testimonial[] = [
    {
      id: 'test-1',
      name: 'Sarah Jenkins',
      role: 'Founder',
      location: 'London, UK',
      comment: 'Hissan delivered HS Cloud with perfect speed and responsive design. His attention to mobile-optimized UI layouts is exceptional for a student programmer. Highly recommended!',
      rating: 5
    },
    {
      id: 'test-2',
      name: 'Kashif Mehmood',
      role: 'Director',
      location: 'Islamabad, Pakistan',
      comment: 'Having a developer who responds instantly at any time makes freelance collaboration perfect. HS Weathering is incredibly clean, fast, and optimized for our target market.',
      rating: 5
    },
    {
      id: 'test-3',
      name: 'Liam Vance',
      role: 'Software Lead',
      location: 'California, USA',
      comment: 'HS Calculation showed us that Hissan Sethi has deep logical skills and writes tidy, scalable React variables. Great work ethic and very professional customer support.',
      rating: 5
    }
  ];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#1DA1F2]/30 selection:text-white font-sans overflow-x-hidden">
      {/* Dynamic Background */}
      <CanvasParticles />

      {/* Elegant Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl glass-panel-heavy shadow-2xl border border-[#1DA1F2]/30 max-w-sm"
          >
            <div className="p-2 rounded-lg bg-[#1DA1F2]/20 text-[#1DA1F2]">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white tracking-wide uppercase">Notification</p>
              <p className="text-sm text-gray-300 font-medium mt-0.5">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- PRELOADER --- */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            id="initial-loader"
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="fixed inset-0 bg-[#050505] z-50 flex flex-col items-center justify-center p-6"
          >
            <div className="w-full max-w-md flex flex-col items-center">
              {/* Logo container */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <BrandLogo className="h-16" />
              </motion.div>

              {/* Progress counter */}
              <div className="w-full bg-[#0D1117]/50 border border-white/5 h-2 rounded-full overflow-hidden relative mb-4">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#1DA1F2] to-[#58A6FF] rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${loadProgress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>

              <div className="flex justify-between w-full text-xs font-mono text-gray-400 tracking-wider">
                <span className="animate-pulse">
                  {loadProgress < 30 && "Initializing Peshawar HQ Nodes..."}
                  {loadProgress >= 30 && loadProgress < 70 && "Compiling Luxury Portfolio..."}
                  {loadProgress >= 70 && loadProgress < 100 && "Optimizing Core Web Vitals..."}
                  {loadProgress === 100 && "Ready!"}
                </span>
                <span className="text-[#1DA1F2] font-semibold">{loadProgress}%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- MAIN PAGE LAYOUT --- */}
      {!loading && (
        <div className="relative z-10 flex flex-col min-h-screen">
          
          {/* --- NAVIGATION HEADER --- */}
          <header className="fixed top-0 inset-x-0 z-40 transition-all duration-300 px-4 md:px-8 py-4">
            <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-lg">
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollToRef(sectionRefs.home); }} className="flex items-center gap-2">
                <BrandLogo />
              </a>

              {/* Desktop links */}
              <nav className="hidden md:flex items-center gap-7">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'services', label: 'Services' },
                  { id: 'blog', label: 'Blog' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToRef(sectionRefs[item.id as keyof typeof sectionRefs])}
                    className={`text-sm font-semibold tracking-wide transition-all uppercase relative py-1 ${
                      activeSection === item.id 
                        ? 'text-[#1DA1F2]' 
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <motion.span 
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1DA1F2] rounded-full"
                      />
                    )}
                  </button>
                ))}
              </nav>

              {/* Action Button */}
              <div className="hidden md:flex items-center gap-4">
                <button 
                  onClick={() => scrollToRef(sectionRefs.contact)}
                  className="px-5 py-2.5 text-xs font-bold tracking-widest text-white uppercase bg-[#1DA1F2] rounded-xl btn-luxury-gradient flex items-center gap-2"
                >
                  Hire Me Now
                  <Sparkles className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Hamburger Button */}
              <button 
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 text-white hover:text-[#1DA1F2] transition-colors focus:outline-none"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-22 inset-x-4 glass-panel-heavy rounded-2xl p-6 shadow-2xl flex flex-col gap-4 border border-white/5 md:hidden"
                >
                  {[
                    { id: 'home', label: 'Home' },
                    { id: 'about', label: 'About' },
                    { id: 'skills', label: 'Skills' },
                    { id: 'projects', label: 'Projects' },
                    { id: 'services', label: 'Services' },
                    { id: 'blog', label: 'Blog' },
                    { id: 'contact', label: 'Contact' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToRef(sectionRefs[item.id as keyof typeof sectionRefs])}
                      className={`text-left text-sm font-bold tracking-widest uppercase py-3 border-b border-white/5 last:border-none ${
                        activeSection === item.id ? 'text-[#1DA1F2]' : 'text-gray-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button 
                    onClick={() => scrollToRef(sectionRefs.contact)}
                    className="mt-2 w-full py-3.5 text-xs font-bold tracking-widest text-white uppercase bg-[#1DA1F2] rounded-xl btn-luxury-gradient flex items-center justify-center gap-2"
                  >
                    Hire Me Now
                    <Sparkles className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* --- HERO SECTION --- */}
          <section 
            id="home" 
            ref={sectionRefs.home}
            className="relative min-h-screen pt-32 pb-20 px-6 md:px-12 flex items-center justify-center overflow-hidden"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#1DA1F2]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-[#58A6FF]/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
              {/* Hero Left Content */}
              <div id="hero-content" className="lg:col-span-7 flex flex-col justify-center text-left">
                
                {/* Glowing tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1DA1F2]/30 bg-[#1DA1F2]/10 text-[#1DA1F2] text-xs font-bold tracking-widest uppercase mb-6 w-fit animate-pulse">
                  <Star className="w-3.5 h-3.5" />
                  International Web Services
                </div>

                <h1 className="font-sans font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight mb-6">
                  Turning Ideas Into <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1DA1F2] via-[#58A6FF] to-white relative">
                    Powerful Digital Experiences
                  </span>
                </h1>

                {/* Subheadline bar */}
                <div className="flex flex-wrap items-center gap-3 text-[#58A6FF] font-mono text-sm uppercase tracking-wider mb-6 bg-[#0D1117]/60 border border-white/5 py-2 px-4 rounded-xl w-fit">
                  <span>Student Programmer</span>
                  <span className="text-[#1DA1F2]/40">•</span>
                  <span>Web Developer</span>
                  <span className="text-[#1DA1F2]/40">•</span>
                  <span>Freelancer</span>
                </div>

                <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 font-light">
                  I am a passionate student programmer who builds modern, responsive and high-performance websites that help businesses grow online.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
                  <button 
                    onClick={() => scrollToRef(sectionRefs.projects)}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold tracking-widest text-xs uppercase text-white bg-[#1DA1F2] btn-luxury-gradient flex items-center justify-center gap-2 shadow-xl cursor-pointer"
                  >
                    View My Work
                    <Briefcase className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => scrollToRef(sectionRefs.contact)}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold tracking-widest text-xs uppercase text-white border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Hire Me
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1" />
                  </button>
                </div>

                {/* Statistics Counter */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 bg-[#0D1117]/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md">
                  {[
                    { val: '1+', label: 'Experience Year' },
                    { val: '4+', label: 'Projects Built' },
                    { val: '100%', label: 'Passion Driven' },
                    { val: 'Available', label: 'Freelance' }
                  ].map((stat, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-xl sm:text-2xl font-extrabold text-[#1DA1F2] leading-none mb-2">
                        {stat.val}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono tracking-wider uppercase">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Right Interactive Identity card */}
              <div className="lg:col-span-5 flex justify-center items-center relative">
                
                {/* Visual Glass Card Container with Floating Animations */}
                <div className="w-full max-w-md animate-luxury-float">
                  
                  {/* Luxury ID Badge Container */}
                  <div className="glass-panel-heavy rounded-3xl p-6 border border-white/10 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#1DA1F2]/20 rounded-full blur-3xl group-hover:bg-[#1DA1F2]/35 transition-all duration-500" />
                    
                    {/* ID Header card info */}
                    <div className="flex items-start justify-between border-b border-white/5 pb-5 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1DA1F2] to-[#0D1117] flex items-center justify-center font-bold text-[#1DA1F2]">
                          HS
                        </div>
                        <div>
                          <h3 className="font-extrabold text-white text-base tracking-wide uppercase">Hissan Sethi</h3>
                          <p className="text-[10px] font-mono text-[#58A6FF] uppercase tracking-widest mt-0.5">DEV NODE ACTIVE</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-full bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 text-[#1DA1F2] text-[9px] uppercase font-mono font-bold tracking-widest">
                        PRO FREELANCER
                      </div>
                    </div>

                    {/* Meta info layout */}
                    <div className="space-y-4 text-xs font-mono text-gray-300">
                      <div className="flex justify-between items-center bg-[#050505]/40 p-2.5 rounded-lg border border-white/5">
                        <span className="text-gray-500 uppercase">Core Status</span>
                        <span className="text-green-400 font-bold flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          ONLINE & ENGAGED
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-[#050505]/40 p-2.5 rounded-lg border border-white/5">
                        <span className="text-gray-500 uppercase">Location HQ</span>
                        <span className="text-white flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#1DA1F2]" />
                          Peshawar, PK 🇵🇰
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-[#050505]/40 p-2.5 rounded-lg border border-white/5">
                        <span className="text-gray-500 uppercase">Daily Core Tool</span>
                        <span className="text-white font-semibold flex items-center gap-1">
                          <Terminal className="w-3.5 h-3.5 text-[#58A6FF]" />
                          VS Code & Intel PC
                        </span>
                      </div>
                    </div>

                    {/* Developer Terminal Sandbox Block */}
                    <div className="mt-5 border-t border-white/5 pt-5">
                      <p className="text-[10px] font-mono text-gray-500 lowercase tracking-widest mb-2 flex items-center gap-1.5">
                        <span>Terminal Sandbox:</span>
                        <span className="text-[#1DA1F2] animate-pulse">■</span>
                      </p>
                      
                      <div className="bg-[#050505] rounded-xl p-3 border border-white/10 font-mono text-xs text-left max-h-40 overflow-y-auto">
                        {playgroundLogs.map((log, idx) => (
                          <div key={idx} className="whitespace-pre-wrap text-gray-400 mb-2 leading-relaxed">
                            {log}
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handlePlaygroundSubmit} className="mt-2.5 flex items-center bg-[#050505]/80 rounded-lg p-1.5 border border-white/5">
                        <span className="text-[#1DA1F2] font-semibold text-xs ml-1 select-none font-mono">$</span>
                        <input 
                          type="text" 
                          value={playgroundCmd} 
                          onChange={(e) => setPlaygroundCmd(e.target.value)} 
                          placeholder="Type 'help' and press Enter..." 
                          className="flex-1 bg-transparent text-white font-mono text-xs focus:ring-0 focus:outline-none border-none py-1 px-2 placeholder-gray-600"
                        />
                        <button type="submit" className="p-1 rounded bg-[#1DA1F2]/20 text-[#1DA1F2] hover:bg-[#1DA1F2]/30 transition-colors cursor-pointer">
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* --- ABOUT SECTION --- */}
          <section 
            id="about" 
            ref={sectionRefs.about}
            className="py-24 px-6 md:px-12 bg-[#08080C] relative overflow-hidden"
          >
            <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#1DA1F2]/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left Photo/Vector graphic */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-sm aspect-square glass-panel rounded-3xl p-4 border border-white/10 overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1DA1F2]/10 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Intricate decorative code vector representation */}
                    <div className="h-full w-full rounded-2xl bg-[#050505]/80 p-5 font-mono text-[10px] md:text-sm text-[#1DA1F2] overflow-hidden flex flex-col justify-between border border-white/5 leading-relaxed text-left">
                      <div>
                        <span className="text-gray-500">{"// Active Programmer Meta"}</span>
                        <div><span className="text-purple-400">const</span> developer = {"{"}</div>
                        <div className="pl-4">name: <span className="text-yellow-300">"Hissan Sethi"</span>,</div>
                        <div className="pl-4">title: <span className="text-yellow-300">"Student & Freelancer"</span>,</div>
                        <div className="pl-4">location: <span className="text-yellow-300">"Peshawar, Pakistan"</span>,</div>
                        <div className="pl-4">motive: <span className="text-yellow-300">"Modern Web Superiority"</span>,</div>
                        <div className="pl-4">activeStack: [</div>
                        <div className="pl-8"><span className="text-yellow-300">"React"</span>, <span className="text-yellow-300">"Tailwind"</span>, <span className="text-yellow-300">"Vite"</span></div>
                        <div className="pl-4">]</div>
                        <div>{"};"}</div>
                      </div>

                      <div className="mt-4 border-t border-white/5 pt-4">
                        <span className="text-purple-500">export default</span> <span className="text-green-400">HissanSethi</span>;
                      </div>

                      <div className="mt-2 text-right">
                        <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">CODE NODE PK</span>
                      </div>
                    </div>

                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#58A6FF]/20 rounded-full blur-2xl" />
                  </div>
                </div>

                {/* Right text details */}
                <div className="lg:col-span-7 flex flex-col justify-center text-left">
                  <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono mb-3">
                    Personal Identity
                  </span>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
                    A Passionate Programmer <br />
                    Based in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1DA1F2] to-[#58A6FF]">Peshawar, Pakistan</span>
                  </h2>

                  <p className="text-gray-300 text-base leading-relaxed mb-6 font-light">
                    I am Hissan Sethi, a highly motivated student programmer executing professional website development services for individuals and enterprise clients worldwide under the identity <span className="font-semibold text-white">HS-Programmer</span>.
                  </p>

                  <p className="text-gray-400 text-sm leading-relaxed mb-8">
                    My approach circles around crafting clean, modular React application setups that feature flawless mobile responsiveness. I focus heavily on delivering highly efficient solutions, minimizing bloat, and optimizing SEO patterns.
                  </p>

                  {/* Fact Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-white/5 bg-[#0D1117]/50 flex items-start gap-3">
                      <div className="p-2.5 rounded-lg bg-[#1DA1F2]/10 text-[#1DA1F2]">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wide">Base Location</h4>
                        <p className="text-xs text-gray-400 mt-1">Peshawar, Khyber Pakhtunkhwa, Pakistan</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border border-white/5 bg-[#0D1117]/50 flex items-start gap-3">
                      <div className="p-2.5 rounded-lg bg-[#58A6FF]/10 text-[#58A6FF]">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wide">Global Freelance</h4>
                        <p className="text-xs text-gray-400 mt-1">Open to remote projects worldwide</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* --- SKILLS SECTION --- */}
          <section 
            id="skills" 
            ref={sectionRefs.skills}
            className="py-24 px-6 md:px-12 bg-[#050505] relative"
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-xl mx-auto mb-16">
                <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono">
                  Proficiencies
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1 mb-4">
                  Skills & Active Tools
                </h2>
                <p className="text-gray-400 text-sm font-light">
                  Highly responsive developmental systems optimized for extreme speed and search visibility.
                </p>
              </div>

              {/* Grid representation */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left hand: Progress bars */}
                <div className="lg:col-span-7 space-y-6 text-left">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-[#1DA1F2]" />
                    Development Skills
                  </h3>

                  {[
                    { name: 'HTML & Semantic Structure', percent: 100 },
                    { name: 'CSS & Tailwind Frameworks', percent: 95 },
                    { name: 'JavaScript & React Systems', percent: 90 },
                    { name: 'Responsive Layout Optimization', percent: 98 },
                    { name: 'Custom Backend APIs & Node', percent: 85 },
                    { name: 'UI / UX Design Precision', percent: 88 },
                    { name: 'Git & Cloud Version Deployments', percent: 85 },
                    { name: 'Problem Solving & Logic', percent: 90 }
                  ].map((skill, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-mono tracking-wider">
                        <span className="text-gray-300 uppercase font-semibold">{skill.name}</span>
                        <span className="text-[#1DA1F2] font-extrabold">{skill.percent}%</span>
                      </div>
                      <div className="bg-[#0D1117]/60 h-2.5 rounded-full border border-white/5 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-[#1DA1F2] to-[#58A6FF]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right hand: Hardware and Tools Used */}
                <div className="lg:col-span-5 space-y-8 text-left">
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                      <Laptop className="w-5 h-5 text-[#58A6FF]" />
                      Web Dev Gear (Tools Used)
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { title: 'VS Code Editor', desc: 'Bespoke themes and extreme extension setup', icon: Code2 },
                        { title: 'Custom Desktop PC', desc: 'Core Intel processing unit for instant rendering', icon: Laptop },
                        { title: 'Mobile Sandbox', desc: 'Real-time hot-reloads on actual phone layouts', icon: Smartphone }
                      ].map((tool, idx) => {
                        const IconComponent = tool.icon;
                        return (
                          <div key={idx} className="p-4 rounded-xl border border-white/5 bg-[#0D1117]/40 flex flex-col gap-3 hover:border-[#1DA1F2]/20 transition-all">
                            <div className="p-2 w-fit rounded-lg bg-[#1DA1F2]/10 text-[#1DA1F2]">
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-white uppercase tracking-wide">{tool.title}</h4>
                              <p className="text-[11px] text-gray-400 mt-1">{tool.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Aesthetic statement block */}
                  <div className="p-6 rounded-2xl glass-panel relative overflow-hidden border border-[#1DA1F2]/10">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-[#1DA1F2]/10 rounded-full blur-xl" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#1DA1F2]" />
                      Freelance Philosophy
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">
                      "I do not use generic page developers or bloated plugins. I hand-program layouts line-by-line so your users encounter flawless speed. Every pixel matters."
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* --- PROJECTS SECTION --- */}
          <section 
            id="projects" 
            ref={sectionRefs.projects}
            className="py-24 px-6 md:px-12 bg-[#08080C] relative"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
                
                <div className="text-left max-w-xl">
                  <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono">
                    Works Showcase
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1 mb-2">
                    Bespoke Portfolio Projects
                  </h2>
                  <p className="text-gray-400 text-sm font-light">
                    Every dynamic application has been developed to solve real challenges.
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex bg-[#050505]/80 border border-white/5 rounded-xl p-1 gap-1">
                  {(['All', 'websites', 'tools'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                        activeTab === tab 
                          ? 'bg-[#1DA1F2] text-white shadow-md' 
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {tab === 'websites' ? 'Sites' : tab === 'tools' ? 'Tools' : 'Show All'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid representation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      key={project.id}
                      className="glass-panel-heavy rounded-2xl overflow-hidden border border-white/10 hover:border-[#1DA1F2]/30 transition-all duration-300 group flex flex-col justify-between"
                    >
                      {/* Top banner visual layout */}
                      <div className="p-6 md:p-8 text-left flex-1">
                        
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-[10px] font-mono tracking-widest text-[#1DA1F2] bg-[#1DA1F2]/10 py-1.5 px-3 rounded-full border border-[#1DA1F2]/20 uppercase">
                            {project.category}
                          </span>
                          <a 
                            href={project.website} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-[#1DA1F2] hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-3 group-hover:text-[#1DA1F2] transition-colors">
                          {project.name}
                        </h3>

                        <p className="text-xs text-gray-400 leading-relaxed mb-6 font-light">
                          {project.description}
                        </p>

                        {/* Features display */}
                        <div className="space-y-2 mb-6">
                          <h4 className="text-[10px] uppercase font-bold tracking-widest font-mono text-gray-500">Core Assets</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.features.map((feat, i) => (
                              <span key={i} className="text-[10px] font-mono text-gray-300 bg-white/5 py-1 px-2.5 rounded-md border border-white/5">
                                ✓ {feat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom actions and tech integrations bar */}
                      <div className="p-6 md:p-8 bg-[#0D1117]/30 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t, i) => (
                            <span key={i} className="text-[9px] font-mono text-[#58A6FF] uppercase">
                              #{t}
                            </span>
                          ))}
                        </div>
                        <a 
                          href={project.website} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-xs font-bold uppercase tracking-wider text-white hover:text-[#1DA1F2] transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          Visit Live App
                          <ChevronRight className="w-3.5 h-3.5" />
                        </a>
                      </div>

                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* --- SERVICES SECTION --- */}
          <section 
            id="services" 
            ref={sectionRefs.services}
            className="py-24 px-6 md:px-12 bg-[#050505] relative"
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-xl mx-auto mb-16">
                <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono">
                  What I Build
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1 mb-4">
                  Professional Services
                </h2>
                <p className="text-gray-400 text-sm font-light">
                  Tailored freelance services ensuring rapid product load times and luxury layout alignments.
                </p>
              </div>

              {/* Services bento grid columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <div 
                    key={service.id}
                    className="p-6 md:p-8 rounded-2xl glass-panel hover:border-[#1DA1F2]/30 transition-all duration-300 flex flex-col justify-between text-left group"
                  >
                    <div>
                      <div className="relative w-12 h-12 rounded-xl bg-[#1DA1F2]/10 border border-[#1DA1F2]/20 flex items-center justify-center text-[#1DA1F2] mb-6 group-hover:scale-110 transition-transform">
                        <span className="font-mono text-xs font-bold">0{index + 1}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white tracking-wide uppercase mb-3">
                        {service.title}
                      </h3>

                      <p className="text-xs text-gray-400 leading-relaxed mb-6 font-light">
                        {service.description}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-4 space-y-2">
                      <p className="text-[9px] uppercase font-bold tracking-widest font-mono text-gray-500">Service Deliverables</p>
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-gray-300">
                          <Check className="w-3.5 h-3.5 text-[#1DA1F2]" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* --- BLOG SECTION --- */}
          <section 
            id="blog" 
            ref={sectionRefs.blog}
            className="py-24 px-6 md:px-12 bg-[#08080C] relative"
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-xl mx-auto mb-16">
                <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono">
                  Insights & Guides
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1 mb-4">
                  From The Blog Node
                </h2>
                <p className="text-gray-400 text-sm font-light">
                  Web development tutorials, workflow tricks, and modern digital market trends.
                </p>
              </div>

              {/* Exactly 6 Blog Posts */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogPosts.map((blog) => (
                  <div 
                    key={blog.id}
                    onClick={() => setSelectedBlog(blog)}
                    className="glass-panel-heavy rounded-2xl p-6 border border-white/5 hover:border-[#1DA1F2]/20 transition-all duration-300 flex flex-col justify-between text-left cursor-pointer group"
                  >
                    <div>
                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 uppercase mb-4">
                        <span>{blog.category}</span>
                        <span>{blog.readTime}</span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-normal leading-tight group-hover:text-[#1DA1F2] transition-colors mb-4 limit-lines-2">
                        {blog.title}
                      </h3>

                      <p className="text-xs text-gray-400 leading-relaxed font-light limit-lines-3">
                        {blog.excerpt}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between text-xs text-[#58A6FF] font-semibold">
                      <span>{blog.date}</span>
                      <span className="inline-flex items-center gap-1 group-hover:text-white transition-colors">
                        Read Story
                        <BookOpen className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* --- TESTIMONIALS SECTION --- */}
          <section className="py-24 px-6 md:px-12 bg-[#050505] relative">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-xl mx-auto mb-16">
                <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono">
                  Client Love
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1 mb-4">
                  Endorsed Worldwide
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((test) => (
                  <div 
                    key={test.id}
                    className="p-6 md:p-8 rounded-2xl glass-panel flex flex-col justify-between text-left border border-white/5"
                  >
                    <div>
                      {/* Rating stars */}
                      <div className="flex gap-1 mb-6 text-yellow-400">
                        {[...Array(test.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current text-[#1DA1F2]" />
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic font-light mb-6">
                        "{test.comment}"
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">{test.name}</h4>
                        <p className="text-[10px] text-gray-500 font-mono mt-0.5">{test.role}</p>
                      </div>
                      <span className="text-[10px] font-mono text-[#1DA1F2] bg-[#1DA1F2]/10 py-1 px-2 rounded-md">
                        {test.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* --- FREELANCE CTA SECTION --- */}
          <section className="py-24 px-6 md:px-12 bg-[#08080C] border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#1DA1F2]/5 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="max-w-5xl mx-auto text-center relative z-10">
              <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono mb-4 inline-block animate-pulse">
                Work Opportunities Open
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
                Need a Professional Website?
              </h2>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-10 font-light">
                I help individuals, startups and businesses create beautiful and modern websites that convert visitors into customers.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => scrollToRef(sectionRefs.contact)}
                  className="w-full sm:w-auto px-8 py-4 bg-[#1DA1F2] btn-luxury-gradient text-white rounded-xl font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 cursor-pointer shadow-xl"
                >
                  Hire Me Now
                  <Sparkles className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => {
                    scrollToRef(sectionRefs.contact);
                    triggerToast("Consultation module targeted at checkout form.", "info");
                  }}
                  className="w-full sm:w-auto px-8 py-4 border border-white/10 hover:bg-white/5 transition-all text-white rounded-xl font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  Get Free Consultation
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* --- CONTACT SECTION --- */}
          <section 
            id="contact" 
            ref={sectionRefs.contact}
            className="py-24 px-6 md:px-12 bg-[#050505] relative"
          >
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Side: Contact details */}
                <div className="lg:col-span-5 text-left space-y-8">
                  <div>
                    <span className="text-[#1DA1F2] uppercase text-xs font-bold tracking-widest font-mono">
                      Let's Connect
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1 mb-4">
                      Initiate Freelance Project
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed font-light">
                      Fill out the form or dial direct communication nodes. Hissan Sethi will reply within 12 hours.
                    </p>
                  </div>

                  <div className="space-y-4">
                    
                    {/* Copyable Email card */}
                    <div className="p-4 rounded-xl border border-white/5 bg-[#0D1117]/50 flex items-center justify-between gap-3 group hover:border-[#1DA1F2]/20 transition-all">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-[#1DA1F2]/10 text-[#1DA1F2]">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Email Address</p>
                          <p className="text-xs sm:text-sm text-white font-semibold mt-0.5 select-all">hissansethi0@gmail.com</p>
                        </div>
                      </div>
                      <button 
                        onClick={handleCopyEmail}
                        className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-[#1DA1F2] hover:bg-white/10 transition-colors cursor-pointer"
                        title="Copy mail"
                      >
                        {copiedEmail ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Location Card */}
                    <div className="p-4 rounded-xl border border-white/5 bg-[#0D1117]/50 flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-[#58A6FF]/10 text-[#58A6FF]">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">HQ Base location</p>
                        <p className="text-xs sm:text-sm text-white font-semibold mt-0.5">Peshawar, KP, Pakistan 🇵🇰</p>
                      </div>
                    </div>

                    {/* TikTok Accounts Cards */}
                    <div className="p-4 rounded-xl border border-white/5 bg-[#0D1117]/50 space-y-3">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Social Outreach (TikTok)</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a 
                          href="https://www.tiktok.com/@hissansethi1" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-xs text-gray-300 hover:text-[#1DA1F2] hover:bg-white/10 transition-all cursor-pointer"
                        >
                          <TikTokIcon className="w-4 h-4" />
                          <span>@hissansethi1</span>
                          <ExternalLink className="w-3 h-3 ml-auto opacity-40" />
                        </a>
                        <a 
                          href="https://www.tiktok.com/@hs.programmer12" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-xs text-gray-300 hover:text-[#1DA1F2] hover:bg-white/10 transition-all cursor-pointer"
                        >
                          <TikTokIcon className="w-4 h-4" />
                          <span>@hs-prgrammer12</span>
                          <ExternalLink className="w-3 h-3 ml-auto opacity-40" />
                        </a>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Side: Formspree Contact Form */}
                <div className="lg:col-span-7">
                  <div className="glass-panel-heavy rounded-2xl p-6 sm:p-8 border border-white/10 text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#1DA1F2]/5 rounded-full blur-3xl" />
                    
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                      <Send className="w-5 h-5 text-[#1DA1F2]" />
                      Communication Portal
                    </h3>

                    <form onSubmit={handleFormSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold tracking-widest font-mono text-gray-400">Your Name *</label>
                          <input 
                            type="text" 
                            name="name" 
                            required 
                            placeholder="John Doe" 
                            className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#1DA1F2]/80 transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold tracking-widest font-mono text-gray-400">Email Address *</label>
                          <input 
                            type="email" 
                            name="email" 
                            required 
                            placeholder="johndoe@example.com" 
                            className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#1DA1F2]/80 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest font-mono text-gray-400">Subject / Purpose</label>
                        <input 
                          type="text" 
                          name="subject" 
                          placeholder="Website Development Project / Inquiry" 
                          className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#1DA1F2]/80 transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest font-mono text-gray-400">Message Details *</label>
                        <textarea 
                          name="message" 
                          required 
                          rows={5} 
                          placeholder="Please provide your project specifications such as layout requirements, visual guidelines, or estimated budget." 
                          className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#1DA1F2]/80 transition-colors resize-none"
                        />
                      </div>

                      {/* Message alerts */}
                      {formStatus === 'success' && (
                        <div className="p-4 rounded-xl bg-green-500/15 border border-green-500/30 text-green-400 text-xs tracking-wide">
                          ✓ {formMessage}
                        </div>
                      )}

                      {formStatus === 'error' && (
                        <div className="p-4 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-xs tracking-wide">
                          ⚠ {formMessage}
                        </div>
                      )}

                      <button 
                        type="submit" 
                        disabled={formStatus === 'submitting'}
                        className="w-full py-4 rounded-xl bg-[#1DA1F2] btn-luxury-gradient text-white font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 cursor-pointer shadow-xl disabled:opacity-50"
                      >
                        {formStatus === 'submitting' ? (
                          <>
                            <span className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Transmitting secure packet...
                          </>
                        ) : (
                          <>
                            Transmit Delivery Message
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* --- FOOTER SECTION --- */}
          <footer className="bg-[#050505] border-t border-white/5 py-12 px-6 relative">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="flex items-center gap-2">
                <BrandLogo />
              </div>

              <div className="text-center md:text-right space-y-2">
                <p className="text-xs text-gray-500 font-light">
                  Designed and Developed by Hissan Sethi
                </p>
                <p className="text-[10px] text-gray-600 font-mono">
                  © 2026 HS-Programmer. All rights reserved globally.
                </p>
              </div>

            </div>

            {/* Float scroll-to-top button */}
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                triggerToast("Scrolling smoothly to top target", "info");
              }}
              className="absolute -top-6 right-6 md:right-12 p-3 bg-[#1DA1F2] rounded-full border border-white/10 text-white hover:scale-110 active:scale-95 hover:bg-[#1DA1F2]/90 hover:shadow-lg transition-all shadow-xl cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </footer>

          {/* --- BLOG DETAILS OVERLAY MODAL --- */}
          <AnimatePresence>
            {selectedBlog && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[#000000]/80 z-50 flex items-center justify-center p-4 md:p-8 backdrop-blur-md"
                onClick={() => setSelectedBlog(null)}
              >
                <motion.div 
                  initial={{ scale: 0.95, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 20 }}
                  className="w-full max-w-2xl bg-[#0C0E14] border border-white/10 rounded-3xl overflow-hidden shadow-2xl text-left"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal Header bar */}
                  <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center bg-[#07090D]">
                    <div>
                      <span className="text-[10px] font-mono text-[#1DA1F2] uppercase bg-[#1DA1F2]/10 py-1.5 px-3 rounded-full border border-[#1DA1F2]/20">
                        {selectedBlog.category}
                      </span>
                      <p className="text-xs text-gray-500 font-mono mt-2">{selectedBlog.date} • {selectedBlog.readTime}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedBlog(null)}
                      className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Modal Content */}
                  <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto space-y-6">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-normal uppercase leading-snug">
                      {selectedBlog.title}
                    </h3>
                    
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-light">
                      {selectedBlog.content}
                    </p>
                  </div>

                  {/* Modal Footer */}
                  <div className="p-6 md:p-8 border-t border-white/5 bg-[#07090D] flex items-center justify-between">
                    <span className="text-xs text-gray-500">Author: Hissan Sethi</span>
                    <button 
                      onClick={() => {
                        setSelectedBlog(null);
                        triggerToast("Thank you for reading the HS Insights!", "success");
                      }}
                      className="px-5 py-2.5 bg-[#1DA1F2] btn-luxury-gradient text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Close Story
                    </button>
                  </div>

                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      )}
    </div>
  );
}
