import React, { useState, useRef } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import {
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  ShieldCheck,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ChevronDown,
  Layers,
  Sparkles,
  PieChart,
  Target,
  BarChart3,
  Calendar,
  Globe2,
  Clock,
  Play,
  Pause,
  Award
} from 'lucide-react';

export const MetaAdsPage: React.FC = () => {
  // Carousel state for Proof Cards
  const proofTrackRef = useRef<HTMLDivElement>(null);
  const expTrackRef = useRef<HTMLDivElement>(null);

  // Video Playing States
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  // FAQ Accordion State (first item open by default)
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, direction: number) => {
    if (ref.current) {
      const scrollAmount = ref.current.clientWidth * 0.85 * direction;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  // Proof Results Carousel Data
  const proofCards = [
    {
      brand: 'Pink Cactii · Ethnic wear',
      roas: '10.72x ROAS',
      desc: '96 purchases in a month, best campaign at 28.36x',
      img: '/images/showcase/meta-campaign-1.jpg'
    },
    {
      brand: 'La Pink Fashion',
      roas: '10.50x ROAS',
      desc: '47 purchases in 30 days, best campaign at 18.41x',
      img: '/images/showcase/meta-campaign-2.jpg'
    },
    {
      brand: 'Omvai · Shopify',
      roas: '+266% sales',
      desc: '₹9.09L in sales and 234 orders in November 2024',
      img: '/images/showcase/meta-campaign-3.jpg'
    },
    {
      brand: 'Homsy · Home decor',
      roas: '853 purchases',
      desc: '₹4.56L spend at 3.19x ROAS, May to Jul 2026',
      img: '/images/showcase/meta-campaign-4.jpg'
    },
    {
      brand: 'Homsy · Shopify',
      roas: '+92% sales',
      desc: '₹14.1L in sales and 890 orders in 3 months',
      img: '/images/showcase/meta-campaign-1.jpg'
    },
    {
      brand: 'Aishwaryam Oils · Shopify',
      roas: '₹77L sales',
      desc: '5,020 orders and a 57% returning customer rate',
      img: '/images/showcase/meta-campaign-2.jpg'
    },
    {
      brand: 'Glamstory',
      roas: '3.41x ROAS',
      desc: '₹1.2L spend → ₹4.1L sales, 206 purchases',
      img: '/images/showcase/meta-campaign-3.jpg'
    },
    {
      brand: 'Reffair · Shopify',
      roas: '₹28L sales',
      desc: '823 orders, Jun to Aug 2026',
      img: '/images/showcase/meta-campaign-4.jpg'
    },
    {
      brand: 'Kalkandu · Singapore',
      roas: '2,583 purchases',
      desc: 'Indian food brand selling in Singapore, USD account',
      img: '/images/showcase/meta-campaign-1.jpg'
    }
  ];

  // Big Budget Experience Accounts Data
  const founderAccounts = [
    {
      client: 'Greenhouse brand · Europe',
      kpi: '$4.4M+ ad spend',
      desc: '3,018 purchases and 362M impressions, USD account',
      img: '/images/exp/exp-greenhouses-b.jpg'
    },
    {
      client: 'CGH Earth · Hospitality, Meta',
      kpi: '₹17.8L spend',
      desc: '7.3M impressions and website leads for resorts',
      img: '/images/exp/exp-cgh-meta-b.jpg'
    },
    {
      client: 'Phoenix Mall of Asia · Google Ads',
      kpi: '347K clicks',
      desc: '35.1M impressions at ₹3.63 average CPC',
      img: '/images/exp/exp-google-phoenix.jpg'
    },
    {
      client: 'Soundfun US · Google Ads',
      kpi: '377K clicks',
      desc: '172 conversions on $16.7K, US market',
      img: '/images/exp/exp-cgh-meta-b.jpg'
    },
    {
      client: 'CGH Earth · Google Ads',
      kpi: '163K clicks',
      desc: '2.23M impressions at ₹27 average CPC',
      img: '/images/exp/exp-google-phoenix.jpg'
    }
  ];

  // 8 FAQs
  const faqs = [
    {
      q: 'What does a Meta ads agency do?',
      a: 'A Meta ads agency plans, creates and manages your Facebook and Instagram ads. At Go Ads Live that means full campaign structure, Pixel and Conversions API (CAPI) tracking, demographic audience strategy, weekly creative testing, and transparent reporting—all judged strictly on net profit, purchase ROAS, and customer acquisition cost rather than vanity metrics.'
    },
    {
      q: 'How much budget do I need for Facebook and Instagram ads?',
      a: 'It depends on your average order value (AOV) and gross margins. Meta generally requires roughly 50 purchases a week per ad set to successfully exit the learning phase, so we reverse-engineer the required starting budget from your target cost per purchase. During your free audit, we calculate an exact starting budget tailored for India, Australia, or New Zealand.'
    },
    {
      q: 'How soon will I see results from Meta ads?',
      a: 'Most accounts demonstrate clear positive signals within the first 2 to 3 weeks once tracking infrastructure is cleaned up and initial creative tests go live. Stable, predictable and scalable growth typically requires 60 to 90 days of structured hook and creative iterations.'
    },
    {
      q: 'Do you work as a Meta ads agency for Australian and New Zealand brands?',
      a: 'Yes. We schedule meetings and reporting in your local business hours, report directly in AUD or NZD, and map seasonal ad campaigns around Australian and NZ peaks including Click Frenzy, Black Friday / Cyber Monday, Boxing Day, and EOFY. Our founders have also directly run international accounts exceeding $4.4M in media spend.'
    },
    {
      q: 'Do you run Advantage+ Shopping campaigns?',
      a: 'Yes. We deploy Advantage+ Shopping Campaigns (ASC) where your historical conversion data and pixel maturity support it, while retaining manual CBO/ABO setups for new product drops, specific category tests, or tight margin protection.'
    },
    {
      q: 'Do you make the ad creatives too?',
      a: 'Yes. We write high-converting direct-response hooks and scripts, produce static ads, and coordinate UGC videos every single week. If you already have an internal creative designer, we provide exhaustive briefs detailing the exact hooks, visual pacing, and angles to produce.'
    },
    {
      q: 'Will I own my ad account and data?',
      a: 'Always 100%. We operate strictly inside your Meta Business Manager via official Partner Access. Your ad accounts, pixel history, custom audiences, catalogs, and data remain entirely your company property forever.'
    },
    {
      q: "What's included in the free Meta ads audit?",
      a: 'We perform a forensic breakdown of your current account structure, Pixel/CAPI health, ad fatigue, creative angles, audience overlap, and checkout drop-offs. We highlight exactly where ad spend is leaking and hand you an actionable roadmap you can implement immediately.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9FF] text-slate-900 flex flex-col font-sans selection:bg-[#f5a623] selection:text-white">
      {/* 1. Global Navigation Header */}
      <Header />

      <main className="flex-grow">
        {/* =========================================================
            HERO SECTION WITH DYNAMIC BACKGROUND
            ========================================================= */}
        <section className="relative overflow-hidden bg-[#070514] text-white pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10">
          {/* Full-Section Background Image Layer */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <img
              src="/images/meta-ads-hero-bg.jpg"
              alt="Go Ads Live Meta Ads Scaling Background"
              className="w-full h-full object-cover object-center lg:object-[center_35%]"
            />
            {/* Dark luxury gradient overlays for crisp readability while preserving the glowing network & globe */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#070514]/95 via-[#070514]/85 to-[#070514]/60 lg:to-[#070514]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070514] via-transparent to-[#070514]/80" />
            <div className="absolute inset-0 bg-[#070514]/20" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6 uppercase tracking-wider">
              <a href="/" className="hover:text-[#f5a623] transition-colors">
                Home
              </a>
              <span>/</span>
              <a href="/#services" className="hover:text-[#f5a623] transition-colors">
                Services
              </a>
              <span>/</span>
              <span className="text-[#f5a623] font-bold">Meta Ads</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Hero Left Column */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold tracking-wider uppercase backdrop-blur-md shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse"></span>
                  <span>Meta Ads Agency • Facebook &amp; Instagram Ads</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
                  Meta Ads Agency for Ecommerce Brands that Want to{' '}
                  <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                    Scale Profitably
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                  Go Ads Live is an elite Meta Ads agency and Facebook ads agency for ecommerce and lead generation brands. We deliver full-funnel Facebook advertising services and Instagram advertising services — from creative testing and Meta Pixel tracking with Conversions API to profitable ecommerce Meta ads management, cross-channel synergy with our <a href="/services/google-ads" className="text-amber-400 font-semibold hover:underline">Google Ads agency</a>, and high-converting <a href="/services" className="text-amber-400 font-semibold hover:underline">UGC video creation services</a>.
                </p>

                {/* Markets We Serve Badges */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mr-1">
                    Markets:
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 text-white border border-white/20 backdrop-blur-md">
                    🇮🇳 India
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 text-white border border-white/20 backdrop-blur-md">
                    🇦🇺 Australia
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 text-white border border-white/20 backdrop-blur-md">
                    🇳🇿 New Zealand
                  </span>
                </div>

                {/* Hero CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                  <a
                    href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20would%20like%20to%20get%20a%20free%20Meta%20Ads%20Audit%20for%20my%20brand."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 hover:scale-[1.02] transition-all duration-200"
                  >
                    <span>Get a Free Meta Ads Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#tbh-results"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-sm sm:text-base border border-white/25 backdrop-blur-md transition-all duration-200"
                  >
                    <span>See Client Results</span>
                    <ArrowDownRightIcon />
                  </a>
                </div>

                {/* Microproof Bar */}
                <p className="text-xs sm:text-sm text-slate-300 font-medium pt-1">
                  <strong className="text-white font-bold">9.44x ROAS</strong> at ₹5L+ spend ·{' '}
                  <strong className="text-white font-bold">7,500+ orders</strong> generated from our Meta ads
                </p>
              </div>

              {/* Hero Right Column: Multi-Channel Marketing Ecosystem Visual */}
              <div className="lg:col-span-6 flex items-center justify-center relative">
                <div className="relative w-full max-w-lg flex items-center justify-center group">
                  {/* Ambient Glows */}
                  <div className="absolute w-80 h-80 bg-gradient-to-tr from-amber-500/25 via-[#f5a623]/20 to-purple-600/25 rounded-full blur-3xl pointer-events-none -top-10 -right-10 animate-pulse" />
                  <div className="absolute w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none -bottom-10 -left-10" />

                  {/* Multi-Channel Performance Marketing Illustration */}
                  <img
                    src="/images/meta-ads-hero-illustration.png"
                    alt="Go Ads Live Multi-Channel Meta &amp; Digital Ads Scaling Ecosystem"
                    className="relative z-10 w-full max-w-[380px] sm:max-w-[430px] h-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-all duration-500"
                  />

                  {/* Floating Micro Badge 1: Meta Certified Partner */}
                  <div className="absolute -top-3 left-2 sm:-left-4 z-20 px-3.5 py-2 rounded-2xl bg-[#0F0B26]/90 backdrop-blur-xl border border-white/15 shadow-xl flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs font-bold text-amber-300">Meta &amp; Instagram Certified</span>
                  </div>

                  {/* Floating Micro Badge 2: 9.44x ROAS Performance */}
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
            STATS BAND
            ========================================================= */}
        <section className="bg-[#0B081E] text-white py-12 sm:py-14 border-y border-purple-950/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              <div className="border-l-2 border-[#f5a623] pl-4 sm:pl-5 text-left">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-mono text-white">
                  ₹3Cr+
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Revenue generated for clients
                </p>
              </div>

              <div className="border-l-2 border-[#f5a623] pl-4 sm:pl-5 text-left">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-mono text-white">
                  7,500+
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Orders from our Meta ads
                </p>
              </div>

              <div className="border-l-2 border-[#f5a623] pl-4 sm:pl-5 text-left">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-mono text-[#f5a623]">
                  9.44x
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Best account ROAS at ₹5L+ spend
                </p>
              </div>

              <div className="border-l-2 border-[#f5a623] pl-4 sm:pl-5 text-left">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-mono text-white">
                  70+
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Ecommerce brands served
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            PROBLEMS SECTION - GLOSSY GLASSMORPHISM WITH DYNAMIC EFFECTS
            ========================================================= */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-[#FAF9FF] via-white to-[#F5F2FC] relative overflow-hidden border-b border-slate-100">
          {/* Ambient Decorative Light Orbs */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 -right-20 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-amber-500/5 via-purple-500/5 to-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mb-14 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                <span>Sound Familiar?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-[1.15]">
                Facebook &amp; Instagram Advertising Services{' '}
                <span className="bg-gradient-to-r from-rose-600 via-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                  Bottlenecks We Solve
                </span>
              </h2>
              <p className="mt-3.5 text-base text-slate-600 leading-relaxed font-normal">
                Most ecommerce and lead generation brands hit a growth ceiling on Meta. Our Meta ads management, Facebook lead generation frameworks, and Conversions API tracking eliminate these 6 common structural bottlenecks:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Problem 1 */}
              <div className="group relative rounded-3xl p-7 sm:p-8 bg-white/70 backdrop-blur-xl border border-white/90 shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06),0_0_0_1px_rgba(226,232,240,0.7)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.2),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white/95 transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                {/* Glossy Specular Light Reflection */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-amber-400/25 via-rose-400/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-white border border-amber-500/20 text-[#d97706] font-mono font-black text-sm flex items-center justify-center shadow-xs group-hover:bg-gradient-to-tr group-hover:from-[#d97706] group-hover:to-[#f5a623] group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                      01
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-rose-50/90 text-rose-700 border border-rose-200/80 backdrop-blur-sm group-hover:bg-amber-50 group-hover:text-[#d97706] group-hover:border-amber-200 transition-colors">
                      Margin Bleed
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#110A2E] group-hover:text-[#d97706] transition-colors duration-200 mt-5 mb-2.5 tracking-tight">
                    ROAS keeps dropping
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors">
                    Sales look fine on the dashboard, but after ad spend there is barely any profit left to pay suppliers or grow team headcount.
                  </p>
                </div>

                <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-[#d97706] transition-colors font-medium">
                  <span>Solved in our Scaling System</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Problem 2 */}
              <div className="group relative rounded-3xl p-7 sm:p-8 bg-white/70 backdrop-blur-xl border border-white/90 shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06),0_0_0_1px_rgba(226,232,240,0.7)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.2),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white/95 transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-amber-400/25 via-purple-400/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-white border border-amber-500/20 text-[#d97706] font-mono font-black text-sm flex items-center justify-center shadow-xs group-hover:bg-gradient-to-tr group-hover:from-[#d97706] group-hover:to-[#f5a623] group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                      02
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-rose-50/90 text-rose-700 border border-rose-200/80 backdrop-blur-sm group-hover:bg-amber-50 group-hover:text-[#d97706] group-hover:border-amber-200 transition-colors">
                      Audience Burn
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#110A2E] group-hover:text-[#d97706] transition-colors duration-200 mt-5 mb-2.5 tracking-tight">
                    CAC goes up every month
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors">
                    The same lookalikes and interest audiences cost more each month, and nobody on your marketing team can pinpoint why.
                  </p>
                </div>

                <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-[#d97706] transition-colors font-medium">
                  <span>Solved in our Scaling System</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Problem 3 */}
              <div className="group relative rounded-3xl p-7 sm:p-8 bg-white/70 backdrop-blur-xl border border-white/90 shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06),0_0_0_1px_rgba(226,232,240,0.7)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.2),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white/95 transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-amber-400/25 via-blue-400/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-white border border-amber-500/20 text-[#d97706] font-mono font-black text-sm flex items-center justify-center shadow-xs group-hover:bg-gradient-to-tr group-hover:from-[#d97706] group-hover:to-[#f5a623] group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                      03
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-rose-50/90 text-rose-700 border border-rose-200/80 backdrop-blur-sm group-hover:bg-amber-50 group-hover:text-[#d97706] group-hover:border-amber-200 transition-colors">
                      Scale Bottleneck
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#110A2E] group-hover:text-[#d97706] transition-colors duration-200 mt-5 mb-2.5 tracking-tight">
                    Results crash when you scale
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors">
                    You double the daily budget and immediately your cost per purchase doubles with it, completely destroying your campaign margin.
                  </p>
                </div>

                <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-[#d97706] transition-colors font-medium">
                  <span>Solved in our Scaling System</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Problem 4 */}
              <div className="group relative rounded-3xl p-7 sm:p-8 bg-white/70 backdrop-blur-xl border border-white/90 shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06),0_0_0_1px_rgba(226,232,240,0.7)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.2),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white/95 transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-amber-400/25 via-rose-400/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-white border border-amber-500/20 text-[#d97706] font-mono font-black text-sm flex items-center justify-center shadow-xs group-hover:bg-gradient-to-tr group-hover:from-[#d97706] group-hover:to-[#f5a623] group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                      04
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-rose-50/90 text-rose-700 border border-rose-200/80 backdrop-blur-sm group-hover:bg-amber-50 group-hover:text-[#d97706] group-hover:border-amber-200 transition-colors">
                      Creative Decay
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#110A2E] group-hover:text-[#d97706] transition-colors duration-200 mt-5 mb-2.5 tracking-tight">
                    Your ads look tired
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors">
                    The same 3 video creatives run for weeks without iteration. Ad frequency climbs and shoppers scroll straight past without tapping.
                  </p>
                </div>

                <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-[#d97706] transition-colors font-medium">
                  <span>Solved in our Scaling System</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Problem 5 */}
              <div className="group relative rounded-3xl p-7 sm:p-8 bg-white/70 backdrop-blur-xl border border-white/90 shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06),0_0_0_1px_rgba(226,232,240,0.7)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.2),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white/95 transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-amber-400/25 via-emerald-400/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-white border border-amber-500/20 text-[#d97706] font-mono font-black text-sm flex items-center justify-center shadow-xs group-hover:bg-gradient-to-tr group-hover:from-[#d97706] group-hover:to-[#f5a623] group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                      05
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-rose-50/90 text-rose-700 border border-rose-200/80 backdrop-blur-sm group-hover:bg-amber-50 group-hover:text-[#d97706] group-hover:border-amber-200 transition-colors">
                      Conversion Gap
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#110A2E] group-hover:text-[#d97706] transition-colors duration-200 mt-5 mb-2.5 tracking-tight">
                    Clicks, but no checkouts
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors">
                    High CTR traffic arrives, then leaves immediately. The creative angle, product landing page, and bundle offer do not match user intent.
                  </p>
                </div>

                <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-[#d97706] transition-colors font-medium">
                  <span>Solved in our Scaling System</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Problem 6 */}
              <div className="group relative rounded-3xl p-7 sm:p-8 bg-white/70 backdrop-blur-xl border border-white/90 shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06),0_0_0_1px_rgba(226,232,240,0.7)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.2),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white/95 transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-amber-400/25 via-purple-400/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-white border border-amber-500/20 text-[#d97706] font-mono font-black text-sm flex items-center justify-center shadow-xs group-hover:bg-gradient-to-tr group-hover:from-[#d97706] group-hover:to-[#f5a623] group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                      06
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-rose-50/90 text-rose-700 border border-rose-200/80 backdrop-blur-sm group-hover:bg-amber-50 group-hover:text-[#d97706] group-hover:border-amber-200 transition-colors">
                      Tracking Chaos
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#110A2E] group-hover:text-[#d97706] transition-colors duration-200 mt-5 mb-2.5 tracking-tight">
                    The account is a mess
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors">
                    Dozens of fragmented campaigns, random boosted posts, and broken Pixel/CAPI events. Meta's Andromeda algorithm cannot learn effectively.
                  </p>
                </div>

                <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-[#d97706] transition-colors font-medium">
                  <span>Solved in our Scaling System</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            CASE STUDIES SECTION
            ========================================================= */}
        <section id="tbh-results" className="py-20 lg:py-28 bg-[#F6F4FB] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold mb-2">
                Meta Ads Case Studies
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#100021] tracking-tight">
                Meta ads results from real client accounts
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                Screenshots straight from Ads Manager and Shopify. No mockups. Some brand names are hidden because their founders prefer it.
              </p>
            </div>

            {/* Case Study 1: D2C brand South India */}
            <article className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 mb-8 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <figure className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200/90 shadow-md">
                  <img
                    src="/images/showcase/meta-campaign-1.jpg"
                    alt="Meta Ads Manager: ₹5.2 lakh spent, 9.44 ROAS, 4,096 purchases"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <figcaption className="font-mono text-xs text-slate-500 py-2.5 px-4 bg-slate-50 border-t border-slate-200/80 text-left">
                    Ads Manager · 1 Apr to 16 Jun 2026 · 152 campaigns
                  </figcaption>
                </figure>

                <div className="lg:col-span-6 space-y-4 text-left">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#d97706] font-bold">
                    D2C brand · South India
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#100021] leading-snug">
                    ₹5.2L in ad spend turned into ₹49.1L in sales
                  </h3>

                  {/* KPIs */}
                  <div className="grid grid-cols-3 gap-3 py-2">
                    <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                      <small className="font-mono text-[11px] text-slate-500 uppercase tracking-wide block">
                        Spend
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#100021] font-mono">₹5.2L</b>
                    </div>
                    <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                      <small className="font-mono text-[11px] text-slate-500 uppercase tracking-wide block">
                        Revenue
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#100021] font-mono">₹49.1L</b>
                    </div>
                    <div className="border border-[#100021] rounded-xl p-3 bg-[#100021] text-white">
                      <small className="font-mono text-[11px] text-amber-300 uppercase tracking-wide block">
                        ROAS
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#f5a623] font-mono">9.44x</b>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600 leading-relaxed pt-1">
                    <p>
                      <strong className="text-[#100021]">Problem:</strong> They wanted to aggressively scale customer volume across South India without sacrificing bottom-line ROAS.
                    </p>
                    <p>
                      <strong className="text-[#100021]">What we did:</strong> State-level localized video campaigns, combo collection catalog ads, interest testing, high-LTV Shopify lookalikes, plus cost cap protections to prevent runaway CPCs.
                    </p>
                    <p className="text-emerald-700 font-semibold">
                      <strong>Result:</strong> 4,096 purchases in 11 weeks at a verified 9.44x blended ROAS.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Case Study 2: Beauty & Cosmetics India */}
            <article className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 mb-8 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-4 text-left order-2 lg:order-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#d97706] font-bold">
                    Beauty &amp; cosmetics · India
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#100021] leading-snug">
                    From ₹5.3L in ad spend to ₹35L in sales in one month
                  </h3>

                  {/* KPIs */}
                  <div className="grid grid-cols-3 gap-3 py-2">
                    <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                      <small className="font-mono text-[11px] text-slate-500 uppercase tracking-wide block">
                        Spend
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#100021] font-mono">₹5.3L</b>
                    </div>
                    <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                      <small className="font-mono text-[11px] text-slate-500 uppercase tracking-wide block">
                        Revenue
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#100021] font-mono">₹35L</b>
                    </div>
                    <div className="border border-[#100021] rounded-xl p-3 bg-[#100021] text-white">
                      <small className="font-mono text-[11px] text-amber-300 uppercase tracking-wide block">
                        ROAS
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#f5a623] font-mono">6.56x</b>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600 leading-relaxed pt-1">
                    <p>
                      <strong className="text-[#100021]">Problem:</strong> Acquisition costs deteriorated rapidly each time they increased their daily ad spend budget.
                    </p>
                    <p>
                      <strong className="text-[#100021]">What we did:</strong> Rebuilt the account framework from scratch, tested UGC demonstration hooks weekly, and continuously funneled capital into winning ad angles.
                    </p>
                    <p className="text-emerald-700 font-semibold">
                      <strong>Result:</strong> 1,550 verified orders in a single month at 6.56x blended account ROAS.
                    </p>
                  </div>
                </div>

                <figure className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200/90 shadow-md order-1 lg:order-2">
                  <img
                    src="/images/showcase/meta-campaign-2.jpg"
                    alt="Meta Ads Manager: beauty brand, ₹5.36 lakh spent, 6.56 ROAS"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <figcaption className="font-mono text-xs text-slate-500 py-2.5 px-4 bg-slate-50 border-t border-slate-200/80 text-left">
                    Ads Manager · May 2024 · 174 campaigns
                  </figcaption>
                </figure>
              </div>
            </article>

            {/* Case Study 3: The Latest Labels Fashion */}
            <article className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 mb-12 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <figure className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200/90 shadow-md">
                  <img
                    src="/images/showcase/meta-campaign-3.jpg"
                    alt="Meta Ads Manager: The Latest Labels, 4.11 ROAS, 115 purchases"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <figcaption className="font-mono text-xs text-slate-500 py-2.5 px-4 bg-slate-50 border-t border-slate-200/80 text-left">
                    Ads Manager · Jan to Mar 2026 · 51 campaigns
                  </figcaption>
                </figure>

                <div className="lg:col-span-6 space-y-4 text-left">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#d97706] font-bold">
                    Fashion · The Latest Labels
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#100021] leading-snug">
                    Selling a premium fashion label in India, Dubai and the USA
                  </h3>

                  {/* KPIs */}
                  <div className="grid grid-cols-3 gap-3 py-2">
                    <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                      <small className="font-mono text-[11px] text-slate-500 uppercase tracking-wide block">
                        Sales
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#100021] font-mono">₹13.8L</b>
                    </div>
                    <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                      <small className="font-mono text-[11px] text-slate-500 uppercase tracking-wide block">
                        CTR
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#100021] font-mono">5.27%</b>
                    </div>
                    <div className="border border-[#100021] rounded-xl p-3 bg-[#100021] text-white">
                      <small className="font-mono text-[11px] text-amber-300 uppercase tracking-wide block">
                        ROAS
                      </small>
                      <b className="text-lg sm:text-xl font-extrabold text-[#f5a623] font-mono">4.11x</b>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600 leading-relaxed pt-1">
                    <p>
                      <strong className="text-[#100021]">Problem:</strong> A high-ticket designer label required affluent buyers across Indian tier-1 cities and international NRI diaspora with high average basket sizes.
                    </p>
                    <p>
                      <strong className="text-[#100021]">What we did:</strong> High-AOV customer lookalikes, broad Advantage+ shopping, middle-funnel catalog retargeting, and isolated country campaigns for Dubai, Singapore, and the USA.
                    </p>
                    <p className="text-emerald-700 font-semibold">
                      <strong>Result:</strong> 115 high-ticket orders and ₹13.8L in sales at 4.11x ROAS, sustaining an exceptional 5.27% click-through rate.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Proof Results Horizontal Carousel */}
            <div className="relative pt-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                  More Meta Ads Proofs &amp; Shopify Dashboards
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => scrollTrack(proofTrackRef, -1)}
                    className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-[#f5a623] hover:text-white hover:border-[#f5a623] text-slate-700 flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer"
                    aria-label="Previous results"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => scrollTrack(proofTrackRef, 1)}
                    className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-[#f5a623] hover:text-white hover:border-[#f5a623] text-slate-700 flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer"
                    aria-label="Next results"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Slider Track */}
              <div
                ref={proofTrackRef}
                className="flex items-stretch gap-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none' }}
              >
                {proofCards.map((card, i) => (
                  <div
                    key={i}
                    className="w-[280px] sm:w-[320px] flex-shrink-0 snap-start rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-md hover:border-[#f5a623] transition-all duration-200 flex flex-col text-left"
                  >
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100">
                      <img
                        src={card.img}
                        alt={card.brand}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 flex flex-col justify-between flex-grow">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#d97706] font-bold block mb-1">
                          {card.brand}
                        </span>
                        <b className="text-xl font-mono font-extrabold text-[#100021] block mb-1">
                          {card.roas}
                        </b>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed mt-2">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FOUNDER VIDEO TESTIMONIALS SECTION
            ========================================================= */}
        <section className="py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Context */}
              <div className="lg:col-span-4 space-y-4 text-left">
                <span className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold">
                  In Their Words
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#100021] tracking-tight leading-tight">
                  What brand owners say about our Meta ads management
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  No scripts and no paid celebrity endorsements. These are real D2C brand founders sharing the exact revenue numbers, scaling friction, and bottom-line profit unlocked with Go Ads Live.
                </p>
                <div className="pt-2">
                  <a
                    href="#tbh-results"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#100021] text-[#100021] hover:bg-[#100021] hover:text-white font-bold text-sm transition-all duration-200"
                  >
                    <span>See All Results</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: 2 Video Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Testimonial 1 */}
                <div className="rounded-2xl border border-slate-200/90 overflow-hidden bg-slate-900 shadow-md group relative">
                  <div className="aspect-[9/14] relative flex items-center justify-center bg-slate-950 overflow-hidden">
                    <img
                      src="/Videos/posters/educart-qb-h1.webp"
                      alt="Shruti Singhal, The Noir Edit"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                    <button
                      type="button"
                      onClick={() => setPlayingVideo(playingVideo === 1 ? null : 1)}
                      className="w-14 h-14 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform relative z-10"
                      aria-label="Play video testimonial from Shruti Singhal"
                    >
                      {playingVideo === 1 ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
                    </button>

                    <div className="absolute bottom-4 left-4 right-4 z-10 text-left text-white">
                      <b className="text-base font-bold block">Shruti Singhal</b>
                      <span className="text-xs text-slate-300">The Noir Edit</span>
                    </div>
                  </div>
                </div>

                {/* Testimonial 2 */}
                <div className="rounded-2xl border border-slate-200/90 overflow-hidden bg-slate-900 shadow-md group relative">
                  <div className="aspect-[9/14] relative flex items-center justify-center bg-slate-950 overflow-hidden">
                    <img
                      src="/Videos/posters/fang-s6-h1.webp"
                      alt="Shaan Malhotra, The Panna Shop"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                    <button
                      type="button"
                      onClick={() => setPlayingVideo(playingVideo === 2 ? null : 2)}
                      className="w-14 h-14 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform relative z-10"
                      aria-label="Play video testimonial from Shaan Malhotra"
                    >
                      {playingVideo === 2 ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
                    </button>

                    <div className="absolute bottom-4 left-4 right-4 z-10 text-left text-white">
                      <b className="text-base font-bold block">Shaan Malhotra</b>
                      <span className="text-xs text-slate-300">The Panna Shop</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SERVICES INCLUDED (END TO END)
            ========================================================= */}
        <section className="py-20 lg:py-28 bg-[#FAF9FF] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold mb-2">
                What You Get
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#100021] tracking-tight">
                Meta ads management services, end to end
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Feature 1: The Core (Spotlight dark card) */}
              <div className="rounded-2xl p-8 bg-[#100021] text-white border border-[#100021] shadow-xl md:col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col justify-between text-left">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-amber-300 font-bold block mb-3">
                    The Core
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Full funnel Facebook and Instagram campaigns
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    Prospecting, retargeting and retention campaigns built around your unit economics and contribution margin, ensuring daily ad spend flows directly to profit centers. We keep the account lean so Meta’s machine-learning algorithm converges rapidly.
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Advantage+ Shopping Campaigns where your historical customer data supports it, paired with rigorous manual cost-cap setups where margin protection is essential.
                  </p>
                </div>
                <div className="pt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-amber-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Includes Daily Budget &amp; Bid Optimization</span>
                </div>
              </div>

              {/* Feature 2: Pixel + CAPI */}
              <div className="rounded-2xl p-7 bg-white border border-slate-200/90 shadow-sm text-left hover:border-[#f5a623] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#d97706] flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#100021] mb-2">Pixel + Conversions API</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Clean server-side purchase tracking on Shopify or WooCommerce, ensuring Meta optimizes around 100% accurate, deduplicated revenue events rather than estimated browser data.
                </p>
              </div>

              {/* Feature 3: Catalog & DPA */}
              <div className="rounded-2xl p-7 bg-white border border-slate-200/90 shadow-sm text-left hover:border-[#f5a623] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#d97706] flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#100021] mb-2">Catalog &amp; dynamic product ads</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Your live product inventory feed turned into personalized carousel and collection ads that dynamically present shoppers with the exact products and bundles they viewed.
                </p>
              </div>

              {/* Feature 4: Weekly Creative Testing */}
              <div className="rounded-2xl p-7 bg-white border border-slate-200/90 shadow-sm text-left hover:border-[#f5a623] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#d97706] flex items-center justify-center mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#100021] mb-2">Weekly creative testing</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Continuous iteration of fresh hooks, direct-response UGC reels, and high-CTR statics every single week. Winning concepts scale up, while fatigue-prone creatives are paused.
                </p>
              </div>

              {/* Feature 5: Clear Weekly Reporting */}
              <div className="rounded-2xl p-7 bg-white border border-slate-200/90 shadow-sm text-left hover:border-[#f5a623] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#d97706] flex items-center justify-center mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#100021] mb-2">Clear weekly reporting</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ad spend, blended revenue, blended ROAS, and blended CAC consolidated in one single weekly executive dashboard—plus explicit bullet points on exactly what we test next.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            30-DAY ONBOARDING ROADMAP
            ========================================================= */}
        <section className="py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold mb-2">
                Onboarding
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#100021] tracking-tight">
                How our Facebook ads agency gets you live in 30 days
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {/* Week 1 */}
              <div className="p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80">
                <div className="flex items-center gap-3 font-mono text-xs text-[#d97706] font-bold uppercase tracking-wider mb-3">
                  <span>Week 1</span>
                  <div className="h-0.5 flex-grow bg-gradient-to-r from-[#f5a623] to-transparent"></div>
                </div>
                <h3 className="text-xl font-bold text-[#100021] mb-2">Audit &amp; research</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Full ad account audit, server-side CAPI tracking verification, competitor research from the Meta Ad Library, and customer avatar purchase analysis.
                </p>
              </div>

              {/* Week 2 */}
              <div className="p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80">
                <div className="flex items-center gap-3 font-mono text-xs text-[#d97706] font-bold uppercase tracking-wider mb-3">
                  <span>Week 2</span>
                  <div className="h-0.5 flex-grow bg-gradient-to-r from-[#f5a623] to-transparent"></div>
                </div>
                <h3 className="text-xl font-bold text-[#100021] mb-2">Creative testing</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  New direct-response angles and UGC video variations go live, engineered directly from what your target buyers emotionally care about.
                </p>
              </div>

              {/* Week 3 */}
              <div className="p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80">
                <div className="flex items-center gap-3 font-mono text-xs text-[#d97706] font-bold uppercase tracking-wider mb-3">
                  <span>Week 3</span>
                  <div className="h-0.5 flex-grow bg-gradient-to-r from-[#f5a623] to-transparent"></div>
                </div>
                <h3 className="text-xl font-bold text-[#100021] mb-2">Optimisation</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Cut losing ads without hesitation, isolate funnel drop-offs, optimize PDP conversion rates, and tighten your cost per purchase.
                </p>
              </div>

              {/* Week 4 */}
              <div className="p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80">
                <div className="flex items-center gap-3 font-mono text-xs text-[#d97706] font-bold uppercase tracking-wider mb-3">
                  <span>Week 4</span>
                  <div className="h-0.5 flex-grow bg-gradient-to-r from-[#f5a623] to-transparent"></div>
                </div>
                <h3 className="text-xl font-bold text-[#100021] mb-2">Scaling plan</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Budget shifts aggressively to winning creative clusters, and you receive an actionable 90-day growth and margin trajectory plan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            WHY GO ADS LIVE / WHY US
            ========================================================= */}
        <section className="py-20 lg:py-24 bg-[#F6F4FB] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold">
                  Why Go Ads Live
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#100021] tracking-tight leading-tight">
                  Why ecommerce founders choose us as their Meta ads agency
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  Most Facebook ads agencies chase cheap clicks and vanity impressions. We manage Meta ads like it is our own hard-earned money, because for a scaling D2C brand, ad spend is your largest capital expense after raw inventory.
                </p>
              </div>

              <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-[#d97706] flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#100021]">Founder Led Attention</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      Our agency founders, Md. Danish Khan &amp; Zeeshan Aziz, manage and optimize accounts directly. You are never handed off to an untrained intern or junior account manager.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-[#d97706] flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#100021]">Engineered for D2C &amp; Ecommerce</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      We specialize exclusively in Shopify and WooCommerce brands across fashion, ethnic wear, jewelry, beauty, wellness, gourmet food, and luxury home decor.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-[#d97706] flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#100021]">Creative-First Direct Response</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      On modern Meta, the creative is the targeting. We test multi-hook videos, dynamic product catalog ads, and angle variations every week via our dedicated UGC video production pipeline.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-[#d97706] flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#100021]">Full Funnel Ecosystem</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      Meta Ads deliver maximum ROAS when paired with Google Search catching high-intent brand queries and a lightning-fast Shopify landing page built to convert.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-[#d97706] flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#100021]">Verified Proof, Not Vanity Promises</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      Every single case study, screenshot, and testimonial we publish is backed by unedited Ads Manager and Shopify store data.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FOUNDER'S EXPERIENCE (BIG BUDGET ACCOUNTS)
            ========================================================= */}
        <section className="py-24 bg-[#0b081e] text-white relative overflow-hidden border-y border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-left">
              <div className="max-w-3xl">
                <p className="font-mono text-xs uppercase tracking-widest text-[#f5a623] font-bold mb-2">
                  Founder's Experience
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  Big budget ad accounts our founder has run
                </h2>
                <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                  Through international agency partnerships, our founders have managed enterprise accounts far beyond a typical D2C budget, including global brands spending in USD. That elite enterprise experience goes directly into every account we manage.
                </p>
              </div>

              <div className="flex items-center gap-2 mt-6 md:mt-0">
                <button
                  onClick={() => scrollTrack(expTrackRef, -1)}
                  className="w-10 h-10 rounded-full border border-purple-800 bg-[#140D2F] hover:bg-[#f5a623] hover:text-slate-900 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  aria-label="Previous account"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollTrack(expTrackRef, 1)}
                  className="w-10 h-10 rounded-full border border-purple-800 bg-[#140D2F] hover:bg-[#f5a623] hover:text-slate-900 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  aria-label="Next account"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Carousel Slider */}
            <div
              ref={expTrackRef}
              className="flex items-stretch gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none' }}
            >
              {founderAccounts.map((item, idx) => (
                <div
                  key={idx}
                  className="w-[300px] sm:w-[360px] flex-shrink-0 snap-start rounded-2xl bg-[#140D2F] border border-purple-900/50 overflow-hidden shadow-xl hover:border-[#f5a623] transition-all flex flex-col text-left"
                >
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden border-b border-purple-900/40">
                    <img
                      src={item.img}
                      alt={item.client}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-amber-300 font-bold block mb-1">
                        {item.client}
                      </span>
                      <b className="text-2xl font-mono font-extrabold text-white block mb-2">
                        {item.kpi}
                      </b>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-400 mt-6 text-left font-mono">
              * Enterprise partnership projects led by our founding directors. Sensitive client specifics masked under NDA.
            </p>
          </div>
        </section>

        {/* =========================================================
            WHERE WE WORK (GLOBAL MARKETS)
            ========================================================= */}
        <section className="py-20 lg:py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold mb-2">
                Where We Work
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#100021] tracking-tight">
                Meta ads agency for India, Australia and New Zealand
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
              {/* India */}
              <div className="p-8 rounded-2xl bg-[#FAF9FF] border border-slate-200/80 hover:border-[#f5a623] transition-colors">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded bg-[#d97706] text-white inline-block mb-4">
                  IN
                </span>
                <h3 className="text-xl font-bold text-[#100021] mb-3">Meta ads agency in India</h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Facebook and Instagram ads for Shopify &amp; D2C brands in fashion, ethnic wear, jewelry, beauty, food, and home decor.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Prepaid vs COD conversion strategies, OTP validation, and Return-to-Origin (RTO) control.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Aggressive festive season scaling for Diwali, Navratri, wedding season, and EOSS clearance.</span>
                  </li>
                </ul>
              </div>

              {/* Australia */}
              <div className="p-8 rounded-2xl bg-[#FAF9FF] border border-slate-200/80 hover:border-[#f5a623] transition-colors">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded bg-[#d97706] text-white inline-block mb-4">
                  AU
                </span>
                <h3 className="text-xl font-bold text-[#100021] mb-3">Facebook ads agency in Australia</h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Meta ads for apparel, beauty, skincare, and lifestyle brands selling across Sydney, Melbourne, and Brisbane.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Pre-planned promotional peaks for Click Frenzy, Black Friday, Boxing Day, Afterpay Day, and EOFY.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Transparent ad budgets, invoicing, and weekly reporting in AUD.</span>
                  </li>
                </ul>
              </div>

              {/* New Zealand */}
              <div className="p-8 rounded-2xl bg-[#FAF9FF] border border-slate-200/80 hover:border-[#f5a623] transition-colors">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded bg-[#d97706] text-white inline-block mb-4">
                  NZ
                </span>
                <h3 className="text-xl font-bold text-[#100021] mb-3">Meta ads agency in New Zealand</h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Smaller geographic audience pools require disciplined frequency capping and creative rotation to stop ad fatigue.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Cross-Tasman expansion: Scaling established New Zealand brands into Australian markets when inventory is ready.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">▪</span>
                    <span>Clean media spend reconciliation and reporting in NZD.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-[#F6F4FB] border border-slate-200/80 text-left text-sm text-slate-700 flex items-center gap-3">
              <Globe2 className="w-5 h-5 text-[#d97706] shrink-0" />
              <p>
                <strong className="text-[#100021]">Calls in your business hours.</strong> We run our operational calendar around Australian and New Zealand morning timezones, giving you senior direct founder media buying without expensive Sydney or Auckland agency retainers.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            FOUNDER QUOTE & COMMITMENT
            ========================================================= */}
        <section className="py-16 bg-white border-b border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF9FF] border border-slate-200/90 flex flex-col md:flex-row items-center gap-8 text-left shadow-sm">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#100021] text-white flex items-center justify-center font-extrabold text-3xl font-mono shrink-0 shadow-lg border-4 border-amber-400">
                GA
              </div>
              <div className="space-y-3">
                <blockquote className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#100021] leading-snug tracking-tight">
                  "I look after every account myself. No juniors, no handoffs. If your marketing isn't making money, I want to know before you do."
                </blockquote>
                <p className="text-sm text-slate-600 font-medium">
                  <b className="text-[#100021]">Md. Danish Khan &amp; Zeeshan Aziz</b>, Founders, Go Ads Live · India, Australia &amp; Global Markets ·{' '}
                  <a
                    href="https://wa.me/917439469915"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d97706] font-bold underline hover:text-[#b45309]"
                  >
                    Connect on WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FAQ ACCORDION
            ========================================================= */}
        <section className="py-20 lg:py-28 bg-[#FAF9FF] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold">
                  FAQ
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#100021] tracking-tight leading-tight">
                  Meta ads agency FAQs
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Still unsure if our Meta Ads scaling playbook fits your store's stage? Message us directly on WhatsApp for immediate answers.
                </p>
                <div className="pt-2">
                  <a
                    href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20have%20questions%20about%20your%20Meta%20Ads%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-slate-200">
                {faqs.map((faq, i) => (
                  <div key={i} className="py-5">
                    <button
                      type="button"
                      onClick={() => toggleFaq(i)}
                      className="w-full flex items-center justify-between text-left font-bold text-base sm:text-lg text-[#100021] hover:text-[#d97706] transition-colors focus:outline-none cursor-pointer"
                      aria-expanded={openFaq === i}
                    >
                      <span className="pr-4">{faq.q}</span>
                      <span className="font-mono text-xl text-[#d97706] shrink-0">
                        {openFaq === i ? '−' : '+'}
                      </span>
                    </button>
                    {openFaq === i && (
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6 animate-in fade-in-50 duration-150">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            PAIR IT WITH (RELATED SERVICES)
            ========================================================= */}
        <section className="py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
            <div className="max-w-3xl mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-[#d97706] font-bold mb-2">
                Works Well With
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#100021] tracking-tight">
                Pair it with
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Google Ads */}
              <a
                href="/#services"
                className="group p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80 hover:border-[#f5a623] hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#d97706] font-bold block mb-2">
                    Search Intent
                  </span>
                  <h3 className="text-lg font-bold text-[#100021] mb-2 group-hover:text-[#d97706] transition-colors">
                    Google Ads
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Search, Shopping, and Performance Max (PMax) to capture high-intent buyers who are already looking for your products.
                  </p>
                </div>
                <span className="font-bold text-xs text-[#d97706] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Google Ads →
                </span>
              </a>

              {/* Website Development */}
              <a
                href="/services/website-development"
                className="group p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80 hover:border-[#f5a623] hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#d97706] font-bold block mb-2">
                    Conversion Rate
                  </span>
                  <h3 className="text-lg font-bold text-[#100021] mb-2 group-hover:text-[#d97706] transition-colors">
                    Website Development
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Lightning-fast Shopify &amp; custom React/WordPress e-commerce stores engineered specifically to convert paid ad traffic.
                  </p>
                </div>
                <span className="font-bold text-xs text-[#d97706] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Website Dev →
                </span>
              </a>

              {/* UGC Video Creation */}
              <a
                href="/services"
                className="group p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80 hover:border-[#f5a623] hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#d97706] font-bold block mb-2">
                    High-Converting Creative
                  </span>
                  <h3 className="text-lg font-bold text-[#100021] mb-2 group-hover:text-[#d97706] transition-colors">
                    UGC Video Creation
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Scroll-stopping direct-response UGC video ads with 3 hook variations per concept to defeat ad fatigue.
                  </p>
                </div>
                <span className="font-bold text-xs text-[#d97706] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore UGC Creation →
                </span>
              </a>

              {/* Social Media Marketing */}
              <a
                href="/#services"
                className="group p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80 hover:border-[#f5a623] hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#d97706] font-bold block mb-2">
                    Organic Trust
                  </span>
                  <h3 className="text-lg font-bold text-[#100021] mb-2 group-hover:text-[#d97706] transition-colors">
                    Social Media Marketing
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Organic social content, high-retention reels, and community engagement that turns paid visitors into lifetime loyal fans.
                  </p>
                </div>
                <span className="font-bold text-xs text-[#d97706] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Social Media →
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================
            FINAL CALL TO ACTION
            ========================================================= */}
        <section className="py-24 bg-[#0b081e] text-white relative overflow-hidden border-t border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Show us your ad account. We'll show you where the money is leaking.
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  A free, 100% confidential Meta ads audit delivered within 48 hours. Zero obligation, zero automated generic checklists, zero hard sales pitch.
                </p>
                <p className="font-mono text-xs sm:text-sm text-slate-400">
                  Direct Founder Contact: <span className="text-[#f5a623] font-semibold">+91 74394 69915</span> · Kolkata, India
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
                <a
                  href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20want%20to%20book%20my%20free%20Meta%20Ads%20Audit."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Book Free Meta Audit</span>
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base border border-white/20 transition-all duration-200"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 16. Global Footer */}
      <Footer />
    </div>
  );
};

// Internal small helper icon
function ArrowDownRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="7" y1="7" x2="17" y2="17"></line>
      <polyline points="17 7 17 17 7 17"></polyline>
    </svg>
  );
}

export default MetaAdsPage;
