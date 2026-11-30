import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Star,
  Phone,
  Mail,
  MapPin,
  X,
  Layers,
  Code2,
  Cpu,
  MonitorCheck,
  Globe2,
  Laptop
} from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';

interface TechItem {
  name: string;
  logo: string;
  glowColor: string;
}

interface PortfolioItem {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  link: string;
  images: [string, string, string];
}

interface ReviewItem {
  name: string;
  role: string;
  text: string;
  rating: number;
}

interface IndustryItem {
  title: string;
  desc: string;
  iconPath: string;
  iconType?: string;
}

export const WebsiteDevelopmentPage: React.FC = () => {
  // Hero Video ref for guaranteed autoplay
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.play().catch(() => {});
    }
  }, []);

  // Tabs for Multi-disciplinary Team
  const [activeTab, setActiveTab] = useState<'value' | 'vision' | 'mission'>('value');

  // Reviews slider state
  const reviewsContainerRef = useRef<HTMLDivElement>(null);

  // Quote / Consultation Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalIndustry, setModalIndustry] = useState('Website Development');
  const [modalForm, setModalForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  // Main Contact Form state
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Custom Website Development',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Technologies data from original reference
  const technologies: TechItem[] = [
    {
      name: 'HTML5',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
      glowColor: 'rgba(228,77,38,0.5)'
    },
    {
      name: 'CSS3',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
      glowColor: 'rgba(33,76,229,0.5)'
    },
    {
      name: 'JavaScript',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
      glowColor: 'rgba(247,223,30,0.5)'
    },
    {
      name: 'TypeScript',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
      glowColor: 'rgba(49,120,198,0.5)'
    },
    {
      name: 'React',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      glowColor: 'rgba(97,218,251,0.5)'
    },
    {
      name: 'Node.js',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
      glowColor: 'rgba(131,205,41,0.5)'
    },
    {
      name: 'Express.js',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
      glowColor: 'rgba(255,255,255,0.4)'
    },
    {
      name: 'MongoDB',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
      glowColor: 'rgba(71,162,72,0.5)'
    },
    {
      name: 'WordPress',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg',
      glowColor: 'rgba(33,117,155,0.5)'
    },
    {
      name: 'PHP',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
      glowColor: 'rgba(119,123,179,0.5)'
    },
    {
      name: 'GenAI & APIs',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/openai/openai-original.svg',
      glowColor: 'rgba(16,163,127,0.5)'
    },
    {
      name: 'AWS Cloud',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
      glowColor: 'rgba(255,153,0,0.5)'
    }
  ];

  // Projects data from reference
  const projects: PortfolioItem[] = [
    {
      id: '01',
      title: 'Kiian Prime',
      desc: 'A stunning custom website designed and developed for a top UAE property developer with interactive property tours, responsive layouts, and fast loading architecture.',
      tags: ['Web Design', 'UI/UX', 'Real Estate'],
      link: 'https://kiianprime.com/',
      images: [
        '/assets/website-development/project1home.jpeg',
        '/assets/website-development/project1about.jpeg',
        '/assets/website-development/project1gallery.jpeg'
      ]
    },
    {
      id: '02',
      title: 'Aastra Aesthetic',
      desc: 'A beautiful custom website built for a premier aesthetics clinic featuring elegant typography, appointment booking workflows, and mobile-first responsiveness.',
      tags: ['Web Design', 'Aesthetics', 'Healthcare'],
      link: 'https://aastraaesthetic.com/',
      images: [
        '/assets/website-development/project2image1.png',
        '/assets/website-development/prject2image2.jpeg',
        '/assets/website-development/project2image3.jpeg'
      ]
    },
    {
      id: '03',
      title: 'Go Ads Live',
      desc: 'A highly converting landing page and digital marketing platform engineered for rapid speed, direct-response lead generation, and maximum conversion rates.',
      tags: ['Web Design', 'Marketing', 'Landing Page'],
      link: 'https://goadslive.com/',
      images: [
        '/assets/website-development/project3image1.jpeg',
        '/assets/website-development/project3image2.jpeg',
        '/assets/website-development/project3image3.jpeg'
      ]
    }
  ];

  // Team tab descriptions from reference
  const teamTabs = {
    value: {
      title: 'Our Value',
      desc: 'We engineer high-performance digital solutions tailored to the Dubai & India markets, focusing purely on conversion, extreme speed, and measurable business growth.',
      features: [
        'Data-driven strategies designed to maximize your ROI and lower acquisition costs.',
        'Elite in-house team of senior full-stack developers, UI/UX designers, and growth experts.'
      ]
    },
    vision: {
      title: 'Our Vision',
      desc: 'Our vision is to be the premier tech and creative partner across India, the UAE, and global markets, building cutting-edge web applications that set industry benchmarks.',
      features: [
        'Uncompromising design quality and modern interactive aesthetics.',
        'Scalable, cloud-native, and future-proof digital architectures.'
      ]
    },
    mission: {
      title: 'Our Mission',
      desc: 'We strive to deliver exceptional digital experiences that capture immediate attention, build lasting brand authority, and drive aggressive inbound leads.',
      features: [
        'Client business success and high checkout conversion rates are our highest priority.',
        'Relentless innovation in design systems, performance optimization, and custom software.'
      ]
    }
  };

  // Verified reviews from original reference
  const reviews: ReviewItem[] = [
    {
      name: 'Zara Ali',
      role: 'Brand Director',
      text: 'Go Ads Live designed and developed a stunning website for our brand. It has completely transformed our online presence and significantly improved our user engagement.',
      rating: 5
    },
    {
      name: 'Imran Khan',
      role: 'Founder & CEO',
      text: 'We hired them to build our platform and the results were incredible. The custom website they made for us is beautiful, fast, and highly converting.',
      rating: 5
    },
    {
      name: 'Priya Patel',
      role: 'Operations Head',
      text: 'They delivered a modern, custom website that perfectly matches our brand aesthetic. The design is flawless and the entire process was extremely smooth.',
      rating: 5
    },
    {
      name: 'Rahul Desai',
      role: 'E-commerce Lead',
      text: 'The custom website they built for us helped double our online sales. I am extremely impressed with their UI/UX skills and direct-response development.',
      rating: 5
    },
    {
      name: 'Anjali Sharma',
      role: 'Marketing Lead',
      text: 'Highly professional team. They understood our vision perfectly and developed a website that truly stands out in our industry with lightning-fast load times.',
      rating: 5
    }
  ];

  // 9 Industries We Dominate from reference
  const industries: IndustryItem[] = [
    {
      title: 'Hospital Management',
      desc: 'Streamlined digital systems, patient portals, and operational software for modern healthcare facilities.',
      iconPath: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
    },
    {
      title: 'Facade & Architecture',
      desc: 'Stunning portfolios, 3D visualization platforms, and corporate websites for architectural experts.',
      iconPath: 'M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z'
    },
    {
      title: 'Makeup Artists',
      desc: 'Glamorous booking systems, visually rich portfolios, and seamless social media integrations.',
      iconPath: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
    },
    {
      title: 'Salons & Spas',
      desc: 'Seamless appointment scheduling apps, loyalty programs, and elegant local-SEO optimized websites.',
      iconPath: 'M14.121 14.121L19 19m-7-7l3-3m-3 3l-3-3m3 3l-3 3m10-10a3 3 0 11-6 0 3 3 0 016 0zm-10 10a3 3 0 11-6 0 3 3 0 016 0z'
    },
    {
      title: 'Manufacturing',
      desc: 'B2B portals, inventory dashboards, and robust digital catalogs for global manufacturers.',
      iconPath: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
    },
    {
      title: 'E-Commerce',
      desc: 'High-converting online stores, headless architectures, and immersive shopping experiences.',
      iconPath: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z'
    },
    {
      title: 'Real Estate',
      desc: 'High-end property portals, interactive maps, and CRM integrations for top brokers in Dubai & India.',
      iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
    },
    {
      title: 'Finance & Fintech',
      desc: 'Secure trading platforms, payment gateways, and highly trusted corporate financial sites.',
      iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'
    },
    {
      title: 'Hospitality & Tourism',
      desc: 'Engaging booking engines, virtual tour showcases, and multilingual hospitality portals.',
      iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
    }
  ];

  // Scroll reviews slider
  const scrollReviews = (direction: 'left' | 'right') => {
    if (reviewsContainerRef.current) {
      const scrollAmount = 360;
      reviewsContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Open modal with pre-selected industry
  const openQuoteModal = (industryName: string) => {
    setModalIndustry(industryName);
    setIsModalOpen(true);
  };

  // Handle Main Contact Form Submit
  const handleMainContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*Website Development Consultation Request - Go Ads Live*\n\n` +
      `Name: ${contactForm.name}\n` +
      `Phone: ${contactForm.phone}\n` +
      `Email: ${contactForm.email}\n` +
      `Service: ${contactForm.service}\n\n` +
      `Project Scope:\n${contactForm.message}`;

    const url = `https://wa.me/917439469915?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({
        name: '',
        phone: '',
        email: '',
        service: 'Custom Website Development',
        message: ''
      });
    }, 4500);
  };

  // Handle Modal Form Submit
  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*New Website Consultation Request [${modalIndustry}] - Go Ads Live*\n\n` +
      `Name: ${modalForm.name}\n` +
      `Phone: ${modalForm.phone}\n` +
      `Email: ${modalForm.email}\n` +
      `Industry: ${modalIndustry}\n\n` +
      `Details: ${modalForm.message || 'Interested in a website consultation.'}`;

    const url = `https://wa.me/917439469915?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-[#7C3AED] selection:text-white">
      {/* 1. Navigation Header */}
      <Header />

      <main className="flex-grow">
        {/* ========================================================
            1. HERO SECTION (High-Visibility Background Video as in Reference #2)
            ======================================================== */}
        <section className="relative min-h-[90vh] lg:min-h-[92vh] w-full flex items-center justify-center overflow-hidden bg-[#070514]">
          {/* Background Video with Maximum Visibility (like Image #2) */}
          <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
            <video
              ref={heroVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover opacity-85 md:opacity-90 filter contrast-110 saturate-125"
            >
              <source src="/assets/website-development/4.mp4" type="video/mp4" />
            </video>

            {/* Cinematic Gradient Overlays to preserve video clarity while ensuring text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#070514]/70 via-transparent to-[#070514] z-10" />
            <div className="absolute inset-0 bg-black/25 z-10" />
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/30 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
          </div>

          {/* Hero Content Container */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 py-24 sm:py-32 text-center flex flex-col items-center">
            {/* Top Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/60 text-[#FAB20A] text-xs font-bold uppercase tracking-widest shadow-lg shadow-purple-950/60 mb-6 backdrop-blur-md">
              <span>Speed &amp; Conversion Focused Web Architecture</span>
            </div>

            {/* Primary Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[68px] font-black uppercase tracking-tight text-white leading-[1.12] max-w-5xl drop-shadow-md">
              WEBSITE DEVELOPMENT AGENCY FOR{' '}
              <span className="bg-gradient-to-r from-purple-400 via-amber-300 to-[#f5a623] text-transparent bg-clip-text">
                HIGH CONVERSION
              </span>{' '}
              GROWTH.
            </h1>

            {/* Supporting Text */}
            <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-200 max-w-3xl leading-relaxed font-normal drop-shadow">
              As a premier website development agency, Go Ads Live engineers high-performing business website development, ecommerce website development, WordPress development, and landing page development. Every site features responsive website design, SEO friendly architecture built for our <a href="/services/seo-services" className="text-[#FAB20A] font-semibold hover:underline">SEO services</a> and <a href="/services/google-ads" className="text-[#FAB20A] font-semibold hover:underline">Google Ads campaigns</a>, and sub-second speed optimization.
            </p>

            {/* Dual Action CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white text-base font-bold shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200"
              >
                <span>Get a Free Website Consultation</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-base font-semibold border border-white/20 backdrop-blur-md transition-all duration-200 hover:border-white/40"
              >
                <MonitorCheck className="w-5 h-5 text-purple-300" />
                <span>Explore Our Work</span>
              </a>
            </div>
          </div>
        </section>

        {/* ========================================================
            TRUST & AUTHORITY RIBBON (From reference)
            ======================================================== */}
        <div className="relative w-full bg-[#0A071E] border-y border-purple-900/50 py-6 overflow-hidden z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-wrap justify-center md:justify-between items-center gap-6 text-slate-300 text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-900/40 border border-purple-700/50 flex items-center justify-center text-[#FAB20A]">
                <Globe2 className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">Google Partner Agency</span>
            </div>

            <div className="hidden md:block w-px h-6 bg-purple-900/40" />

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-900/40 border border-purple-700/50 flex items-center justify-center text-[#FAB20A]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">50+ Projects Delivered</span>
            </div>

            <div className="hidden md:block w-px h-6 bg-purple-900/40" />

            <div className="flex items-center gap-3">
              <div className="flex gap-1 text-[#FAB20A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-white font-bold">Top Rated Web Agency</span>
            </div>

            <div className="hidden md:block w-px h-6 bg-purple-900/40" />

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-900/40 border border-purple-700/50 flex items-center justify-center text-[#FAB20A]">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">Based in Dubai &amp; India</span>
            </div>
          </div>
        </div>

        {/* ========================================================
            2. TECHNOLOGIES WE WORK WITH (From Reference)
            ======================================================== */}
        <section id="technologies" className="relative w-full bg-white py-20 lg:py-28 overflow-hidden border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start lg:items-center justify-between mb-12">
              <div className="max-w-xl">
                <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider mb-4">
                  <span>Modern Engineering Stack</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900 leading-tight">
                  TECHNOLOGIES <br />
                  <span className="bg-gradient-to-r from-[#7C3AED] via-purple-600 to-[#f5a623] text-transparent bg-clip-text">
                    WE WORK WITH
                  </span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  We leverage battle-tested modern frameworks, fast headless content management systems, and enterprise cloud architecture to deliver blazing performance.
                </p>
              </div>

              <div className="hidden lg:flex items-center gap-3 text-xs text-purple-700 bg-purple-50 border border-purple-200 px-4 py-2 rounded-xl">
                <span>← Drag or scroll to inspect our full technology stack →</span>
              </div>
            </div>

            {/* Horizontal Sliding Tech Marquee */}
            <div className="relative w-full overflow-hidden mask-gradient-x">
              <div className="flex gap-4 sm:gap-6 py-4 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing">
                {/* 12 Technologies duplicated for smooth display */}
                {[...technologies, ...technologies].map((tech, idx) => (
                  <div
                    key={idx}
                    className="w-36 sm:w-44 flex-shrink-0 bg-slate-50 hover:bg-white rounded-2xl p-6 sm:p-7 flex flex-col items-center justify-center gap-4 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-xl border border-slate-200/90 hover:border-purple-300 group"
                  >
                    <div
                      className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl p-2 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        filter: `drop-shadow(0 0 10px ${tech.glowColor})`
                      }}
                    >
                      <img
                        src={tech.logo}
                        alt={tech.name}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-slate-800 text-xs sm:text-sm font-bold tracking-wider uppercase text-center group-hover:text-purple-600 transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            3. OUR PORTFOLIO (Kiian Prime, Aastra Aesthetic, Go Ads Live)
            ======================================================== */}
        <section id="portfolio" className="relative w-full bg-slate-50/70 py-20 lg:py-28 overflow-hidden border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Heading */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-widest mb-4">
                <span>Featured Website Showcases</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900">
                OUR SELECTED{' '}
                <span className="bg-gradient-to-r from-[#7C3AED] via-purple-600 to-[#f5a623] text-transparent bg-clip-text">
                  PORTFOLIO
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Handcrafted websites engineered for rapid performance, seamless responsive usability, and high-impact lead generation.
              </p>
            </div>

            {/* Portfolio 3-Card Grid with Sliding Vertical Thumbnails */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-200 flex flex-col hover:-translate-y-2 hover:border-purple-300 hover:shadow-2xl transition-all duration-500 group"
                >
                  {/* Sliding Image Preview Area (Exact Reference Concept) */}
                  <div className="h-[280px] bg-slate-100 overflow-hidden relative group/slider flex flex-row gap-2 p-2 border-b border-slate-200">
                    <div className="absolute inset-0 bg-purple-900/5 group-hover:bg-transparent transition-colors duration-500 z-20 pointer-events-none" />

                    {/* Column 1 */}
                    <div className="w-1/3 h-[200%] flex flex-col animate-card-slide-1 group-hover/slider:[animation-play-state:paused]">
                      <img
                        src={proj.images[0]}
                        alt={`${proj.title} Preview 1`}
                        loading="lazy"
                        className="w-full h-1/2 object-cover rounded-lg mb-2 shadow-sm"
                      />
                      <img
                        src={proj.images[0]}
                        alt={`${proj.title} Preview 1 repeat`}
                        loading="lazy"
                        className="w-full h-1/2 object-cover rounded-lg mb-2 shadow-sm"
                      />
                    </div>

                    {/* Column 2 */}
                    <div
                      className="w-1/3 h-[200%] flex flex-col animate-card-slide-2 group-hover/slider:[animation-play-state:paused]"
                      style={{ animationDelay: '-4s' }}
                    >
                      <img
                        src={proj.images[1]}
                        alt={`${proj.title} Preview 2`}
                        loading="lazy"
                        className="w-full h-1/2 object-cover rounded-lg mb-2 shadow-sm"
                      />
                      <img
                        src={proj.images[1]}
                        alt={`${proj.title} Preview 2 repeat`}
                        loading="lazy"
                        className="w-full h-1/2 object-cover rounded-lg mb-2 shadow-sm"
                      />
                    </div>

                    {/* Column 3 */}
                    <div
                      className="w-1/3 h-[200%] flex flex-col animate-card-slide-3 group-hover/slider:[animation-play-state:paused]"
                      style={{ animationDelay: '-8s' }}
                    >
                      <img
                        src={proj.images[2]}
                        alt={`${proj.title} Preview 3`}
                        loading="lazy"
                        className="w-full h-1/2 object-cover rounded-lg mb-2 shadow-sm"
                      />
                      <img
                        src={proj.images[2]}
                        alt={`${proj.title} Preview 3 repeat`}
                        loading="lazy"
                        className="w-full h-1/2 object-cover rounded-lg mb-2 shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Card Content Area */}
                  <div className="p-7 sm:p-8 flex flex-col items-center text-center flex-grow">
                    <span className="text-[11px] font-bold text-[#FAB20A] uppercase tracking-widest mb-1">
                      Project {proj.id}
                    </span>
                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-3">
                      {proj.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                      {proj.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap justify-center gap-2 mb-8 mt-auto">
                      {proj.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-[10px] font-bold text-purple-700 uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Live Button */}
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-md shadow-amber-500/20 hover:scale-[1.02]"
                    >
                      <span>View Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            4. MULTI-DISCIPLINARY TEAM (Interactive Tabs from reference)
            ======================================================== */}
        <section className="relative w-full bg-white py-20 lg:py-28 overflow-hidden border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              {/* Left Side: Team Imagery */}
              <div className="w-full lg:w-1/2 relative">
                <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl group">
                  <img
                    src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Go Ads Live Web Development Team"
                    loading="lazy"
                    className="w-full h-[380px] sm:h-[480px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 border border-slate-200 backdrop-blur-md flex items-center justify-between shadow-lg">
                    <div>
                      <div className="text-xs text-purple-700 font-bold uppercase tracking-wider">
                        Engineered in Dubai &amp; India
                      </div>
                      <div className="text-slate-900 font-extrabold text-sm sm:text-base">
                        Cross-Functional Web &amp; UX Architects
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
                      <Code2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Tab Content Box */}
              <div className="w-full lg:w-1/2">
                <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider mb-5">
                  <span>Elite Tech Collaboration</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900 leading-tight mb-8">
                  WE HARNESS STRENGTH OF OUR{' '}
                  <span className="bg-gradient-to-r from-[#7C3AED] via-purple-600 to-[#f5a623] text-transparent bg-clip-text">
                    MULTI-DISCIPLINARY TEAMS
                  </span>
                </h2>

                {/* Tab Buttons */}
                <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8">
                  {(['value', 'vision', 'mission'] as const).map((tabKey) => {
                    const isActive = activeTab === tabKey;
                    return (
                      <button
                        key={tabKey}
                        type="button"
                        onClick={() => setActiveTab(tabKey)}
                        className={`px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-widest transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-r from-[#7C3AED] to-[#f5a623] text-white shadow-lg shadow-purple-600/30'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                        }`}
                      >
                        {teamTabs[tabKey].title}
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Description */}
                <div className="bg-slate-50 p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-md">
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {teamTabs[activeTab].desc}
                  </p>

                  <ul className="space-y-4">
                    {teamTabs[activeTab].features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="font-semibold text-slate-900">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs text-purple-700 font-semibold">
                      Ready to build your next custom platform?
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 hover:text-purple-800 hover:underline"
                    >
                      <span>Consult With Our Lead Architect</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            5. TRUSTED BY TOP BRANDS (Verified Review Slider)
            ======================================================== */}
        <section id="reviews" className="relative w-full bg-slate-50/70 py-20 lg:py-28 overflow-hidden border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header + Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider mb-4">
                  <span>Real Client Feedback</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900 leading-tight">
                  TRUSTED BY TOP BRANDS IN{' '}
                  <span className="bg-gradient-to-r from-[#7C3AED] via-purple-600 to-[#f5a623] text-transparent bg-clip-text">
                    DUBAI &amp; INDIA.
                  </span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  Discover how our custom web development and digital solutions have driven real measurable growth for business leaders.
                </p>
              </div>

              {/* Slider Arrows */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollReviews('left')}
                  className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-purple-600 hover:border-purple-300 transition-all flex items-center justify-center shadow-sm"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReviews('right')}
                  className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-purple-600 hover:border-purple-300 transition-all flex items-center justify-center shadow-sm"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Reviews Carousel Track */}
            <div
              ref={reviewsContainerRef}
              className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4"
            >
              {reviews.map((rev, rIdx) => (
                <div
                  key={rIdx}
                  className="bg-white border border-slate-200 rounded-3xl p-8 w-[310px] sm:w-[380px] flex-shrink-0 flex flex-col justify-between hover:border-purple-300 hover:shadow-xl transition-all duration-300 shadow-md"
                >
                  <div>
                    {/* 5-star rating */}
                    <div className="flex gap-1 text-[#FAB20A] mb-5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <p className="text-slate-700 text-sm leading-relaxed mb-6 font-normal">
                      "{rev.text}"
                    </p>
                  </div>

                  <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="text-slate-900 font-bold text-sm uppercase tracking-wider">
                        {rev.name}
                      </h4>
                      <span className="text-xs text-purple-600 font-medium">{rev.role}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            6. INDUSTRIES WE DOMINATE (9 Categories from reference)
            ======================================================== */}
        <section id="industries" className="relative w-full bg-white py-20 lg:py-28 overflow-hidden border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-[#f5a623] text-xs font-bold uppercase tracking-wider mb-4">
                <span>Sector Specialization</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900 leading-tight">
                INDUSTRIES WE <br />
                <span className="bg-gradient-to-r from-[#d97706] via-[#f5a623] to-[#fbbf24] text-transparent bg-clip-text">
                  DOMINATE.
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                We bring next-level digital transformation to a diverse range of specialized sectors across UAE, India, and worldwide markets.
              </p>
            </div>

            {/* 9 Industry Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {industries.map((ind, iIdx) => (
                <div
                  key={iIdx}
                  onClick={() => openQuoteModal(ind.title)}
                  className="group relative bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-9 overflow-hidden hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between shadow-sm"
                >
                  <div>
                    {/* Icon Box */}
                    <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-6 text-[#f5a623] group-hover:scale-110 group-hover:bg-[#f5a623] group-hover:text-white group-hover:border-[#f5a623] transition-all duration-300 shadow-sm">
                      <svg
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
                          d={ind.iconPath}
                        />
                      </svg>
                    </div>

                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-wide mb-3 group-hover:text-[#f5a623] transition-colors">
                      {ind.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                      {ind.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#f5a623] group-hover:text-amber-700">
                    <span>Get Custom Solution</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            7. LET'S WORK TOGETHER / FINAL CONTACT CTA (From reference)
            ======================================================== */}
        <section id="contact" className="relative w-full bg-slate-50/70 py-20 lg:py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            {/* Left Column: Contact Information */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-widest mb-6 self-start">
                <span>Start Your Project</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-slate-900 leading-[1.08] mb-6">
                LET'S WORK <br />
                <span className="bg-gradient-to-r from-[#7C3AED] via-purple-600 to-[#f5a623] text-transparent bg-clip-text">
                  TOGETHER!
                </span>
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-10 max-w-lg font-normal">
                We work with ambitious leaders who want to define the future, scale online revenue, and dominate their category.
              </p>

              {/* 3 Contact Cards */}
              <div className="flex flex-col gap-4 max-w-lg">
                {/* Office */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-5 hover:border-purple-300 transition-all duration-300 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-1">
                      Office Address
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm">
                      1/C, Circus Market Pl, Beck Bagan, Kolkata 700017
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href="tel:+917439469915"
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-5 hover:border-purple-300 transition-all duration-300 group shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-1">
                      Direct Phone
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm group-hover:text-purple-600 transition-colors font-medium">
                      +91 74394 69915
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:goadslive002@gmail.com"
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-5 hover:border-purple-300 transition-all duration-300 group shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider mb-1">
                      Email Consultation
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm group-hover:text-purple-600 transition-colors font-medium">
                      goadslive002@gmail.com
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Lead Consultation Form */}
            <div className="w-full lg:w-1/2">
              <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl relative">
                <div className="mb-6">
                  <h3 className="text-2xl font-black uppercase text-slate-900 tracking-tight mb-2">
                    Request a Free Website Consultation
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    Fill out the form below. We will analyze your requirements and connect with a tailored development blueprint.
                  </p>
                </div>

                {formSubmitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center animate-in fade-in">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      Inquiry Sent Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-800">
                      Redirecting to WhatsApp for immediate discussion with our technical team...
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleMainContactSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white transition-colors placeholder:text-slate-400"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white transition-colors placeholder:text-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white transition-colors placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Type / Service
                      </label>
                      <select
                        value={contactForm.service}
                        onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white transition-colors"
                      >
                        <option value="Custom Website Development">Custom Website Development</option>
                        <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                        <option value="High-Converting Landing Page">High-Converting Landing Page</option>
                        <option value="UI/UX Redesign & Modernization">UI/UX Redesign &amp; Modernization</option>
                        <option value="Full-Stack Web App Development">Full-Stack Web App Development</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Tell us about your project requirements *
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Brief overview of your timeline, design reference, or business goals..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white transition-colors placeholder:text-slate-400 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow-lg shadow-amber-500/20 hover:scale-[1.01]"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Submit &amp; Open WhatsApp Discussion</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quick Consultation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-800 p-1 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">
                {modalIndustry}
              </span>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-slate-900 mt-1">
                Get a Custom Project Quote
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Share your basic requirements for a fast quote and development timeline.
              </p>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={modalForm.name}
                  onChange={(e) => setModalForm({ ...modalForm, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Mobile / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={modalForm.phone}
                  onChange={(e) => setModalForm({ ...modalForm, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="yourname@domain.com"
                  value={modalForm.email}
                  onChange={(e) => setModalForm({ ...modalForm, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Project Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any specific features or design references..."
                  value={modalForm.message}
                  onChange={(e) => setModalForm({ ...modalForm, message: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-purple-600 focus:bg-white placeholder:text-slate-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:scale-[1.01] transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Request Quote on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 8. Standard Footer */}
      <Footer />
    </div>
  );
};

export default WebsiteDevelopmentPage;
