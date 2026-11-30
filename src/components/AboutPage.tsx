import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  Users, 
  Zap, 
  Globe, 
  Target, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Layers, 
  ArrowUpRight, 
  Building2, 
  Clock, 
  BarChart3,
  Flame,
  Check,
  Video,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ExternalLink,
  Code,
  DollarSign,
  MousePointerClick
} from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';


const SolidCheckIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={`inline-block fill-current ${className}`}
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
  </svg>
);


interface AboutCounterItemProps {
  prefix?: string;
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
  desc: string;
  isVisible: boolean;
}

const AboutCounterItem: React.FC<AboutCounterItemProps> = ({
  prefix = '',
  target,
  decimals = 0,
  suffix = '',
  label,
  desc,
  isVisible,
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start: number | null = null;
    let frameId: number;
    const duration = 2000;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const current = easeOutCubic(progress) * target;
      setVal(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setVal(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isVisible, target]);

  const formatted = decimals > 0
    ? val.toFixed(decimals)
    : Math.floor(val).toLocaleString('en-IN');

  return (
    <div className="flex items-center gap-3.5 sm:gap-4 py-3 px-3.5 sm:py-3.5 sm:px-4 rounded-xl sm:rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-500/40 hover:bg-white/[0.07] transition-all duration-300 text-left group">
      <div className="text-3xl sm:text-4xl font-black text-[#f5a623] tracking-tight font-mono shrink-0">
        <span>{prefix}</span>
        <span>{formatted}</span>
        <span>{suffix}</span>
      </div>
      <div className="border-l border-white/15 pl-4 space-y-0.5">
        <div className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors leading-tight">
          {label}
        </div>
        <p className="text-xs text-slate-400 font-normal leading-snug">
          {desc}
        </p>
      </div>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const performanceStats = [
    {
      prefix: '₹',
      target: 30,
      decimals: 0,
      suffix: 'Cr+',
      label: 'Ad Spend Managed',
      desc: 'Across Meta, Google & TikTok',
    },
    {
      prefix: '',
      target: 7500,
      decimals: 0,
      suffix: '+',
      label: 'Monthly Orders',
      desc: 'High-intent repeat customers',
    },
    {
      prefix: '',
      target: 9.44,
      decimals: 2,
      suffix: 'x',
      label: 'Peak Account ROAS',
      desc: 'Profitable scale without burn',
    },
    {
      prefix: '',
      target: 70,
      decimals: 0,
      suffix: '+',
      label: 'D2C Brands Scaled',
      desc: 'India, Australia & New Zealand',
    },
  ];


  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const [activeProofTab, setActiveProofTab] = useState<'all' | 'ugc' | 'web'>('all');
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [mutedVideos, setMutedVideos] = useState<Record<string, boolean>>({});

  const togglePlay = (id: string) => {
    const video = document.getElementById(`about-ugc-${id}`) as HTMLVideoElement | null;
    if (!video) return;

    if (video.paused) {
      if (playingVideoId && playingVideoId !== id) {
        const prev = document.getElementById(`about-ugc-${playingVideoId}`) as HTMLVideoElement | null;
        if (prev) prev.pause();
      }
      video.play().catch(() => {});
      setPlayingVideoId(id);
    } else {
      video.pause();
      setPlayingVideoId(null);
    }
  };

  const toggleMute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const video = document.getElementById(`about-ugc-${id}`) as HTMLVideoElement | null;
    if (!video) return;

    const isMuted = mutedVideos[id] ?? true;
    video.muted = !isMuted;
    setMutedVideos((prev) => ({ ...prev, [id]: !isMuted }));
  };

  // Proof & Execution Data: UGC Videos
  const ugcVideos = [
    {
      id: 'lasya',
      title: 'Lasya Care · Skincare D2C',
      tag: 'Beauty & Skincare',
      metric: '4.8X Blended ROAS',
      submetric: '3 High-Converting Hooks Tested',
      src: '/Videos/showcase/lasya-care.mp4',
      poster: '/Videos/showcase/lasya-care.webp'
    },
    {
      id: 'gear',
      title: 'Gear Bags · Lifestyle & Travel',
      tag: 'E-commerce D2C',
      metric: '5.2X Meta ROAS',
      submetric: 'Unboxing & Durability Showcase',
      src: '/Videos/showcase/gear-bags.mp4',
      poster: '/Videos/showcase/gear-bags.webp'
    },
    {
      id: 'care-one',
      title: 'Care One · Health Supplements',
      tag: 'Nutraceuticals',
      metric: '+42% Conversion Rate',
      submetric: 'Direct Response Testimonial',
      src: '/Videos/showcase/care-one.mp4',
      poster: '/Videos/showcase/care-one.webp'
    },
    {
      id: 'wok-chow',
      title: 'Wok Chow · Dining & QSR',
      tag: 'Food & Hospitality',
      metric: '1.2M+ Views',
      submetric: 'Viral Food Pacing & Audio Edit',
      src: '/Videos/showcase/wok-chow.mp4',
      poster: '/Videos/showcase/wok-chow.webp'
    }
  ];

  // Proof & Execution Data: Website Development
  const webProjects = [
    {
      title: 'Luxury Architecture & Design Firm',
      tag: 'High-End Custom Web Build',
      metric: '99/100 Mobile Speed',
      tech: 'React · Tailwind · Fast-Load CDN',
      desc: 'Sleek portfolio, smooth micro-animations, and instant contact routing built for high-ticket client acquisition.',
      img: '/assets/website-development/project1home.jpeg',
      link: '/services/website-development'
    },
    {
      title: 'High-Converting E-Commerce Storefront',
      tag: 'Shopify Plus Optimization',
      metric: '+41% Checkout Conversion',
      tech: 'Shopify · Liquid · 1-Click Checkout',
      desc: 'Streamlined checkout funnel, mobile-first product pages, and dynamic upsells engineered to maximize AOV.',
      img: '/assets/website-development/project2image1.png',
      link: '/services/website-development'
    },
    {
      title: 'Modern D2C Brand Experience Platform',
      tag: 'Full-Stack Headless Build',
      metric: 'Sub-Second Page Loads',
      tech: 'Next.js · Headless CMS · Global Edge',
      desc: 'Modern visual storytelling with rapid product filtering and server-side rendering for optimal Google indexing.',
      img: '/assets/website-development/project3image1.jpeg',
      link: '/services/website-development'
    }
  ];


  const corePillars = [
    {
      step: '01',
      title: 'High-Velocity Creative Engine',
      subtitle: 'Creative-First Scaling',
      description: 'In modern advertising, creative is your primary targeting lever. We produce, test, and iterate 20+ UGC video angles, problem-solution hooks, and dynamic carousel creatives every month so your ad fatigue hits zero.',
      icon: Flame,
      benefits: ['Scripted by direct-response copywriters', 'Authentic UGC creators across India & overseas', 'Rapid 48-hour iteration on winning hooks']
    },
    {
      step: '02',
      title: 'Algorithmic Full-Funnel Media Buying',
      subtitle: 'Meta Advantage+ & Google PMax',
      description: 'We discard outdated audience slicing in favor of broad, machine-learning-friendly media buying architectures. We feed Meta and Google pristine conversion signals to drive buyers with the highest lifetime value.',
      icon: Target,
      benefits: ['Advantage+ Shopping Campaigns (ASC)', 'Google Search & Performance Max feed mastery', 'Scientific budget scaling with zero ROAS drop-off']
    },
    {
      step: '03',
      title: 'High-Converting Digital Infrastructure',
      subtitle: 'Sub-2s Shopify & Web Experience',
      description: 'Great ads cannot rescue a slow, confusing store. Our full-stack web engineering team optimizes Core Web Vitals, builds custom frictionless landing pages, and removes friction from add-to-cart to payment confirmation.',
      icon: Zap,
      benefits: ['Sub-2 second mobile page speed guarantee', 'Streamlined one-click checkout flows', 'Custom conversion rate optimization (CRO)']
    },
    {
      step: '04',
      title: 'Server-Side Precision Data Tracking',
      subtitle: 'First-Party CAPI & GA4 Attribution',
      description: 'Say goodbye to iOS signal loss and browser ad-blocker blindness. We build dedicated server-side Conversions API (CAPI) and GA4 pipelines that deliver 95%+ event match quality directly to your ad platforms.',
      icon: BarChart3,
      benefits: ['Server-side Meta CAPI & Google enhanced conversions', 'Accurate Blended ROAS & MER analytics', 'Transparent real-time live performance dashboards']
    }
  ];

  const operatingPrinciples = [
    {
      title: '100% Financial & Ad Account Transparency',
      desc: 'You maintain direct ownership of every ad account, pixel, and asset. We never take hidden percentages on ad spend, run campaigns through black-box accounts, or hide data. Real-time access, always.',
      icon: ShieldCheck
    },
    {
      title: 'Unit Economics Obsessed',
      desc: 'Clicks and impressions don’t pay your team or suppliers. We optimize relentlessly for Net Profit, Blended ROAS, POAS (Profit On Ad Spend), and Marketing Efficiency Ratio (MER) to ensure bottom-line health.',
      icon: TrendingUp
    },
    {
      title: 'Founder-to-Founder Accountability',
      desc: 'No junior account handoffs. Your campaigns are architected and monitored daily by senior growth specialists with years of direct budget management experience. When you need answers, you get leadership on the line.',
      icon: Users
    },
    {
      title: 'Relentless Speed of Execution',
      desc: 'E-commerce moves in hours, not weeks. From new UGC video iterations to rapid landing page rollouts and holiday budget shifts, our agility ensures your brand leads rather than reacts to competitors.',
      icon: Sparkles
    }
  ];

  const faqs = [
    {
      q: 'Who is Go Ads Live and how is it different from traditional agencies?',
      a: 'Go Ads Live is a founder-led performance marketing agency specializing in D2C and e-commerce scaling. Unlike legacy agencies where your account gets handed to an intern after you sign, Go Ads Live pairs you directly with veteran performance media buyers, UGC creative directors, and Shopify developers who manage real budgets and optimize for profit.'
    },
    {
      q: 'Which countries and markets do you operate in?',
      a: 'Our primary headquarters is in Kolkata, West Bengal, India, and we actively manage and scale brands across India, Australia, New Zealand, Dubai (UAE), the United States, and Canada. We operate synchronized morning schedules for overseas clients to guarantee seamless daily communication.'
    },
    {
      q: 'Do I own my ad accounts, creative assets, and tracking pixels?',
      a: 'Yes, 100%. You maintain full ownership and administrative control over your Meta Ads Manager, Google Ads accounts, Shopify store, and analytics. All creative assets, UGC videos, and custom code we build belong entirely to you from day one.'
    },
    {
      q: 'What is your minimum monthly ad spend requirement?',
      a: 'We work best with growing D2C brands spending between ₹1 Lakh to ₹50+ Lakhs per month (or $2,000 to $50,000+ AUD/USD monthly). However, for promising high-AOV brands or proven product-market fit, we provide custom launch architectures.'
    },
    {
      q: 'How do you handle creative production and UGC video creation?',
      a: 'Creative is baked into our growth model. We handle end-to-end direct-response scripting, creator scouting and onboarding, filming guidelines, post-production video editing, sound design, and hook-variation testing so your ads remain consistently fresh and high-converting.'
    },
    {
      q: 'How quickly can we get started and what is the onboarding process?',
      a: 'Onboarding takes 48 to 72 hours. We run an exhaustive audit of your historic ad accounts, pixel health, and Shopify checkout, establish KPI benchmarks, set up private communication channels (Slack/WhatsApp), and launch your first round of optimized campaigns within days.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-[#f5a623] selection:text-white">
      <Header />

      <main className="flex-grow">
        {/* =========================================================
            HERO SECTION WITH DYNAMIC BACKGROUND
            ========================================================= */}
        <section className="relative overflow-hidden bg-[#070514] text-white pt-10 pb-7 sm:pt-12 sm:pb-8 lg:pt-16 lg:pb-10 border-b border-white/10">
          {/* Full-Section Background Image Layer */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <img
              src="/images/about-hero-bg.jpg"
              alt="Go Ads Live Digital Growth Ecosystem"
              className="w-full h-full object-cover object-center lg:object-[center_35%]"
            />
            {/* Dark luxury gradient overlays for crisp readability while preserving the glowing globe */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#070514]/95 via-[#070514]/80 to-[#070514]/50 lg:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070514] via-transparent to-[#070514]/70" />
            <div className="absolute inset-0 bg-[#070514]/30" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6">
              <a href="/" className="hover:text-[#f5a623] transition-colors">Home</a>
              <span>/</span>
              <span className="text-[#f5a623] font-bold">About Us</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Heading & Copy */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wide shadow-sm backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse"></span>
                  <span>FOUNDER-LED PERFORMANCE GROWTH • EST. 2020</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
                  Performance Marketing Agency <span className="text-[#f5a623]">Built for Real Revenue</span>, Not Vanity Metrics
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal">
                  Go Ads Live is an elite performance marketing agency and digital growth agency operated by senior digital marketing experts. We partner with ambitious D2C founders across India, Australia, New Zealand, and Dubai to engineer predictable scaling systems across <a href="/services/meta-ads" className="text-amber-400 font-semibold hover:underline">Meta Ads</a>, <a href="/services/google-ads" className="text-amber-400 font-semibold hover:underline">Google Ads</a>, <a href="/services" className="text-amber-400 font-semibold hover:underline">UGC video creatives</a>, and conversion-focused <a href="/services/website-development" className="text-amber-400 font-semibold hover:underline">website development</a>.
                </p>

                {/* Proof Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-slate-200 backdrop-blur-md shadow-sm">
                    <SolidCheckIcon className="w-3.5 h-3.5 text-[#f5a623]" /> ₹30Cr+ Ad Spend Managed
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-slate-200 backdrop-blur-md shadow-sm">
                    <SolidCheckIcon className="w-3.5 h-3.5 text-[#f5a623]" /> 70+ D2C Brands Scaled
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-xs font-bold text-amber-300 backdrop-blur-md shadow-sm">
                    <SolidCheckIcon className="w-3.5 h-3.5 text-[#f5a623]" /> Zero Junior Handoffs
                  </span>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <a
                    href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20would%20like%20to%20learn%20more%20about%20your%20agency%20and%20scale%20my%20brand."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 hover:scale-[1.02] transition-all duration-200"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Talk Directly with Our Founder</span>
                  </a>
                  <a
                    href="/portfolio"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base border border-white/20 backdrop-blur-md transition-all duration-200"
                  >
                    <span>View Client Case Studies</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: 3D Digital Marketing Performance Engine Visual */}
              <div className="lg:col-span-5 flex items-center justify-center relative">
                <div className="relative w-full max-w-lg flex items-center justify-center group">
                  {/* Vibrant Ambient Glows */}
                  <div className="absolute w-80 h-80 bg-gradient-to-tr from-amber-500/25 via-[#f5a623]/20 to-purple-600/25 rounded-full blur-3xl pointer-events-none -top-10 -right-10 animate-pulse" />
                  <div className="absolute w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none -bottom-10 -left-10" />

                  {/* 3D Isometric Digital Marketing Visual */}
                  <img
                    src="/images/about-hero-3d.webp"
                    alt="Go Ads Live 3D Digital Marketing Performance Engine"
                    className="relative z-10 w-full max-w-[420px] sm:max-w-[460px] h-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-all duration-500"
                  />

                  {/* Floating Micro Badge 1: Certified Partner */}
                  <div className="absolute -top-3 left-2 sm:-left-4 z-20 px-3.5 py-2 rounded-2xl bg-[#0F0B26]/90 backdrop-blur-xl border border-white/15 shadow-xl flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs font-bold text-amber-300">Google &amp; Meta Partners</span>
                  </div>

                  {/* Floating Micro Badge 2: 9.44x ROAS */}
                  <div className="absolute -bottom-3 right-2 sm:-right-4 z-20 px-4 py-2.5 rounded-2xl bg-[#0F0B26]/90 backdrop-blur-xl border border-amber-500/30 shadow-xl flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-tight">Peak Account</div>
                      <div className="text-lg font-black text-[#f5a623] font-mono leading-none">9.44X ROAS</div>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#d97706] to-[#f5a623] flex items-center justify-center text-white shadow-md">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            KEY STATS / PERFORMANCE METRICS BAR (COUNTABLE & HORIZONTAL)
            ========================================================= */}
        <section className="bg-[#0B081E] text-white py-4 sm:py-5 border-y border-amber-500/20 relative overflow-hidden">
          <div ref={statsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {performanceStats.map((stat, idx) => (
                <AboutCounterItem
                  key={idx}
                  isVisible={statsVisible}
                  prefix={stat.prefix}
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  label={stat.label}
                  desc={stat.desc}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            WHO WE ARE: PERFORMANCE MARKETING & AI CREATIVE AGENCY
            ========================================================= */}
        <section className="pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12 bg-white relative overflow-hidden border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              
              {/* Left Column: Image with Floating Growth Metric Card */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-900 group">
                  <img
                    src="/images/about_section.webp"
                    alt="Go Ads Live Performance Team and Solutions"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Floating Growth Card */}
                <div className="sm:absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-6 mt-4 sm:mt-0 max-w-xs sm:w-72 p-5 rounded-2xl bg-[#0F0B26]/95 backdrop-blur-xl border border-white/15 shadow-2xl text-left space-y-3 z-20">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#d97706] to-[#f5a623] flex items-center justify-center text-white shadow-md shadow-amber-500/20">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-black">
                      <span>&uarr;</span>
                      <span>+327%</span>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Average Campaign Growth
                    </span>
                    <h4 className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight mt-0.5">
                      4.8X ROAS
                    </h4>
                    <p className="text-xs text-slate-300 font-normal mt-1 leading-snug">
                      High Performing Meta &amp; Google Ads Campaign Results
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Copy, Feature Blocks & Checkmark Box */}
              <div className="lg:col-span-6 space-y-6 text-left">
                {/* Section Kicker */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>WHO WE ARE</span>
                </div>

                {/* Main Heading */}
                <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#110A2E] tracking-tight leading-[1.2]">
                  A Performance Marketing &amp; Digital Growth Agency Focused On Real Business Growth
                </h2>

                {/* Lead Text */}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  GoAdsLive is an ROI-focused performance marketing agency and marketing strategy agency helping startups, ecommerce brands, clinics, and businesses scale faster. Our digital marketing experts deliver full-funnel digital marketing solutions through performance marketing services, <a href="/services/meta-ads" className="text-amber-600 font-semibold hover:underline">Meta Ads</a>, <a href="/services/google-ads" className="text-amber-600 font-semibold hover:underline">Google Ads</a>, <a href="/services/seo-services" className="text-amber-600 font-semibold hover:underline">organic SEO services</a>, and high-impact creative engineering.
                </p>

                {/* 2 Feature Blocks Side-by-Side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {/* Block 1 */}
                  <div className="p-4.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-400/50 hover:bg-white hover:shadow-md transition-all duration-200 space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[#d97706] flex items-center justify-center font-bold">
                      <Award className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      Performance First Approach
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      Every campaign, creative, and marketing strategy is designed to maximize ROI, leads, sales, and long-term business growth.
                    </p>
                  </div>

                  {/* Block 2 */}
                  <div className="p-4.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-400/50 hover:bg-white hover:shadow-md transition-all duration-200 space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[#d97706] flex items-center justify-center font-bold">
                      <Zap className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      AI Powered Marketing Systems
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      We use AI-driven workflows, creative systems, automation tools, and data intelligence to scale campaigns faster and smarter.
                    </p>
                  </div>
                </div>

                {/* Bottom Dark Credential Box */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#0B081E] text-white border border-white/10 relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#f5a623]/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs sm:text-[13px] font-semibold">
                    <div className="flex items-center gap-2.5">
                      <SolidCheckIcon className="w-4 h-4 text-[#f5a623] shrink-0" />
                      <span className="text-slate-200">Trusted By Brands Across India &amp; International Markets</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <SolidCheckIcon className="w-4 h-4 text-[#f5a623] shrink-0" />
                      <span className="text-slate-200">AI Creatives, UGC Ads &amp; Influencer Marketing</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <SolidCheckIcon className="w-4 h-4 text-[#f5a623] shrink-0" />
                      <span className="text-slate-200">Meta Ads, Google Ads &amp; Ecommerce Scaling Experts</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <SolidCheckIcon className="w-4 h-4 text-[#f5a623] shrink-0" />
                      <span className="text-slate-200">International Presence In Dubai, USA &amp; Canada</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* =========================================================
            OUR STORY: WHY GO ADS LIVE WAS BUILT
            ========================================================= */}
        <section className="pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12 bg-[#FAF9FF] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Visual Problem vs Solution Comparison */}
              <div className="lg:col-span-5 space-y-4">
                {/* Legacy Agency Box */}
                <div className="p-6 rounded-2xl bg-rose-50/70 border border-rose-200/80 text-left space-y-3">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    <span>The Traditional Agency Fluff</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Why Brands Suffer with Big Agencies:</h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">✕</span> Junior interns assigned to your budget after sales pitch
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">✕</span> Vanity metric reports (clicks &amp; impressions) with zero profit
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">✕</span> Slow 14-day turnaround times for creative refreshes
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">✕</span> Zero understanding of unit economics, COGS, and cashflow
                    </li>
                  </ul>
                </div>

                {/* The Go Ads Live Solution */}
                <div className="p-6 rounded-2xl bg-white border border-amber-500/30 shadow-xl shadow-amber-500/5 text-left space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-100/60 rounded-full blur-xl pointer-events-none"></div>
                  <div className="flex items-center gap-2 text-[#d97706] font-bold text-xs uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-[#f5a623]"></span>
                    <span>The Go Ads Live Standard</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900">How We Run Performance Marketing:</h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-start gap-2 font-medium">
                      <SolidCheckIcon className="w-3.5 h-3.5 text-[#d97706] shrink-0 mt-0.5" /> Founder &amp; senior growth architect personally in your ad account
                    </li>
                    <li className="flex items-start gap-2 font-medium">
                      <SolidCheckIcon className="w-3.5 h-3.5 text-[#d97706] shrink-0 mt-0.5" /> Continuous creative testing (20+ UGC hooks monthly)
                    </li>
                    <li className="flex items-start gap-2 font-medium">
                      <SolidCheckIcon className="w-3.5 h-3.5 text-[#d97706] shrink-0 mt-0.5" /> Rapid 48-hour creative iteration cycle
                    </li>
                    <li className="flex items-start gap-2 font-medium">
                      <SolidCheckIcon className="w-3.5 h-3.5 text-[#d97706] shrink-0 mt-0.5" /> Direct WhatsApp communication with decision-makers
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Founder's Story & Philosophy */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider">
                  Our Mission &amp; Purpose
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                  We Started Go Ads Live to Fix the Broken Agency Model
                </h2>

                <p className="text-base text-slate-600 leading-relaxed">
                  Too many founders burn through hard-earned marketing capital with agencies that care more about locking in monthly retainers than generating profitable customer acquisition. We watched incredible D2C products fail simply because their ad partners ran stagnant creative campaigns and blamed the product.
                </p>

                <p className="text-base text-slate-600 leading-relaxed">
                  At Go Ads Live, we operate on a completely different premise: <strong>we act as your dedicated growth department</strong>. We unite direct-response copywriters, seasoned performance media buyers, high-converting UGC video creators, and Shopify web engineers under one synchronized engine.
                </p>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#0B081E] text-[#f5a623] flex items-center justify-center font-bold text-lg shadow-md">
                      ZA
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Zeeshan Aziz</h4>
                      <p className="text-xs text-slate-500">Founder &amp; Performance Marketing Director</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 italic pt-1 border-t border-slate-100">
                    &ldquo;I look after every single account personally. If your campaigns aren&rsquo;t making money, I want to know before you do. We treat client budgets like our own family capital.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            THE 4 PILLARS OF OUR GROWTH FLYWHEEL
            ========================================================= */}
        <section className="pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16 bg-white text-slate-900 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
              Comprehensive Growth System
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight max-w-2xl mx-auto">
              The 4 Pillars That Drive Predictable Brand Scale
            </h2>
            <p className="text-base text-slate-600 max-w-2xl mx-auto mt-3">
              We do not rely on hacks or temporary platform glitches. Our methodology is built on proven customer acquisition mechanics that scale sustainably.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14 text-left">
              {corePillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.step}
                    className="p-8 rounded-3xl bg-slate-50 border border-slate-200/90 hover:border-amber-400 hover:shadow-xl transition-all duration-300 relative group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#d97706] group-hover:bg-[#d97706] group-hover:text-white transition-colors duration-200">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-black text-slate-300 group-hover:text-[#f5a623] transition-colors">
                          {pillar.step}
                        </span>
                      </div>

                      <div className="text-xs font-bold text-[#d97706] uppercase tracking-wider mb-1">
                        {pillar.subtitle}
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 space-y-2">
                      {pillar.benefits.map((b, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <SolidCheckIcon className="w-3.5 h-3.5 text-[#d97706] shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            PROVEN WORK & LIVE DATA: META, GOOGLE, UGC & WEB
            ========================================================= */}
        <section className="py-20 lg:py-28 bg-[#FAF9FF] text-slate-900 border-t border-slate-200/80 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full-Spectrum Portfolio &amp; Live Proof</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight max-w-3xl mx-auto">
              High-Converting UGC Videos &amp; Sub-Second Custom Storefronts
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto mt-3">
              Scaling modern brands requires high-performing ad creatives and conversion-optimized websites. Explore our authentic UGC video ads and speed-optimized storefronts engineered by our in-house team.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-12">
              <button
                type="button"
                onClick={() => setActiveProofTab('all')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeProofTab === 'all'
                    ? 'bg-[#110A2E] text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                All Work ({ugcVideos.length + webProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveProofTab('ugc')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeProofTab === 'ugc'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                UGC Video Creatives ({ugcVideos.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveProofTab('web')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeProofTab === 'web'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                Website Development ({webProjects.length})
              </button>
            </div>

            {/* Content Display Grid */}
            <div className="space-y-12 text-left">
              
              {/* 3. UGC Video Creatives Showcases */}
              {(activeProofTab === 'all' || activeProofTab === 'ugc') && (
                <div className="space-y-4 pt-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
                      <h3 className="text-lg font-bold text-slate-900">UGC Video Creatives (Interactive Playable Videos)</h3>
                    </div>
                    <a href="/services" className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1">
                      <span>Explore UGC Video Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ugcVideos.map((video) => (
                      <div
                        key={video.id}
                        className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                      >
                        {/* 9:16 Video Player Container */}
                        <div
                          className="relative aspect-[9/16] w-full bg-black overflow-hidden cursor-pointer"
                          onClick={() => togglePlay(video.id)}
                        >
                          <video
                            id={`about-ugc-${video.id}`}
                            src={video.src}
                            poster={video.poster}
                            playsInline
                            loop
                            muted={mutedVideos[video.id] ?? true}
                            className="w-full h-full object-cover"
                          />

                          {/* Gradient Overlays */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                          {/* Top Badges */}
                          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10 pointer-events-none">
                            <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-wider">
                              {video.tag}
                            </span>
                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                          </div>

                          {/* Play/Pause Button Overlay */}
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div
                              className={`w-12 h-12 rounded-full bg-amber-500/90 text-white flex items-center justify-center shadow-lg transition-transform duration-200 ${
                                playingVideoId === video.id ? 'opacity-0 scale-75' : 'opacity-100 scale-100 group-hover:scale-110'
                              }`}
                            >
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </div>
                          </div>

                          {/* Mute/Unmute sound button */}
                          <button
                            type="button"
                            onClick={(e) => toggleMute(video.id, e)}
                            className="absolute bottom-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/90 transition-colors"
                            aria-label="Toggle Sound"
                          >
                            {mutedVideos[video.id] ? (
                              <VolumeX className="w-4 h-4 text-slate-300" />
                            ) : (
                              <Volume2 className="w-4 h-4 text-[#f5a623]" />
                            )}
                          </button>

                          {/* Bottom Info on Video */}
                          <div className="absolute bottom-3.5 left-3.5 right-14 pointer-events-none text-left z-10">
                            <div className="text-xs font-bold text-white drop-shadow-md leading-tight">
                              {video.title}
                            </div>
                            <div className="text-[11px] font-extrabold text-[#f5a623] drop-shadow-md mt-0.5">
                              {video.metric}
                            </div>
                          </div>
                        </div>

                        {/* Card Footer */}
                        <div className="p-4 bg-white border-t border-slate-100 text-left">
                          <p className="text-xs text-slate-600 line-clamp-2">
                            {video.submetric}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Website Development Showcases */}
              {(activeProofTab === 'all' || activeProofTab === 'web') && (
                <div className="space-y-4 pt-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                      <h3 className="text-lg font-bold text-slate-900">Custom Website &amp; Shopify Storefront Builds</h3>
                    </div>
                    <a href="/services/website-development" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
                      <span>Explore Web Development</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {webProjects.map((project, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-400 transition-all duration-200 flex flex-col justify-between"
                      >
                        <div>
                          {/* Browser Mockup Header */}
                          <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                              {project.tag}
                            </span>
                          </div>

                          {/* Screenshot */}
                          <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                            <img
                              src={project.img}
                              alt={project.title}
                              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                            <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[10px] font-bold text-emerald-400">
                              {project.metric}
                            </div>
                          </div>

                          <div className="p-5">
                            <h4 className="text-base font-bold text-slate-900 mb-1">{project.title}</h4>
                            <div className="text-xs font-semibold text-emerald-700 mb-2.5">{project.tech}</div>
                            <p className="text-xs text-slate-600 leading-relaxed font-normal">
                              {project.desc}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 pb-5 pt-0">
                          <a
                            href={project.link}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:text-emerald-600 transition-colors"
                          >
                            <span>Learn More About Web Architecture</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </section>


        {/* =========================================================
            OPERATING PRINCIPLES / CORE AGENCY VALUES
            ========================================================= */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-[#0F0B26] via-[#1A1244] to-[#0F0B26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs backdrop-blur-md">
              Our Non-Negotiables
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
              The Code of Ethics That Guides Every Campaign
            </h2>
            <p className="text-base text-slate-300 max-w-2xl mx-auto mt-3">
              We hold ourselves to standard operating principles that ensure your brand is always protected and primed for long-term equity growth.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14 text-left">
              {operatingPrinciples.map((op, idx) => {
                const Icon = op.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/50 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/20"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-[#f5a623] flex items-center justify-center font-bold mb-5 border border-amber-500/30 shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-white mb-2 leading-snug">
                        {op.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        {op.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            GLOBAL FOOTPRINT & LOCALIZED SCALING
            ========================================================= */}
        <section className="py-20 lg:py-24 bg-white text-slate-900 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
              International Reach
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Scaling D2C Brands Across 5 Strategic Global Regions
            </h2>
            <p className="text-base text-slate-600 max-w-2xl mx-auto mt-3">
              We understand currency dynamics, localized shipping thresholds, and seasonal consumer psychology across international markets.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 text-left">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-slate-900">India (Domestic D2C)</h3>
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-[#b45309] text-[11px] font-bold">HQ Operations</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Deep mastery of Cash on Delivery (COD) verification, RTO reduction, festive Diwali scaling, and tier-1/tier-2 vernacular creative angles.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-slate-900">Australia &amp; New Zealand</h3>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">AUD &amp; NZD Feeds</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Operated on Australian business hours with proven multi-account track records across Sydney, Melbourne, Brisbane, and Auckland brands.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-slate-900">United States &amp; Canada</h3>
                  <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold">High AOV Scaling</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  High-intent holiday scaling (BFCM, Q4 gift guides), Amazon-to-Shopify attribution, and dynamic bundle cross-sells for American buyers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FAQ SECTION
            ========================================================= */}
        <section className="py-20 lg:py-24 bg-[#FAF9FF] text-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-3">
                Frequently Asked Questions
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Everything You Need to Know About Partnering With Us
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-bold text-slate-900 text-base sm:text-lg focus:outline-none hover:text-[#d97706] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#d97706] shrink-0 ml-4" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 ml-4" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-6 sm:px-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            FINAL CALL TO ACTION BANNER
            ========================================================= */}
        <section className="py-24 bg-[#0b081e] text-white relative overflow-hidden border-t border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#f5a623] text-xs font-bold tracking-wide">
              <span>READY TO SCALE SUSTAINABLY?</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Get an Honest, No-Fluff Audit of Your Ad Account and Store
            </h2>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Schedule a 30-minute founder-to-founder strategy call. We will review your current ROAS, spot wasted ad spend leaks, and show you exactly how we would scale your revenue.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20would%20like%20to%20book%20a%20free%20growth%20audit."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-base shadow-lg shadow-amber-500/25 hover:scale-[1.02] transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Claim Your Free Growth Audit on WhatsApp</span>
              </a>
              <a
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-base border border-white/20 transition-all duration-200"
              >
                <span>Submit Website via Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-slate-400 pt-2">
              No pressure. No aggressive sales reps. Direct insights from agency leadership.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
