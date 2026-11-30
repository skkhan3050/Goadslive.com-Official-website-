import React, { useState, useEffect } from 'react';
import {
  Search,
  TrendingUp,
  Globe,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Star,
  ExternalLink,
  ChevronDown,
  Layers,
  Code,
  Zap,
  BarChart3,
  Award,
  Phone,
  Mail,
  MapPin,
  Building2,
  Cpu,
  ShoppingBag,
  Stethoscope,
  Landmark,
  Home,
  Truck,
  GraduationCap,
  Factory,
  Compass,
  Scale,
  Car,
  UtensilsCrossed,
  X,
  MessageCircle,
  Clock,
  Target
} from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import {
  SaasSvg,
  EcomSvg,
  HealthSvg,
  FinanceSvg,
  RealEstateSvg,
  LogisticsSvg,
  EducationSvg,
  ManufacturingSvg,
  TravelSvg,
  LegalSvg,
  AutomotiveSvg,
  HospitalitySvg
} from './IndustrySvgLogos';

export const SeoServicesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [auditUrl, setAuditUrl] = useState('');
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditSubmitted, setAuditSubmitted] = useState(false);
  const [activeTrackerIndex, setActiveTrackerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTrackerIndex((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const liveTrackerKeywords = [
    {
      kw: 'packers movers in kolkata',
      market: 'Google India (Pan-India)',
      vol: '9.9K/mo',
      rank: '#01',
      change: '+4 Pos',
      ctr: '31.4%',
      type: 'gold'
    },
    {
      kw: 'silver pendant online (USA)',
      market: 'Google US (D2C Export)',
      vol: '6.4K/mo',
      rank: '#01',
      change: '+9 Pos',
      ctr: '28.2%',
      type: 'gold'
    },
    {
      kw: 'top interior design in dubai',
      market: 'Google UAE (Corporate)',
      vol: '14.8K/mo',
      rank: '#01',
      change: '+6 Pos',
      ctr: '24.9%',
      type: 'gold'
    },
    {
      kw: 'crm software company kolkata',
      market: 'Google India (B2B SaaS)',
      vol: '3.2K/mo',
      rank: '#03',
      change: '+12 Pos',
      ctr: '18.7%',
      type: 'purple'
    }
  ];
  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    email: '',
    website: '',
    service: 'SEO Services (Organic Growth)',
    budget: '',
    city: ''
  });

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (auditUrl.trim()) {
      setLeadForm(prev => ({ ...prev, website: auditUrl }));
      setAuditModalOpen(true);
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuditSubmitted(true);
    setTimeout(() => {
      setAuditSubmitted(false);
      setAuditModalOpen(false);
      setAuditUrl('');
    }, 2500);
  };

  // State for horizontal animated count-up
  const [counts, setCounts] = useState({
    years: 0,
    projects: 0,
    countries: 0,
    retention: 0,
    rating: 0
  });

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      // easeOutExpo progress curve
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setCounts({
        years: Math.floor(ease * 16),
        projects: Math.floor(ease * 900),
        countries: Math.floor(ease * 12),
        retention: Math.floor(ease * 98),
        rating: +(ease * 4.5).toFixed(1)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts({
          years: 16,
          projects: 900,
          countries: 12,
          retention: 98,
          rating: 4.5
        });
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const industries = [
    {
      title: 'SaaS & Technology SEO for High-Intent B2B Growth',
      desc: 'High-intent keyword clusters, product feature comparisons, and bottom-of-funnel conversion architectures for SaaS growth.',
      cardClass: 'card-sky',
      Svg: SaasSvg
    },
    {
      title: 'E-Commerce SEO for Products, Categories & Conversions',
      desc: 'Faceted navigation handling, product structured-data implementation, category scaling, and commercial SEO focused on transactional search intent.',
      cardClass: 'card-rose',
      Svg: EcomSvg
    },
    {
      title: 'Healthcare & Clinic SEO for Trust and Local Search',
      desc: 'E-E-A-T-informed medical content practices, appropriate physician and healthcare structured data, local map pack visibility, and patient appointment pathways and conversion optimization.',
      cardClass: 'card-mint',
      Svg: HealthSvg
    },
    {
      title: 'Finance & Banking SEO for Competitive & YMYL Searches',
      desc: 'YMYL-sensitive content, financial tool/calculator optimization, institutional trust building, and competitive search optimization.',
      cardClass: 'card-yellow',
      Svg: FinanceSvg
    },
    {
      title: 'Real Estate SEO for Local Property Search & Qualified Leads',
      desc: 'Hyper-local property landing pages, location search intent clusters, relevant real-estate structured-data validation, and qualified buyer lead generation.',
      cardClass: 'card-purple',
      Svg: RealEstateSvg
    },
    {
      title: 'Logistics & Packers & Movers SEO Across Multiple Cities',
      desc: 'Multi-city Service + City architecture, route-based keyword targeting, and local proximity signals across multiple targeted hubs.',
      cardClass: 'card-peach',
      Svg: LogisticsSvg
    },
    {
      title: 'Education & EdTech SEO for Course & Student Search Intent',
      desc: 'Course discovery page hierarchies, student search intent clusters, institutional authority, and enrollment funnels.',
      cardClass: 'card-cream',
      Svg: EducationSvg
    },
    {
      title: 'Manufacturing & B2B SEO for High-Value Search Demand',
      desc: 'OEM & supplier search positioning, RFQ lead generation, technical specification indexing, and global export visibility.',
      cardClass: 'card-pink',
      Svg: ManufacturingSvg
    },
    {
      title: 'Travel & Tourism SEO for Destination & Booking Searches',
      desc: 'Destination-based landing pages, seasonal search capture, tour package booking intent mapping, and SEO for direct booking pages and booking engines.',
      cardClass: 'card-teal',
      Svg: TravelSvg
    },
    {
      title: 'Legal & Consulting SEO for High-Value Local Searches',
      desc: 'High-value localized client acquisition, attorney authority profiles, practice area siloing, and inquiry optimization.',
      cardClass: 'card-cornflower',
      Svg: LegalSvg
    },
    {
      title: 'Automotive & Dealership SEO for Local & Commercial Search',
      desc: 'Vehicle inventory structured data, optimization for qualified showroom visits, model comparison rankings, and multi-location dealership visibility.',
      cardClass: 'card-lime',
      Svg: AutomotiveSvg
    },
    {
      title: 'Hospitality & Restaurant SEO for Local & Near-Me Visibility',
      desc: 'Local search and near-me optimization, menu and local structured-data optimization, multi-location review signals, and improved local customer discovery.',
      cardClass: 'card-violet',
      Svg: HospitalitySvg
    }
  ];

  const localHubs = [
    {
      name: 'Salt Lake & Sector V',
      role: 'IT, SaaS & Tech Enterprise SEO',
      desc: 'IT/ITES parks, tech startups, SaaS firms, and corporate B2B enterprises needing national organic authority and enterprise search visibility.',
      tags: ['Sector V IT Parks', 'City Centre 1', 'B2B SaaS']
    },
    {
      name: 'Rajarhat & New Town',
      role: 'Corporate, Real Estate & FinTech SEO',
      desc: 'Commercial hubs, real estate developers, co-working centers, international schools, and multi-specialty healthcare institutions.',
      tags: ['DLF Cybercity', 'Action Area I & II', 'Real Estate SEO']
    },
    {
      name: 'Park Street & Camac Street',
      role: 'Commercial & Professional Services SEO',
      desc: 'Corporate law firms, chartered accountants, luxury lifestyle boutiques, fine dining venues, and financial consulting firms.',
      tags: ['BBD Bagh (Dalhousie)', 'Chowringhee', 'Corporate Advisory']
    },
    {
      name: 'Burrabazar & Posta',
      role: 'Wholesale, Trading & B2B Supplier SEO',
      desc: 'Major wholesale and trading markets in Kolkata, textile manufacturers, chemical suppliers, hardware distributors, and bulk B2B exporters.',
      tags: ['MG Road', 'Wholesale Trade', 'B2B Exporters']
    },
    {
      name: 'South Kolkata',
      role: 'Premium Retail, Healthcare & Clinic SEO',
      desc: 'D2C fashion brands, jewelry retailers, aesthetic dermatologists, IVF clinics, dental studios, and premier heritage eateries.',
      tags: ['Ballygunge', 'Alipore', 'Healthcare & D2C']
    },
    {
      name: 'Howrah & Industrial Belts',
      role: 'Manufacturing & Logistics SEO',
      desc: 'Iron & steel fabrication plants, heavy engineering suppliers, cold storage, warehousing, logistics, and multi-city relocation networks.',
      tags: ['Jalan Complex', 'Dhulagarh', 'Heavy Engineering']
    }
  ];

  const servicesSpectrum = [
    {
      title: 'Technical SEO Audit & Code Fixes',
      desc: 'Deep diagnostics covering crawling, indexing, Core Web Vitals, site architecture, JS SEO, canonicals, and robots directives.',
      icon: Code,
      image: '/images/seo/technical-audit-icon.png',
      imageScale: 'scale-[1.38]',
      badge: 'Foundation'
    },
    {
      title: 'On-Page Architecture & Content',
      desc: 'Titles, meta descriptions, headings, internal linking, semantic relevance, schema markup, and high-intent keyword mapping.',
      icon: Layers,
      image: '/images/seo/on-page-seo-icon.png',
      imageScale: 'scale-[1.08]',
      badge: 'Relevance'
    },
    {
      title: 'Off-Page SEO & Digital PR Authority',
      desc: 'Editorial backlink acquisition, high-authority digital PR mentions, brand citations, and strategic link profile growth.',
      icon: TrendingUp,
      image: '/images/seo/off-page-seo-icon.png',
      imageScale: 'scale-[1.08]',
      badge: 'Authority'
    },
    {
      title: 'Local SEO & Google Map Pack',
      desc: 'Google Business Profile optimization, local 3-pack rankings, NAP consistency, hyper-local neighborhood landing pages.',
      icon: MapPin,
      image: '/images/seo/local-seo-icon.png',
      imageScale: 'scale-[1.18]',
      badge: 'Local Intent'
    },
    {
      title: 'National Multi-City SEO',
      desc: 'Scalable Service + City architecture designed to dominate search rankings across Indian metropolitan cities without cannibalization.',
      icon: Globe,
      image: '/images/seo/national-seo-icon.webp',
      imageScale: 'scale-[1.02]',
      badge: 'Pan-India'
    },
    {
      title: 'International SEO (Multi-Country)',
      desc: 'Cross-border search targeting with hreflang implementation, country-specific ccTLD/subfolder setups, and native buyer intent keywords.',
      icon: Zap,
      image: '/images/seo/international-seo-icon.png',
      imageScale: 'scale-[1.08]',
      badge: 'Global'
    }
  ];

  const pricingPackages = [
    {
      name: 'Startup / Local SEO',
      price: '₹9,999',
      period: '/month',
      desc: 'Built for local businesses, clinics, and single-city service providers wanting top Google Map Pack & local rankings.',
      features: [
        'Up to 15 Target Keywords',
        'Google Business Profile Full Optimization',
        'Technical Site Health & Speed Audit',
        'On-Page Optimization (Up to 10 Pages)',
        'Local NAP Citations & Geo-Tagging',
        'Monthly Transparent Ranking Report',
        'Standard Email & Chat Support'
      ],
      popular: false
    },
    {
      name: 'Growth / National SEO',
      price: '₹24,999',
      period: '/month',
      desc: 'Ideal for scaling D2C brands, B2B companies, and multi-city businesses competing across India.',
      features: [
        'Up to 40 Target High-Intent Keywords',
        'Multi-City Service Architecture (5+ Cities)',
        'Comprehensive 100+ Point Technical SEO Fixes',
        'Content Strategy & Blog Topic Clusters',
        'High-Authority Digital PR & Backlinks',
        'Conversion Rate Optimization (CRO) Advice',
        'Dedicated Senior SEO Account Strategist',
        'Bi-Weekly Strategy Calls & Live Dashboard'
      ],
      popular: true
    },
    {
      name: 'Enterprise / Global SEO',
      price: '₹49,999',
      period: '/month',
      desc: 'For large portals, SaaS platforms, e-commerce stores (10,000+ URLs), and international cross-border brands.',
      features: [
        'Unlimited Keywords & Programmatic Clusters',
        'International Multi-Country (Hreflang) Setup',
        'In-House Developer Code & CMS Direct Fixes',
        'Core Web Vitals Perfection (90+ Scores)',
        'Enterprise Editorial Link Building & PR',
        'Full Product & Schema Markup Engineering',
        'Daily Crawl & Indexing Budget Monitoring',
        '24/7 Priority Support & Dedicated Team'
      ],
      popular: false
    }
  ];

  const faqs = [
    {
      q: 'What does an SEO company in Kolkata do?',
      a: 'We improve how easily search engines can crawl, understand, and rank your website, and how well your pages match what people are actually searching for. In practice that covers an in-depth technical audit and direct code fixes, on-page content architecture, local visibility for Kolkata-based searches, and authority building through genuine, relevant backlinks.'
    },
    {
      q: 'How much do SEO services in Kolkata cost?',
      a: 'It depends on your site’s current condition, competition level, and whether you need local, national, or international coverage. A small local business needs a different scope than an enterprise site with thousands of URLs. Our packages start from ₹9,999/month for local businesses up to ₹49,999/month for multi-country enterprise platforms. We provide a 100% free comprehensive audit before quoting.'
    },
    {
      q: 'How long does SEO take to show results?',
      a: 'Technical fixes—such as a blocked crawl path, slow page load, or broken canonicals—can improve indexation and visibility within 2 to 4 weeks once implemented. Meaningful ranking movement for competitive commercial keywords typically takes 3 to 6 months, and authority-driven compounding gains from digital PR and backlinks continue growing from month 6 onwards.'
    },
    {
      q: 'Is local SEO different from national SEO?',
      a: 'Yes! Local SEO focuses on proximity, Google Business Profile (map pack), and local citations to capture customers searching in a specific city or neighborhood (e.g., "interior designer in Salt Lake"). National SEO focuses on topic authority, deep content clusters, and competing in pan-India search results with no geographic limits.'
    },
    {
      q: 'Can you help a business target multiple cities across India?',
      a: 'Yes. Our proven Service + City architecture enables national brands (like our Agarwal Packers & Movers case study) to rank #1 across Mumbai, Kolkata, Bangalore, Delhi, Chennai, and Hyderabad simultaneously without keyword cannibalization or duplicate content penalties.'
    },
    {
      q: 'What is international SEO and can you handle multilingual sites?',
      a: 'International SEO optimizes your site for audiences outside India—covering country targeting, localized keyword research, hreflang implementation, and content reflecting local buyer intent in the USA, UAE, UK, and Australia. We also engineer multilingual SEO architectures for multi-language platforms.'
    },
    {
      q: 'What is technical SEO and why do you do code-level fixes?',
      a: 'Technical SEO governs how search engines crawl, render, and index your website. It includes Core Web Vitals, page speed, mobile usability, robots.txt, sitemaps, structured data, canonical tags, and JavaScript rendering. Because our team has in-house web engineers, we write and deploy code fixes directly rather than handing you a PDF of recommendations.'
    },
    {
      q: 'Do you provide e-commerce SEO for Shopify, WooCommerce, and custom stores?',
      a: 'Yes. E-commerce SEO requires specialized handling of faceted navigation, filter query strings, collection hierarchy, product structured data schema, and transactional keyword mapping to maximize cart checkouts and revenue.'
    },
    {
      q: 'Can SEO improve qualified leads and sales, not just rankings?',
      a: 'Rankings without conversions do not grow a business. We focus strictly on commercial and high-intent search terms—people who are ready to buy or hire—and optimize your landing page design, conversion paths, and calls-to-action to turn organic clicks into paying clients.'
    },
    {
      q: 'Why should I choose Go Ads Live for SEO?',
      a: 'You get 16+ years of digital expertise, 900+ projects delivered, 100% transparent reporting without black-hat tricks, and a dedicated team of SEO strategists and in-house developers who handle both the strategy and code-level execution.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9FF] text-slate-900 flex flex-col font-sans selection:bg-[#FAB20A] selection:text-black">
      {/* 1. Global Navigation Header */}
      <Header />

      {/* 2. Hero Section with SEO Analytics Graphic Background */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-[#0a051d] text-white border-b border-white/10">
        {/* Background Graphic Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/seo/hero-seo-bg.jpg"
            alt="SEO Analytics &amp; Performance Infrastructure"
            className="w-full h-full object-cover object-center opacity-80"
          />
          {/* Subtle directional gradient overlay to guarantee text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a051d]/95 via-[#0a051d]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a051d]/60 via-transparent to-[#0a051d]/90" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Column (Content) */}
            <div className="lg:col-span-7 text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 mb-6 shadow-sm backdrop-blur-md">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FAB20A] animate-pulse shadow-[0_0_8px_#FAB20A]" />
                <span className="text-xs sm:text-sm font-bold text-amber-300 tracking-wide">
                  Top SEO Company in Kolkata · Pan-India &amp; Global Authority
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-black leading-[1.14] tracking-tight mb-6 text-white">
                SEO Agency for Brands That Demand <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-300 bg-clip-text text-transparent">
                  Top Google Search Rankings
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8 font-normal">
                As a full-service SEO agency, Go Ads Live delivers comprehensive search engine optimization services. We engineer <strong className="text-white font-semibold">Technical SEO services</strong>, <strong className="text-white font-semibold">On-Page SEO</strong>, <strong className="text-white font-semibold">Off-Page SEO</strong>, <strong className="text-white font-semibold">Local SEO services</strong>, and <strong className="text-white font-semibold">Ecommerce SEO services</strong>. Our organic systems connect seamlessly with our <a href="/services/website-development" className="text-amber-400 font-semibold hover:underline">website development agency</a> and <a href="/services/google-ads" className="text-amber-400 font-semibold hover:underline">Google Ads management</a> to drive qualified organic conversions.
              </p>

              {/* Live URL Audit Bar */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-white/10 border border-white/20 shadow-2xl backdrop-blur-md max-w-xl mb-6">
                <form onSubmit={handleAuditSubmit} className="flex flex-col sm:flex-row items-center gap-2">
                  <div className="relative flex-1 w-full">
                    <Search className="w-5 h-5 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Enter Website URL (e.g. yourbrand.com)"
                      value={auditUrl}
                      onChange={(e) => setAuditUrl(e.target.value)}
                      required
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:border-[#FAB20A] focus:ring-2 focus:ring-amber-500/20 text-sm font-medium transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:scale-[1.02] transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>Get Free Audit</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Trust proof line */}
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-1 text-[#FAB20A]">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span><strong className="text-white">900+</strong> Digital Projects Delivered</span>
                <span className="hidden sm:inline text-slate-400">·</span>
                <span className="text-emerald-400 font-semibold">100% White-Hat Practices</span>
              </div>

              {/* Ratings Badges Bar (Google, Fiverr, Clutch, GoodFirms) */}
              <div className="mt-8 max-w-2xl">
                <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-between gap-y-4 gap-x-2 sm:gap-x-0 bg-[#091129]/95 border border-blue-500/30 shadow-[0_8px_30px_rgb(0,0,0,0.45)] rounded-2xl sm:rounded-full px-5 py-3 backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-slate-700/60 w-full">
                  {/* Google */}
                  <a
                    href="https://www.google.com/maps/place//data=!4m3!3m2!1s0x39f89e054a674bc7:0x3aa03c50b9f50915!12e1?source=g.page.m._&laa=merchant-review-solicitation"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View reviews on Google"
                    className="flex flex-col justify-center px-3 sm:px-4 py-1.5 sm:py-0 group transition-transform hover:scale-[1.03] first:pl-1"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center justify-center shrink-0">
                        <svg width="17" height="17" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
                          <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                        </svg>
                      </span>
                      <span className="text-[11px] font-extrabold tracking-wider text-white uppercase group-hover:text-blue-300 transition-colors">GOOGLE</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </div>
                      <span className="text-xs font-bold text-white">4.5</span>
                    </div>
                  </a>

                  {/* Fiverr */}
                  <a
                    href="https://www.fiverr.com/unikaind"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View reviews on Fiverr"
                    className="flex flex-col justify-center px-3 sm:px-4 py-1.5 sm:py-0 group transition-transform hover:scale-[1.03]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center justify-center shrink-0">
                        <svg width="17" height="17" viewBox="0 0 24 24">
                          <rect width="24" height="24" rx="5" fill="#1dbf73" />
                          <path fill="#ffffff" d="M10.8 7.2v1.7h-1.5c-.8 0-1.1.4-1.1 1.2v1.1h2.5l-.3 2.4H8.2V20H5.5v-6.4H3.8v-2.4h1.7V9.7c0-2.1 1.2-3.3 3.4-3.3.8 0 1.5.2 1.9.8zm5.5 2.1c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4 1.4-.6 1.4-1.4-.6-1.4-1.4-1.4zm-.2 3.9h-2.3V20h2.3v-6.8z" />
                        </svg>
                      </span>
                      <span className="text-[11px] font-extrabold tracking-wider text-white uppercase group-hover:text-emerald-300 transition-colors">FIVERR</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </div>
                      <span className="text-xs font-bold text-white">5.0</span>
                      <span className="text-[11px] text-slate-400 font-normal">(421)</span>
                    </div>
                  </a>

                  {/* Clutch */}
                  <a
                    href="https://clutch.co/profile/unika-infocom"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View reviews on Clutch"
                    className="flex flex-col justify-center px-3 sm:px-4 py-1.5 sm:py-0 group transition-transform hover:scale-[1.03]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center justify-center shrink-0">
                        <svg width="17" height="17" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="11" fill="#ff3d2e" />
                          <path d="M12 5.5a6.5 6.5 0 1 0 5.6 3.2" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                          <circle cx="12" cy="12" r="2.6" fill="#ffffff" />
                        </svg>
                      </span>
                      <span className="text-[11px] font-extrabold tracking-wider text-white uppercase group-hover:text-rose-300 transition-colors">CLUTCH</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </div>
                      <span className="text-xs font-bold text-white">4.9</span>
                    </div>
                  </a>

                  {/* GoodFirms */}
                  <a
                    href="https://www.goodfirms.co/company/unika-infocom-pvt-ltd"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View reviews on GoodFirms"
                    className="flex flex-col justify-center px-3 sm:px-4 py-1.5 sm:py-0 group transition-transform hover:scale-[1.03] last:pr-1"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center justify-center shrink-0">
                        <svg width="17" height="17" viewBox="0 0 24 24">
                          <rect width="24" height="24" rx="5" fill="#2563eb" />
                          <path fill="#ffffff" fillRule="evenodd" d="M5 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6zm3 2v8h8v-5h-5V9h5V8H8zm3 4h2v2h-2v-2z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="text-[11px] font-extrabold tracking-wider text-white uppercase group-hover:text-blue-300 transition-colors">GOODFIRMS</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </div>
                      <span className="text-xs font-bold text-white">4.9</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (Circular Radar Live Rank Tracker Dashboard with Orbiting Badges) */}
            <div className="lg:col-span-5 relative py-6">
              {/* Ambient radial glows */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-gradient-to-tr from-teal-500/10 via-amber-400/10 to-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

              <div className="usq-dash-container">
                {/* Floating Chip: Sample Core Web Vitals: PASS (Top Right) */}
                <div className="absolute -top-3 right-0 sm:right-2 z-30 px-3.5 py-1.5 rounded-full bg-[#0d162d]/90 border border-teal-500/40 text-teal-300 text-xs font-bold shadow-xl flex items-center gap-1.5 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span>Sample Core Web Vitals: PASS</span>
                </div>

                {/* Orbiting Platform Badges along the Circular Dashed Track */}
                <div className="usq-orbit-ring" aria-hidden="true" />

                {/* Smooth 360° Orbiting Track carrying all 6 Brand Badges */}
                <div className="usq-orbit-track-spinning" aria-label="Orbiting digital marketing & search platforms">
                  {/* 12 o'clock - Instagram */}
                  <div className="usq-orbit-badge" style={{ top: '0%', left: '50%' }} title="Instagram Ranking & Discovery">
                    <div className="usq-orbit-icon-counter">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <rect x="2" y="2" width="20" height="20" rx="5" stroke="url(#ig-grad)" strokeWidth="2" />
                        <circle cx="12" cy="12" r="4" stroke="url(#ig-grad)" strokeWidth="2" />
                        <circle cx="17.5" cy="6.5" r="1.5" fill="url(#ig-grad)" />
                        <defs>
                          <linearGradient id="ig-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#f58529" />
                            <stop offset="0.5" stopColor="#dd2a7b" />
                            <stop offset="1" stopColor="#8134af" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>

                  {/* 2 o'clock - YouTube */}
                  <div className="usq-orbit-badge" style={{ top: '25%', left: '93.3%' }} title="YouTube SEO & Video SERP">
                    <div className="usq-orbit-icon-counter">
                      <svg className="w-5 h-5 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </div>
                  </div>

                  {/* 4 o'clock - Pinterest */}
                  <div className="usq-orbit-badge" style={{ top: '75%', left: '93.3%' }} title="Pinterest Visual Search">
                    <div className="usq-orbit-icon-counter">
                      <svg className="w-5 h-5 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0a12 12 0 0 0-4.37 23.18c-.06-.98-.12-2.5.02-3.58.13-1.02.86-3.66.86-3.66s-.22-.44-.22-1.08c0-1.02.59-1.78 1.33-1.78.63 0 .93.47.93 1.04 0 .63-.4 1.58-.61 2.45-.17.74.37 1.35 1.1 1.35 1.32 0 2.34-1.39 2.34-3.4 0-1.78-1.28-3.02-3.1-3.02-2.27 0-3.6 1.7-3.6 3.45 0 .69.26 1.42.59 1.82a.24.24 0 0 1 .05.23c-.06.27-.2.82-.23.94-.04.16-.14.2-.32.12-1.2-.55-1.95-2.29-1.95-3.68 0-2.99 2.18-5.74 6.28-5.74 3.3 0 5.86 2.35 5.86 5.49 0 3.28-2.07 5.92-4.94 5.92-.96 0-1.87-.5-2.18-1.09l-.59 2.27c-.22.83-.8 1.88-1.2 2.51A12 12 0 1 0 12 0z" />
                      </svg>
                    </div>
                  </div>

                  {/* 6 o'clock - Google */}
                  <div className="usq-orbit-badge" style={{ top: '100%', left: '50%' }} title="Google Core Search">
                    <div className="usq-orbit-icon-counter">
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                    </div>
                  </div>

                  {/* 8 o'clock - Facebook */}
                  <div className="usq-orbit-badge" style={{ top: '75%', left: '6.7%' }} title="Facebook Organic Meta">
                    <div className="usq-orbit-icon-counter">
                      <svg className="w-5 h-5 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </div>
                  </div>

                  {/* 10 o'clock - Bing */}
                  <div className="usq-orbit-badge" style={{ top: '25%', left: '6.7%' }} title="Microsoft Bing Search">
                    <div className="usq-orbit-icon-counter">
                      <svg className="w-5 h-5 text-[#008373]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5.5 2L10.5 3.8V17.3L15.2 14.6L13.1 9.8L18.5 11.7L18.5 16.5L10.5 22L5.5 19.2V2Z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Main Dark Circular Radar Dashboard */}
                <div className="usq-dash-circle" role="img" aria-label="Illustrative SEO Performance &amp; Audit Dashboard">
                  {/* Top Header Pill */}
                  <div className="usq-dash-head">
                    <span className="usq-dash-title">
                      <span className="usq-dash-dot" />
                      SAMPLE RANK TRACKER
                    </span>
                    <span className="usq-live-badge-glow">+318% YoY</span>
                  </div>

                  {/* Radar Widget + Top 2 Keywords */}
                  <div className="flex items-center gap-3 w-[86%] mx-auto mb-1">
                    {/* Animated Radar Compass SVG */}
                    <div className="shrink-0 w-[68px] h-[68px] sm:w-[74px] sm:h-[74px] rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center shadow-[0_0_15px_rgba(253,228,40,0.15)]">
                      <svg className="usq-svg-anim usq-svg-pulse" viewBox="0 0 80 80" width="64" height="64" fill="none">
                        <circle cx="40" cy="40" r="36" fill="rgba(45,212,191,0.12)" stroke="#2dd4bf" strokeWidth="2" />
                        <circle cx="40" cy="40" r="24" fill="rgba(253,228,40,0.15)" stroke="#fde428" strokeWidth="2" strokeDasharray="4 3" />
                        <circle cx="40" cy="40" r="10" fill="#2dd4bf" />
                        <path d="M40 20V12M40 68V60M20 40H12M68 40H60" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" />
                        <polyline points="28 44 36 36 44 42 54 28" fill="none" stroke="#fde428" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>

                    {/* Top 2 Rows */}
                    <div className="flex-1 space-y-1.5 text-left">
                      <div className="usq-rank-row !w-full !m-0 !px-2.5 !py-1">
                        <span className="usq-rank-kw !max-w-[130px] sm:!max-w-[155px]">web development company in kolkata</span>
                        <span className="flex items-center shrink-0">
                          <span className="usq-rank-up">▲ 14</span>
                          <span className="usq-rank-pos">#1</span>
                        </span>
                      </div>
                      <div className="usq-rank-row !w-full !m-0 !px-2.5 !py-1">
                        <span className="usq-rank-kw !max-w-[130px] sm:!max-w-[155px]">crm software kolkata</span>
                        <span className="flex items-center shrink-0">
                          <span className="usq-rank-up">▲ 9</span>
                          <span className="usq-rank-pos">#3</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="usq-rank-row">
                    <span className="usq-rank-kw">packers movers in kolkata + 18 cities in india</span>
                    <span className="flex items-center shrink-0">
                      <span className="usq-rank-up" style={{ animationDelay: '0.8s' }}>▲ 22</span>
                      <span className="usq-rank-pos">avg #2</span>
                    </span>
                  </div>

                  {/* Row 4 */}
                  <div className="usq-rank-row">
                    <span className="usq-rank-kw">international seo · 4 countries</span>
                    <span className="flex items-center shrink-0">
                      <span className="usq-rank-up" style={{ animationDelay: '1.6s' }}>▲ 11</span>
                      <span className="usq-rank-pos">↑ Global SERP</span>
                    </span>
                  </div>

                  {/* Golden Sparkline Chart */}
                  <svg className="usq-sparkline" viewBox="0 0 300 55" preserveAspectRatio="none" aria-hidden="true">
                    <polyline
                      className="usq-sparkline-line"
                      points="0,48 30,44 60,46 90,36 120,38 150,26 180,28 210,16 240,18 270,9 300,6"
                      fill="none"
                      stroke="#ffd814"
                      strokeWidth="2.5"
                    />
                    <polyline
                      points="0,48 30,44 60,46 90,36 120,38 150,26 180,28 210,16 240,18 270,9 300,6"
                      fill="url(#usq-grad)"
                      stroke="none"
                      opacity="0.18"
                    />
                    <circle className="usq-sparkline-dot" cx="300" cy="6" r="4" fill="#ffd814" />
                    <defs>
                      <linearGradient id="usq-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ffd814" />
                        <stop offset="100%" stopColor="#ffd814" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Footer Metrics */}
                  <div className="usq-dash-foot">
                    <span className="usq-chip-pulse text-emerald-400 font-extrabold whitespace-nowrap">SAMPLE CLICKS ↑ 3.2X</span>
                    <span className="whitespace-nowrap text-slate-300 font-bold">INDEXED: 99.9%</span>
                    <span className="usq-chip-pulse text-teal-300 font-extrabold whitespace-nowrap" style={{ animationDelay: '1.2s' }}>CWV: PASS</span>
                  </div>
                </div>

                {/* Floating Bottom Left Badge: 16+ Yrs Kolkata SEO & Tech Bench */}
                <div className="absolute -bottom-3 left-0 sm:left-2 z-30 px-4 py-2.5 rounded-2xl bg-[#0c1326]/95 border border-amber-400/40 text-white shadow-2xl flex items-center gap-3 backdrop-blur-md">
                  <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-black text-sm shrink-0 shadow-md">
                    $
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-black text-amber-400 leading-tight">16+ Yrs</div>
                    <div className="text-[10px] text-slate-300 font-medium">Kolkata SEO &amp; Tech Bench</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Client Brand Logos Marquee (Single Continuous Line) */}
      <section className="py-8 bg-white border-y border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5">
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-widest">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Trusted Through 900+ Digital &amp; Technology Projects</span>
          </div>
        </div>

        <div className="brands-marquee-wrapper [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          <div className="brands-marquee-row marquee-row-1" aria-label="Trusted client logos">
            <div className="brands-marquee-track">
              {/* Unique Client Brand Logos */}
              <div className="brand-logo-card" title="Siddhi Vinayak Events - Hospitality & Events">
                <img src="/images/client-logos/sv_events.png" alt="Siddhi Vinayak Events" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Shree Balaji Realtors - Real Estate">
                <img src="/images/client-logos/shree_balaji.png" alt="Shree Balaji Realtors" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="The Auto Aura - Automotive Services">
                <img src="/images/client-logos/the_auto_aura.png" alt="The Auto Aura" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Proteien DXB - E-commerce & Fitness">
                <img src="/images/client-logos/protein_dxb.png" alt="Proteien DXB" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Aastra Aesthetic - Healthcare & Aesthetic Clinics">
                <img src="/images/client-logos/aastra_aesthetic.png" alt="Aastra Aesthetic" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Aura by Koyel - Beauty & Salon Services">
                <img src="/images/client-logos/koyel logo.png" alt="Aura by Koyel" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="VIBES Slimming | Beauty | Laser - Beauty & Wellness">
                <img src="/images/client-logos/vibes.png" alt="VIBES Slimming | Beauty | Laser" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Trade Pulse - Education & Training">
                <img src="/images/client-logos/trade_pulse.png" alt="Trade Pulse" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="ERI Clinics - Healthcare & Aesthetic Clinics">
                <img src="/images/client-logos/eri clinic.png" alt="ERI Clinics" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Bengal Ice (B.I.A) - Retail & E-commerce">
                <img src="/images/client-logos/bengal ice new (1).png" alt="Bengal Ice B.I.A" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="HS Healthcare - Healthcare Services">
                <img src="/images/client-logos/hs logo final.png" alt="HS Healthcare" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Social Night - Hospitality & Events">
                <img src="/images/client-logos/black logo.png" alt="Social Night" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="NAAT Mustafa - Professional Services & Media">
                <img src="/images/client-logos/naat logo (1).png" alt="NAAT Mustafa" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Aura by Pranvi - Beauty & Salon Services">
                <img src="/images/client-logos/aura_by_pranvi.png" alt="Aura by Pranvi" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="Tempo Traveller Rent Kolkata - Automotive & Travel">
                <img src="/images/client-logos/tempotraveller.webp" alt="Tempo Traveller Rent Kolkata" loading="lazy" />
              </div>
              <div className="brand-logo-card" title="GoAds Live - Digital Marketing & Media Buying">
                <img src="/images/goads-logo-trans.png" alt="GoAds Live" loading="lazy" />
              </div>

              {/* Duplicate set for seamless continuous single-line loop */}
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/sv_events.png" alt="Siddhi Vinayak Events" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/shree_balaji.png" alt="Shree Balaji Realtors" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/the_auto_aura.png" alt="The Auto Aura" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/protein_dxb.png" alt="Proteien DXB" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/aastra_aesthetic.png" alt="Aastra Aesthetic" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/koyel logo.png" alt="Aura by Koyel" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/vibes.png" alt="VIBES Slimming | Beauty | Laser" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/trade_pulse.png" alt="Trade Pulse" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/eri clinic.png" alt="ERI Clinics" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/bengal ice new (1).png" alt="Bengal Ice B.I.A" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/hs logo final.png" alt="HS Healthcare" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/black logo.png" alt="Social Night" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/naat logo (1).png" alt="NAAT Mustafa" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/aura_by_pranvi.png" alt="Aura by Pranvi" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/client-logos/tempotraveller.webp" alt="Tempo Traveller Rent Kolkata" loading="lazy" />
              </div>
              <div className="brand-logo-card" aria-hidden="true">
                <img src="/images/goads-logo-trans.png" alt="GoAds Live" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trust Stats Counter Band (Horizontal Countable with Smooth Animation) */}
      <section className="py-10 sm:py-12 bg-gradient-to-r from-[#0F0B26] via-[#1A1244] to-[#0F0B26] text-white border-y border-white/10 relative overflow-hidden">
        {/* Ambient background highlights */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 text-center">
            {/* 1. Years Experience */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group shadow-lg shadow-black/20 flex flex-col justify-center">
              <div className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#FAB20A] tracking-tight mb-1 font-mono">
                {counts.years}+
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wide">
                Years Experience
              </div>
            </div>

            {/* 2. Digital Projects */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group shadow-lg shadow-black/20 flex flex-col justify-center">
              <div className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#FAB20A] tracking-tight mb-1 font-mono">
                {counts.projects}+
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wide">
                Digital Projects
              </div>
            </div>

            {/* 3. Countries Served */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group shadow-lg shadow-black/20 flex flex-col justify-center">
              <div className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#FAB20A] tracking-tight mb-1 font-mono">
                {counts.countries}+
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wide">
                Countries Served
              </div>
            </div>

            {/* 4. Client Retention */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group shadow-lg shadow-black/20 flex flex-col justify-center">
              <div className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#FAB20A] tracking-tight mb-1 font-mono">
                {counts.retention}%
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wide">
                Client Retention
              </div>
            </div>

            {/* 5. Google Rating */}
            <div className="col-span-2 sm:col-span-1 p-4 sm:p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group shadow-lg shadow-black/20 flex flex-col justify-center">
              <div className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#FAB20A] tracking-tight mb-1 font-mono flex items-center justify-center gap-1">
                <span>{counts.rating.toFixed(1)}</span>
                <span className="text-amber-400 text-2xl sm:text-3xl">★</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wide">
                Google Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Cluster Jump Navigation */}
      <nav className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar text-xs font-semibold whitespace-nowrap">
            <span className="text-slate-400 uppercase tracking-wider text-[11px] font-bold mr-2">SEO Topics:</span>
            <a href="#approach" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">🎯 Approach</a>
            <a href="#onpage-vs-offpage" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">⚖️ On-Page vs Off-Page</a>
            <a href="#benefits" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">💡 Core Benefits</a>
            <a href="#industries" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">🏢 SEO by Industry</a>
            <a href="#local-kolkata" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">📍 Kolkata Hubs</a>
            <a href="#services-spectrum" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">⚡ Services Spectrum</a>
            <a href="#packages" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">💎 Packages &amp; Pricing</a>
            <a href="#faqs" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-[#d97706] transition-colors">❓ FAQs</a>
          </div>
        </div>
      </nav>

      {/* 6. Why Businesses Choose Our SEO (Approach & Live Verified Trajectory) */}
      <section id="approach" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
                Our Strategic Approach
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                Why Businesses Choose Our <br className="hidden sm:block" />
                <span className="text-[#d97706]">SEO Services in Kolkata</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Many SEO agencies start with generic keyword lists and spammy backlinks. <strong className="text-slate-900">We start with your website’s core technical foundation</strong>. If your site has crawl blocks, render errors, or Core Web Vitals issues, even the best content cannot perform.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our SEO engineers work directly alongside our web developers—so when a fix requires routing changes, server adjustments, canonical fixes, or schema markup implementation, it gets deployed directly to your codebase without delay.
              </p>

              {/* Verified Search Console Proof Callout */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-l-4 border-l-[#d97706] border border-amber-200/60 mb-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309] mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#d97706] animate-pulse" />
                  <span>Google Search Console Verified Case</span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  38.3K Organic Clicks &amp; 1.37M Impressions Generated in 6 Months
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Real client results tracked live: boosting high-value global &amp; local search queries to Top 3 positions with an average CTR of 2.8% and position 1 rankings for competitive commercial terms.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0 font-bold">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base mb-1">In-House Full-Stack Developers</h4>
                    <p className="text-xs sm:text-sm text-slate-600">Backend, routing, server speed, and CMS page fixes implemented directly in code.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Google Search Console Clean Photo Frame (Matching Screenshot Style) */}
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-white text-left group">
                <img
                  src="/images/seo/gsc-performance-proof.png"
                  alt="Google Search Console: 38.3K Total Clicks, 1.37M Impressions, 2.8% CTR, 19.3 Position"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <figcaption className="font-mono text-xs sm:text-[13px] text-slate-600 py-3 px-5 bg-slate-50 border-t border-slate-200/80 text-left flex items-center justify-between">
                  <span>Google Search Console · Performance on Search results · Last 6 months</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 6.1 Verified Google Search Console Performance Showcase (Client Dashboards) */}
      <section id="search-console-proofs" className="py-20 bg-slate-50/80 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Google Search Console Live Proofs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[40px] font-black text-slate-900 tracking-tight leading-tight">
              Verified SEO Dashboards: <span className="text-[#d97706]">Clicks, Impressions &amp; Rank Domination</span>
            </h2>
            <div className="w-12 h-1 bg-[#fde428] rounded-full mx-auto my-3 shadow-xs" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We don’t rely on vanity promises or artificial metrics. Here is raw performance data directly from Google Search Console showing massive organic growth, top-page positioning, and click surges across our client campaigns.
            </p>
          </div>

          <div className="space-y-12">
            {/* Case 1: 1.42M Clicks / 149M Impressions (YoY Growth) */}
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1 space-y-5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold">
                  <span>Enterprise Scale · Year-over-Year Growth Comparison</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                  +462,000 Additional Organic Clicks: <br />
                  <span className="text-[#d97706]">Scaling From 958K to 1.42M Clicks</span>
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  By overhauling the client’s internal site hierarchy, purging index bloat, and launching hyper-targeted cluster landing pages, we achieved a <strong className="text-slate-900">+48.2% Year-over-Year organic traffic surge</strong> and scaled total search visibility to an astonishing 149 Million impressions.
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Total Clicks</p>
                    <p className="text-xl font-black text-blue-600">1.42M</p>
                    <span className="text-[10px] font-bold text-emerald-600">+48.2% YoY</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Impressions</p>
                    <p className="text-xl font-black text-purple-600">149M</p>
                    <span className="text-[10px] font-bold text-emerald-600">+21.1% YoY</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Avg CTR</p>
                    <p className="text-xl font-black text-emerald-600">0.9%</p>
                    <span className="text-[10px] font-semibold text-slate-500">Up from 0.8%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Avg Position</p>
                    <p className="text-xl font-black text-amber-600">22.0</p>
                    <span className="text-[10px] font-semibold text-slate-500">High-volume rank</span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Massive non-branded discovery:</strong> Generating sustained commercial traffic without ad spend.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Algorithmic resilience:</strong> Traffic continued climbing through core Google search algorithm updates.</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                <figure className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-lg bg-white group hover:shadow-2xl transition-all duration-300">
                  <img
                    src="/images/seo/gsc-yoy-142m-growth.png"
                    alt="Google Search Console YoY Comparison: 1.42M Total Clicks, 149M Impressions"
                    className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                  <figcaption className="text-xs font-mono text-slate-500 py-2.5 px-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <span>GSC YoY Comparison · Last 3 months (2025 vs 2024)</span>
                    <span className="font-bold text-emerald-600">+48.2% Clicks</span>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Case 2: 12.3K Clicks / 1.08M Impressions in 90 Days */}
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <figure className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-lg bg-white group hover:shadow-2xl transition-all duration-300">
                  <img
                    src="/images/seo/gsc-12k-clicks-1m-impressions.webp"
                    alt="Google Search Console: 12.3K Total Clicks, 1.08M Impressions, 12.3 Avg Position"
                    className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                  <figcaption className="text-xs font-mono text-slate-500 py-2.5 px-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <span>Performance on Search results · Last 3 months</span>
                    <span className="font-bold text-blue-600">12.3K Clicks</span>
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7 space-y-5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
                  <span>Fast-Track Ramp · 90-Day Organic Turnaround</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                  From Indexing Stagnation to <br />
                  <span className="text-[#d97706]">1.08 Million Impressions in 90 Days</span>
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Addressing critical technical crawl errors, implementing clean schema structures, and publishing high-intent service content took this business from near zero visibility to <strong className="text-slate-900">over 1 Million Google impressions</strong> and an average search position of 12.3 within the first quarter.
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Total Clicks</p>
                    <p className="text-xl font-black text-blue-600">12.3K</p>
                    <span className="text-[10px] font-semibold text-slate-500">First 90 days</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Impressions</p>
                    <p className="text-xl font-black text-purple-600">1.08M</p>
                    <span className="text-[10px] font-semibold text-slate-500">Organic discovery</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Avg CTR</p>
                    <p className="text-xl font-black text-emerald-600">1.1%</p>
                    <span className="text-[10px] font-semibold text-slate-500">Broad search pool</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Avg Position</p>
                    <p className="text-xl font-black text-amber-600">12.3</p>
                    <span className="text-[10px] font-bold text-emerald-600">Page 1–2 trajectory</span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Core Web Vitals Remediation:</strong> Reduced LCP to under 1.8s, accelerating Googlebot crawling.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>High keyword velocity:</strong> Over 450+ transactional keywords indexed in the Top 20 results.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Case 3: 38.3K Clicks & #1 Position Query Domination */}
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1 space-y-5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#b45309] text-xs font-bold">
                  <span>High-Intent Query Domination · Commercial Rank 1</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                  Rank #1 Domination &amp; 48% CTR on <br />
                  <span className="text-[#d97706]">High-Value Commercial Queries</span>
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Demonstrating surgical search intent optimization: on competitive software and security queries, our client clinched <strong className="text-slate-900">Rank #1 with an unprecedented 48% Click-Through Rate</strong>, outranking major international tech publishers and capturing 38,300+ organic visitors.
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Total Clicks</p>
                    <p className="text-xl font-black text-blue-600">38.3K</p>
                    <span className="text-[10px] font-semibold text-slate-500">6-month window</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Impressions</p>
                    <p className="text-xl font-black text-purple-600">1.37M</p>
                    <span className="text-[10px] font-semibold text-slate-500">Total search reach</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Avg CTR</p>
                    <p className="text-xl font-black text-emerald-600">2.8%</p>
                    <span className="text-[10px] font-bold text-emerald-600">2.5x industry avg</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">Peak Keyword CTR</p>
                    <p className="text-xl font-black text-amber-600">48%</p>
                    <span className="text-[10px] font-bold text-amber-700">Position 1.1 (#1 Rank)</span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Rich snippet schema victory:</strong> Captured top answer boxes and rich FAQ SERP real estate.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>High commercial intent:</strong> Traffic converts at 3x higher rate than generic blog traffic.</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                <figure className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-lg bg-white group hover:shadow-2xl transition-all duration-300">
                  <img
                    src="/images/seo/gsc-protuts-38k-queries.png"
                    alt="Google Search Console: 38.3K Total Clicks, 1.37M Impressions, Query #1 Position"
                    className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                  <figcaption className="text-xs font-mono text-slate-500 py-2.5 px-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <span>GSC Queries Table · protuts.net</span>
                    <span className="font-bold text-amber-600">Rank #1 (48% CTR)</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. On-Page SEO vs Off-Page SEO Comparison Table */}
      <section id="onpage-vs-offpage" className="py-20 bg-[#F4F3FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-[#4f46e5] text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-[#4f46e5] animate-pulse" />
              <span>On-Page vs Off-Page</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
              <span className="text-[#4f46e5]">On-Page SEO vs Off-Page SEO</span>: Which Is More Effective?
            </h2>
            <div className="w-12 h-1 bg-[#fde428] rounded-full mx-auto my-4 shadow-xs" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Achieving dominant Google rankings requires balancing on-site structural relevance with external domain trust. Here is how both pillars compare and work in synergy.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200/80 text-xs">
                    <th className="py-4 px-6 text-slate-400 font-bold uppercase tracking-wider w-1/4">
                      Core Attribute
                    </th>
                    <th className="py-4 px-6 text-slate-900 font-extrabold text-sm sm:text-base w-[37.5%]">
                      <span>On-Page SEO</span>
                      <span className="ml-2.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 inline-block">
                        Internal
                      </span>
                    </th>
                    <th className="py-4 px-6 text-slate-900 font-extrabold text-sm sm:text-base w-[37.5%]">
                      <span>Off-Page SEO</span>
                      <span className="ml-2.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200 inline-block">
                        External
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  <tr className="hover:bg-indigo-50/20 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">What it controls</td>
                    <td className="py-4 px-6 text-slate-700">Everything hosted directly on your own website &amp; codebase</td>
                    <td className="py-4 px-6 text-slate-700">Authority signals and reputation footprint outside your domain</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors bg-slate-50/40">
                    <td className="py-4 px-6 font-bold text-slate-900">Main objective</td>
                    <td className="py-4 px-6 text-slate-700">Topical relevance, crawlability &amp; search intent fulfillment</td>
                    <td className="py-4 px-6 text-slate-700">Domain authority, trust equity &amp; industry prominence</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">Core examples</td>
                    <td className="py-4 px-6 text-slate-700">Title tags, content depth, JSON-LD schema, URL silos, internal links</td>
                    <td className="py-4 px-6 text-slate-700">High-tier backlinks, digital PR coverage, brand citations &amp; mentions</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors bg-slate-50/40">
                    <td className="py-4 px-6 font-bold text-slate-900">Dependency</td>
                    <td className="py-4 px-6 text-slate-700">100% within your direct operational control</td>
                    <td className="py-4 px-6 text-slate-700">Dependent on third-party editorial desks &amp; publishing webmasters</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">Speed of impact</td>
                    <td className="py-4 px-6 text-slate-700">Often faster—indexation updates reflect within days to weeks</td>
                    <td className="py-4 px-6 text-slate-700">Compounds over time—link equity builds momentum over 3–6 months</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors bg-slate-50/40">
                    <td className="py-4 px-6 font-bold text-slate-900">Long-term value</td>
                    <td className="py-4 px-6 text-slate-700">Compounds as your content library &amp; internal taxonomy expand</td>
                    <td className="py-4 px-6 text-slate-700">Compounds as your overall domain trust and search footprint grow</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">Algorithmic risk</td>
                    <td className="py-4 px-6 text-slate-700">Minimal risk when adhering strictly to White-Hat quality guidelines</td>
                    <td className="py-4 px-6 text-slate-700">Higher vulnerability if low-tier PBNs, link farms, or spam anchors are used</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors bg-slate-50/40">
                    <td className="py-4 px-6 font-bold text-slate-900">Measurement metrics</td>
                    <td className="py-4 px-6 text-slate-700">Keyword impressions, organic CTR, Core Web Vitals, Search Console indexing</td>
                    <td className="py-4 px-6 text-slate-700">Referring domains, Domain Rating / Authority, brand search volume</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/20 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">Typical activities</td>
                    <td className="py-4 px-6 text-slate-700">Code audits, keyword intent mapping, content engineering &amp; speed fixes</td>
                    <td className="py-4 px-6 text-slate-700">Data-driven PR pitching, editorial outreach, citation validation</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Core Business Benefits */}
      <section id="benefits" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-8 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-3">
                Core Business Impact
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Why SEO Matters for <span className="text-[#d97706]">Sustainable Business Growth</span>
              </h2>
            </div>
            <div className="lg:col-span-4 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-left">
              <div className="text-3xl font-black text-[#b45309] mb-1">53.3%</div>
              <p className="text-xs text-slate-700 leading-snug">
                of all trackable web traffic comes from organic search, according to BrightEdge Organic Benchmark data.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200/80 text-left hover:border-amber-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-5">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">01. Boost Online Visibility</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rank on page 1 for keywords your customers type every day, outranking competitors and building brand awareness.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200/80 text-left hover:border-amber-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold mb-5">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">02. High-Quality Commercial Traffic</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Attract visitors who already have buying intent—resulting in higher conversion rates and superior ROAS compared to untargeted traffic.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200/80 text-left hover:border-amber-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#b45309] flex items-center justify-center font-bold mb-5">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">03. Build Industry Authority</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Users trust organic rankings more than sponsored ads. High SERP positioning establishes immediate brand credibility.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200/80 text-left hover:border-amber-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">04. Cost-Effective Compounding ROI</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Unlike paid ads that stop the moment ad spend pauses, organic positions generate continuous leads without per-click fees.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200/80 text-left hover:border-amber-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold mb-5">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">05. Faster Page Speed &amp; UX</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Technical SEO directly improves Core Web Vitals, mobile responsiveness, and page speed—leading to lower bounce rates.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-gradient-to-br from-[#0F0B26] to-[#1E1744] text-white p-7 text-left flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 block">Take The First Step</span>
                <h3 className="text-xl font-bold mb-3">Free Website Diagnostic</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  Get a comprehensive technical and ranking audit from our senior SEO engineers.
                </p>
              </div>
              <button
                onClick={() => setAuditModalOpen(true)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] text-white font-extrabold text-xs uppercase tracking-wider hover:scale-[1.02] transition-all"
              >
                Claim Free SEO Audit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SEO by Industry (12 Dynamic Cards) */}
      <section id="industries" className="py-20 bg-[#FAF9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
              Vertical Expertise
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              SEO Services Engineered for <span className="text-[#d97706]">Your Specific Industry</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every vertical has unique search intents, schema markup requirements, and buyer conversion funnels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {industries.map((ind, i) => {
              const SvgComponent = ind.Svg;
              return (
                <div
                  key={i}
                  className={`usq-lottie-card ${ind.cardClass} group`}
                  onClick={() => {
                    setLeadForm(prev => ({ ...prev, service: `SEO - ${ind.title}` }));
                    setAuditModalOpen(true);
                  }}
                >
                  <div className="text-left relative z-10">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg sm:text-[19px] font-black text-slate-900 tracking-tight leading-snug group-hover:text-[#0b1638] transition-colors">
                        {ind.title}
                      </h3>
                      <span className="text-lg font-black text-slate-700 group-hover:translate-x-1 transition-transform inline-block">
                        &gt;
                      </span>
                    </div>
                    <div className="w-8 h-1 bg-[#fde428] rounded-full my-3 shadow-xs" />
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      {ind.desc}
                    </p>
                  </div>

                  <div className="card-anim flex justify-center items-center pt-6 pb-2 relative z-10">
                    <SvgComponent />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Kolkata Local SEO Hubs */}
      <section id="local-kolkata" className="py-20 bg-gradient-to-br from-[#0F0B26] via-[#1A1244] to-[#0F0B26] text-white relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs backdrop-blur-md">
              Local Search Dominance
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Hyper-Local SEO Across <span className="text-[#f5a623]">Kolkata’s Prime Commercial Hubs</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We engineer dedicated neighborhood landing pages, Google Business Profile optimization, and local structured data for Kolkata’s premier commercial centers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {localHubs.map((hub, i) => (
              <div
                key={i}
                className="p-7 rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/50 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/20"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-[#f5a623] flex items-center justify-center font-bold mb-4 border border-amber-500/30 shadow-xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-white mb-1">{hub.name}</h3>
                  <div className="text-xs text-[#f5a623] font-bold mb-3">{hub.role}</div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">{hub.desc}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                  {hub.tags.map((t, idx) => (
                    <span key={idx} className="text-[11px] px-2.5 py-1 rounded-md bg-white/10 text-slate-200 font-medium border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Complete Services Spectrum */}
      <section id="services-spectrum" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
              End-to-End Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              Complete Spectrum of <span className="text-[#d97706]">SEO Services in Kolkata</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From technical site audits to multi-country international expansions, our in-house engineering team handles every pillar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {servicesSpectrum.map((srv, i) => {
              const Icon = srv.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-center font-bold p-1.5 overflow-hidden shrink-0">
                        {srv.image ? (
                          <img
                            src={srv.image}
                            alt={srv.title}
                            className={`w-full h-full object-contain ${srv.imageScale || 'scale-100'} transition-transform duration-300`}
                            loading="lazy"
                          />
                        ) : (
                          <Icon className="w-8 h-8 text-[#b45309]" />
                        )}
                      </div>
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-200/70 text-slate-700 uppercase tracking-wider">
                        {srv.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 mb-3">{srv.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">{srv.desc}</p>
                  </div>
                  <button
                    onClick={() => setAuditModalOpen(true)}
                    className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-bold text-[#b45309] hover:text-[#d97706] transition-colors cursor-pointer"
                  >
                    <span>Request Audit For This Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Transparent Packages & Pricing */}
      <section id="packages" className="py-20 bg-[#F4F3FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
              Clear &amp; Predictable
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              Transparent <span className="text-[#d97706]">SEO Packages &amp; Pricing</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              No hidden fees, no lock-in contracts. Just measurable organic traffic growth and dedicated monthly execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPackages.map((pkg, i) => (
              <div
                key={i}
                className={`rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between text-left relative ${pkg.popular
                  ? 'bg-gradient-to-br from-[#0F0B26] via-[#1A1244] to-[#0F0B26] text-white shadow-2xl scale-105 border-2 border-amber-400/90 shadow-purple-950/40'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
                  }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] text-white text-xs font-black uppercase tracking-wider shadow-md">
                    Most Popular Growth Plan
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-black mb-2">{pkg.name}</h3>
                  <p className={`text-xs leading-relaxed mb-6 ${pkg.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                    {pkg.desc}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black text-[#d97706]">{pkg.price}</span>
                    <span className={`text-xs font-semibold ${pkg.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                      {pkg.period}
                    </span>
                  </div>

                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <svg
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5 fill-current"
                          viewBox="0 0 512 512"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                        </svg>
                        <span className={pkg.popular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setLeadForm(prev => ({ ...prev, service: `SEO Package - ${pkg.name}`, budget: pkg.price }));
                    setAuditModalOpen(true);
                  }}
                  className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 ${pkg.popular
                    ? 'bg-gradient-to-r from-[#d97706] to-[#f5a623] text-white hover:scale-102 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-900 text-white hover:bg-[#d97706]'
                    }`}
                >
                  Choose {pkg.name.split(' ')[0]} Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Comprehensive FAQs */}
      <section id="faqs" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
              Common Inquiries
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              Frequently Asked <span className="text-[#d97706]">SEO Questions</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Clear, transparent answers about SEO rankings, timelines, deliverables, and guarantees.
            </p>
          </div>

          <div className="space-y-4 text-left">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="font-bold text-slate-900 text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180 text-[#d97706]' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. Bottom High-Converting CTA Banner */}
      <section className="py-24 bg-[#0b081e] text-white text-center relative overflow-hidden border-t border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-6">
            Ready to Rank on Page #1 of Google?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Get an exhaustive 100+ check SEO audit of your website. We identify the technical hurdles, content gaps, and quick-win keyword opportunities holding you back.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setAuditModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Claim Your Free SEO Audit</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
            <a
              href="tel:+918100830850"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-base flex items-center justify-center gap-2 border border-white/20 transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call: +91 8100 830 850</span>
            </a>
          </div>
        </div>
      </section>

      {/* 15. Lead Audit Modal */}
      {auditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-7 sm:p-8 shadow-2xl text-left border border-slate-200">
            <button
              onClick={() => setAuditModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {auditSubmitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
                <h3 className="text-2xl font-black text-slate-900 mb-2">Audit Request Received!</h3>
                <p className="text-slate-600 text-sm">
                  Our senior SEO strategist will review your website and contact you within 24 hours with your full diagnostic report.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className="text-xs font-bold text-[#b45309] uppercase tracking-wider">Free SEO Diagnostic</span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">Request Your Free Website Audit</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill in your details below and our team will analyze your 100+ SEO parameters.
                  </p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name*</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#d97706] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Mobile Number*</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#d97706] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address*</label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#d97706] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Website URL*</label>
                    <input
                      type="text"
                      required
                      placeholder="https://yourwebsite.com"
                      value={leadForm.website}
                      onChange={(e) => setLeadForm({ ...leadForm, website: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#d97706] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">City / Location</label>
                      <input
                        type="text"
                        placeholder="e.g. Kolkata / Mumbai"
                        value={leadForm.city}
                        onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#d97706] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Estimated Budget</label>
                      <select
                        value={leadForm.budget}
                        onChange={(e) => setLeadForm({ ...leadForm, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-[#d97706] focus:bg-white"
                      >
                        <option value="">Select Monthly Budget</option>
                        <option value="₹9,999 - ₹15,000">₹9,999 - ₹15,000</option>
                        <option value="₹15,000 - ₹30,000">₹15,000 - ₹30,000</option>
                        <option value="₹30,000 - ₹50,000">₹30,000 - ₹50,000</option>
                        <option value="₹50,000+">₹50,000+ (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-amber-500/25 hover:scale-[1.01] transition-all cursor-pointer"
                  >
                    Submit Audit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href="https://wa.me/918100830850?text=Hi%2C%20I%20am%20interested%20in%20SEO%20Services%20from%20Go%20Ads%20Live."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-200"
        title="Chat with an SEO Strategist on WhatsApp"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </a>

      {/* 16. Global Footer */}
      <Footer />
    </div>
  );
};
