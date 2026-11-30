import React, { useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import {
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  Layers,
  Sparkles,
  Target,
  BarChart3,
  Calendar,
  Globe2,
  Clock,
  Search,
  ShoppingCart,
  Eye,
  Zap,
  HelpCircle,
  Award,
  AlertTriangle
} from 'lucide-react';

export const GoogleAdsPage: React.FC = () => {
  // FAQ Accordion State (first open by default)
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  // Proof Cards Data (Real campaign metrics with optimized, unique copy)
  const proofCards = [
    {
      brand: 'Phoenix Mall of Asia · Retail Mega-Destination',
      clicks: '347K clicks',
      impressions: '35.1M impressions · ₹3.63 avg CPC',
      desc: 'Hyper-targeted local search, intent-driven brand defense, and footfall discovery campaigns driving mass foot-traffic.',
      img: '/images/exp/exp-google-phoenix.jpg'
    },
    {
      brand: 'CGH Earth · Heritage Luxury Hospitality',
      clicks: '163K clicks',
      impressions: '2.23M impressions · ₹27 avg CPC',
      desc: 'High-intent search campaigns capturing luxury travelers across domestic and international inbound travel markets.',
      img: '/images/showcase/google-campaign-1.png'
    },
    {
      brand: 'Soundfun US · Consumer Audio Tech',
      clicks: '377K clicks',
      impressions: '172 conversions on $16.7K · US Market',
      desc: 'Full-funnel Google Shopping and Performance Max build engineered for high-AOV product sales in competitive US search results.',
      img: '/images/showcase/google-campaign-2.png'
    }
  ];

  // Problems Section Data (Rewritten for fresh SEO value)
  const problems = [
    {
      title: 'Clicks Without Purchases',
      desc: 'Loose match types and unmonitored broad keywords silently drain your budget on casual window-shoppers who never convert.'
    },
    {
      title: 'Merchant Center Disapprovals',
      desc: 'GTIN errors, shipping mismatches, or sudden account suspensions lock your best-selling SKUs out of Google Shopping.'
    },
    {
      title: 'Performance Max Blind Spots',
      desc: 'Automated bidding scales spend into low-quality mobile app clicks and spam display networks instead of high-intent searchers.'
    },
    {
      title: 'Competitor Brand Piracy',
      desc: 'Aggressive competitors bid on your brand name, stealing high-intent buyers who were already searching directly for you.'
    },
    {
      title: 'Mismatched Analytics & GA4',
      desc: 'Discrepancies between Google Ads and Shopify reporting leave your marketing team guessing which campaign genuinely drives profit.'
    },
    {
      title: 'Unprepared for High-Volume Peaks',
      desc: 'Accounts enter festive periods (Diwali, Black Friday, EOFY) without proper budget pacing or smart bidding warm-up.'
    }
  ];

  // 30 Days Roadmap Data
  const roadmapSteps = [
    {
      week: 'Week 1',
      title: 'Deep Account & Feed Audit',
      desc: 'Comprehensive diagnostic of historical search queries, Merchant Center health, competitor bid density, and GA4 tracking setup.'
    },
    {
      week: 'Week 2',
      title: 'Infrastructure & Feed Remediation',
      desc: 'Resolving Merchant Center feed flags, installing enhanced conversion tracking, and restructuring ad groups by product gross margin.'
    },
    {
      week: 'Week 3',
      title: 'Campaign Relaunch & Daily Scrubbing',
      desc: 'Deploying high-intent Search and segmented Shopping asset groups with intensive daily negative keyword additions.'
    },
    {
      week: 'Week 4',
      title: 'Algorithmic Optimization & Scale',
      desc: 'Allocating ad spend dynamically toward top-converting product SKUs and keywords with proven customer acquisition cost (CAC).'
    }
  ];

  // Markets Data
  const markets = [
    {
      code: 'IN',
      country: 'India',
      points: [
        'Search & Smart Shopping for fashion, beauty, electronics, and home decor brands',
        'Tier-1 metro and regional language keyword segmentation',
        'Aggressive festive season (Diwali, Festive Days) bidding strategies'
      ]
    },
    {
      code: 'AU',
      country: 'Australia',
      points: [
        'Dedicated AUD product feeds with localized tax, shipping, and return policies',
        'Peak holiday planning for Click Frenzy, Black Friday, and Boxing Day sales',
        'High-margin keyword bidding to outperform local Australian competitors'
      ]
    },
    {
      code: 'NZ',
      country: 'New Zealand',
      points: [
        'Streamlined NZD campaigns optimized for efficient search volume and high basket size',
        'Brand defense and Shopping focus ensuring maximum ROI per dollar spent',
        'Frictionless multi-territory scale into Australia when store inventory is ready'
      ]
    }
  ];

  // FAQs
  const faqs = [
    {
      q: 'Should I prioritize Google Ads or Meta Ads for my ecommerce store?',
      a: 'Meta Ads excel at demand creation—introducing your brand to shoppers who didn’t know they needed your product. Google Ads excels at demand capture—capturing shoppers actively searching with buying intent right now. The fastest-growing D2C stores use both: Meta builds the audience awareness, and Google Shopping & Search converts that primed interest.'
    },
    {
      q: 'What is Performance Max (PMax) and when should it be activated?',
      a: 'Performance Max is Google’s automated multi-channel campaign type that displays across Search, Shopping, YouTube, Display, Discover, and Gmail. It delivers outstanding revenue when your product feed is clean and conversion data is rich. We only scale PMax after tightening feed attributes and segmenting assets to avoid wasted display spend.'
    },
    {
      q: 'How do you fix Google Merchant Center product suspensions and feed errors?',
      a: 'We directly audit and optimize product titles, descriptions, GTIN/MPN codes, product categorizations, and shipping policy integrations. Whether it is misrepresentation warnings or policy violations, we fix the root cause and handle communication with Google support.'
    },
    {
      q: 'Can you manage campaigns in Australia and New Zealand from India?',
      a: 'Yes. We run localized currency feeds in AUD and NZD with exact local time scheduling. Our leadership operates on Australian and New Zealand morning schedules, meaning you receive senior-level strategy without paying Sydney or Auckland agency overhead.'
    },
    {
      q: 'How quickly can we expect measurable results on Google Ads?',
      a: 'Branded and exact-match Search campaigns often capture profitable conversions within the first 7 to 10 days. Google Shopping and Performance Max machine-learning algorithms generally require 3 to 4 weeks of structured conversion data to reach peak efficiency and predictable ROAS.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-[#f5a623] selection:text-white">
      <Header />

      <main className="flex-grow">
        {/* =========================================================
            HERO SECTION WITH DYNAMIC ADS DASHBOARD BACKGROUND
            ========================================================= */}
        <section className="relative overflow-hidden bg-[#040915] text-white pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-white/10">
          {/* Full-Section Background Image Layer */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <img
              src="/images/google-ads-hero-bg.jpg"
              alt="Google Ads Digital Marketing Dashboard Background"
              className="w-full h-full object-cover object-center lg:object-[center_35%]"
            />
            {/* Dark luxury gradient overlays for crisp readability while showcasing the futuristic Ads holograms */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#040915]/95 via-[#040915]/85 to-[#040915]/55 lg:to-[#040915]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040915] via-transparent to-[#040915]/80" />
            <div className="absolute inset-0 bg-[#040915]/20" />
          </div>

          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-[#56AAEA]/15 to-[#FAB20A]/15 blur-3xl pointer-events-none z-[1]" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none z-[1]" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6">
              <a href="/" className="hover:text-[#f5a623] transition-colors">Home</a>
              <span>/</span>
              <a href="/#services" className="hover:text-[#f5a623] transition-colors">Services</a>
              <span>/</span>
              <span className="text-[#f5a623] font-bold">Google Ads</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Column: Copy */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wide backdrop-blur-md shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse"></span>
                  <span>GOOGLE ADS MANAGEMENT • REVENUE-DRIVEN PERFORMANCE</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
                  Google Ads Agency for Ecommerce That Want{' '}
                  <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                    Buyers
                  </span>
                  , Not Just Clicks
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal">
                  Go Ads Live is an elite Google Ads agency and PPC management agency. We engineer high-ROI Google Search ads, Google Shopping ads, Performance Max campaigns, and YouTube advertising with verified Google Ads conversion tracking. Scale cross-channel alongside our <a href="/services/meta-ads" className="text-amber-400 font-semibold hover:underline">Meta Ads agency</a> and conversion-focused <a href="/services/website-development" className="text-amber-400 font-semibold hover:underline">website development agency</a> services.
                </p>

                {/* Market Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-white border border-white/20 backdrop-blur-md">India</span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-white border border-white/20 backdrop-blur-md">Australia</span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-white border border-white/20 backdrop-blur-md">New Zealand</span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-md">Global Scaling</span>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <a
                    href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20want%20to%20scale%20my%20brand%20with%20Google%20Ads."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Book a Free Strategy Call</span>
                  </a>
                  <a
                    href="#proof"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/20 backdrop-blur-md transition-all duration-200"
                  >
                    <span>See Client Results</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Microproof */}
                <p className="text-xs sm:text-sm text-slate-300 pt-1">
                  Founder experience: <strong className="text-white font-bold">347K+ clicks</strong> and <strong className="text-white font-bold">35.1M+ impressions</strong> delivered for Phoenix Mall of Asia.
                </p>
              </div>

              {/* Right Column: Google Ads Multi-Format Architecture Visual */}
              <div className="lg:col-span-5 flex items-center justify-center relative">
                <div className="relative w-full max-w-lg flex items-center justify-center group">
                  {/* Ambient Glows */}
                  <div className="absolute w-80 h-80 bg-gradient-to-tr from-amber-500/25 via-[#f5a623]/20 to-blue-600/25 rounded-full blur-3xl pointer-events-none -top-8 -right-8 animate-pulse" />
                  <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none -bottom-8 -left-8" />

                  {/* Google Ads Ecosystem Illustration (Transparent PNG) with 3D Float Movement */}
                  <div className="relative z-10 w-full max-w-[420px] sm:max-w-[460px] animate-gads-illustration group-hover:scale-105 transition-all duration-500 cursor-pointer">
                    <img
                      src="/images/google-ads-hero-illustration-transparent.png"
                      alt="Google Ads Ecosystem: Search, Display, Video, Shopping, and Universal App Ads"
                      className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                    />
                  </div>

                  {/* Floating Micro Badge 1: Google Certified Partner */}
                  <div className="absolute -top-3 left-2 sm:-left-4 z-20 px-3.5 py-2 rounded-2xl bg-[#0a1224]/90 backdrop-blur-xl border border-white/15 shadow-xl flex items-center gap-2.5 animate-gads-badge1 hover:scale-105 transition-transform">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold text-amber-300">Google Ads Certified Partner</span>
                  </div>

                  {/* Floating Micro Badge 2: All Formats Managed */}
                  <div className="absolute -bottom-3 right-2 sm:-right-4 z-20 px-4 py-2.5 rounded-2xl bg-[#0a1224]/90 backdrop-blur-xl border border-amber-500/30 shadow-xl flex items-center gap-3 animate-gads-badge2 hover:scale-105 transition-transform">
                    <div className="text-right">
                      <div className="text-[11px] font-bold text-slate-300 uppercase tracking-tight">Full-Funnel Scaling</div>
                      <div className="text-sm font-black text-[#f5a623] leading-none">Search · Shopping · PMax</div>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#d97706] to-[#f5a623] flex items-center justify-center text-white shadow-md">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            STATS STRIP (Dark Band for Contrast & Authority)
            ========================================================= */}
        <section className="bg-[#0B081E] text-white py-12 lg:py-16 border-b border-purple-950/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              <div className="border-l-2 border-[#f5a623] pl-5 space-y-1">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">₹3Cr+</p>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Revenue Generated for Clients</p>
              </div>
              <div className="border-l-2 border-[#f5a623] pl-5 space-y-1">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">7,500+</p>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Orders from Scaled Ad Funnels</p>
              </div>
              <div className="border-l-2 border-[#f5a623] pl-5 space-y-1">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 tracking-tight">9.44x</p>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Peak Account ROAS at Scale</p>
              </div>
              <div className="border-l-2 border-[#f5a623] pl-5 space-y-1">
                <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">70+</p>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Ecommerce &amp; D2C Brands Served</p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FOUNDER'S EXPERIENCE / PROOF SHOWCASE
            ========================================================= */}
        <section id="proof" className="py-16 lg:py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20">
                Proven Track Record
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Google Ads Accounts Managed &amp; Scaled
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Through direct leadership and strategic partner accounts, our founder has managed multi-million impression campaigns across retail destinations, hospitality, and international ecommerce.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {proofCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden shadow-xl hover:border-amber-400/50 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-video w-full bg-slate-950 overflow-hidden border-b border-slate-700/80">
                    <img
                      src={card.img}
                      alt={card.brand}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md text-[11px] font-mono font-bold text-amber-300 border border-white/10">
                      Live Results
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                        {card.brand}
                      </p>
                      <h3 className="text-2xl font-black text-white">{card.clicks}</h3>
                      <p className="text-xs font-semibold text-emerald-400 mt-1">{card.impressions}</p>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-700/60 pt-3">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-xs text-slate-400 mt-8">
              *Verified campaign figures managed directly by our growth leadership. Partner confidentiality respected.
            </p>
          </div>
        </section>

        {/* =========================================================
            PAIN POINTS: SOUND FAMILIAR?
            ========================================================= */}
        <section className="py-16 lg:py-24 bg-white text-slate-800 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d97706] px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200">
                Challenges We Eliminate
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Google Ads Management Services That Eliminate Budget Waste
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Most ecommerce and lead generation brands struggle with Google advertising services not because search intent is lacking, but due to poorly structured Google Search ads, unsegmented Google Shopping ads, and unguided Performance Max campaigns.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {problems.map((p, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-amber-300 hover:shadow-md transition-all duration-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#d97706] font-bold">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            INCLUDED SERVICES: WHAT YOU GET
            ========================================================= */}
        <section className="py-16 lg:py-24 bg-slate-50 text-slate-800 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d97706] px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200">
                End-to-End Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Complete Google Ads Management for D2C Brands
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Every tier of your search and shopping ecosystem managed with precision to drive bottom-line margin.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {/* Featured Card (Spans 2 rows on large screens) */}
              <div className="lg:row-span-2 bg-[#0B081E] text-white rounded-3xl p-8 border border-purple-950/60 shadow-xl flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-amber-400 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
                    The Core Engine
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Search + Shopping + Performance Max Synergy
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    A three-tiered campaign structure engineered directly around your unit economics and inventory margins:
                  </p>
                  <ul className="space-y-3 text-sm text-slate-200 pt-2">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Brand Defense Search:</strong> Shield your high-intent traffic from competitor bidding at the lowest possible CPC.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Standard Shopping Segmentation:</strong> High, medium, and low priority bidding splits for your hero products.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Audited Performance Max:</strong> Strict negative lists and excluded brand traffic so PMax drives incremental new customers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Daily Search Term Scrubbing:</strong> Relentless negative keyword pruning every single week.</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-purple-900/40">
                  <a
                    href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20am%20interested%20in%20scaling%20my%20Google%20Ads."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300"
                  >
                    <span>Discuss Your Account Architecture</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Service Card 2: Merchant Center */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 font-bold">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Merchant Center &amp; Feed Optimization</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We rewrite product titles with high-search-volume keywords, optimize image tags, map custom labels by margin, and resolve GTIN errors.
                </p>
              </div>

              {/* Service Card 3: Conversion Tracking */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 font-bold">
                  <Target className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Enhanced Tracking &amp; GA4 Setup</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  First-party enhanced conversion setup and Shopify tracking alignment, eliminating data discrepancy between Shopify revenue and Google Ads.
                </p>
              </div>

              {/* Service Card 4: YouTube & Retargeting */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 font-bold">
                  <Eye className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">YouTube Ads &amp; Demand Gen</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Engaging video ad sequences and cross-network retargeting designed to re-engage site visitors who left without completing checkout.
                </p>
              </div>

              {/* Service Card 5: Weekly Reporting */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#d97706] font-bold">
                  <BarChart3 className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Transparent Weekly Reporting</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Clear, digestible weekly performance breakdowns showing actual ad spend, new customer acquisition cost (nCAC), blended ROAS, and upcoming tests.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            30-DAY ONBOARDING ROADMAP
            ========================================================= */}
        <section className="py-16 lg:py-24 bg-white text-slate-800 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d97706] px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200">
                Onboarding Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Your First 30 Days: How We Audit, Fix &amp; Scale
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                A structured 4-week framework designed to eliminate wasted ad spend fast before scaling your winning products.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {roadmapSteps.map((s, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4 hover:border-amber-400/80 transition-all duration-200"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-md bg-amber-100 text-amber-900 text-xs font-mono font-bold">
                      {s.week}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                  <div className="w-full h-1 bg-gradient-to-r from-amber-400 to-amber-200 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            REGIONAL MARKETS
            ========================================================= */}
        <section className="py-16 lg:py-24 bg-slate-50 text-slate-800 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d97706] px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200">
                Global Market Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Tailored Google Ads Campaigns for India, Australia &amp; New Zealand
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Every country has distinct search intent, purchasing behavior, and currency considerations. We tailor bidding strategies to each region.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {markets.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-md bg-[#0B081E] text-white font-mono text-xs font-bold">
                        {m.code}
                      </span>
                      <Globe2 className="w-5 h-5 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-black text-slate-900">{m.country}</h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                      {m.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-amber-50/80 border border-amber-200/90 text-center max-w-3xl mx-auto">
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900 font-bold">Real-time timezone synchronization:</strong> We operate seamlessly across Indian standard time and morning Australian/New Zealand business hours, providing responsive communication and senior execution without steep metropolitan agency fees.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            FOUNDER QUOTE CARD
            ========================================================= */}
        <section className="py-14 bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-[#100021] to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-center gap-8">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center font-black text-slate-950 text-2xl sm:text-3xl shrink-0 shadow-lg">
                PV
              </div>
              <div className="space-y-3 text-center sm:text-left">
                <blockquote className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed italic">
                  &ldquo;Every account under our watch is managed with direct founder scrutiny. No junior interns, no opaque black-box algorithms. If a campaign isn’t making money, we find and solve the root issue before it impacts your bottom line.&rdquo;
                </blockquote>
                <div className="pt-2">
                  <p className="font-extrabold text-white text-base">Priyanshu Vyas</p>
                  <p className="text-xs text-amber-300 font-mono">Founder &amp; Performance Marketing Lead · Go Ads Live</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FAQ ACCORDION
            ========================================================= */}
        <section className="py-16 lg:py-24 bg-slate-50 text-slate-800 border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d97706] px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200">
                Common Inquiries
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Google Ads Agency FAQs
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Transparent answers to common questions about budget requirements, channels, and management timelines.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-bold text-slate-900 text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-500 transition-transform duration-200 shrink-0 ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            CROSS SERVICES: WORKS WELL WITH
            ========================================================= */}
        <section className="py-16 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                Omnichannel Growth
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Pair Google Ads With These Core Services
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <a
                href="/services/meta-ads"
                className="group p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[11px] font-mono text-purple-600 uppercase font-bold tracking-wider">Demand Gen</span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mt-1">
                    Meta Ads Scaling
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    High-performing Facebook &amp; Instagram funnels that create massive customer demand.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#d97706] flex items-center gap-1 pt-2">
                  Explore Meta Ads <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href="/services"
                className="group p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[11px] font-mono text-amber-600 uppercase font-bold tracking-wider">Creatives</span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mt-1">
                    UGC Video Production
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    Authentic creator videos engineered with multi-hook variations to slash customer acquisition cost.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#d97706] flex items-center gap-1 pt-2">
                  Explore UGC Ads <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href="/services/website-development"
                className="group p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[11px] font-mono text-emerald-600 uppercase font-bold tracking-wider">Conversion</span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mt-1">
                    Website Development
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    Blazing-fast Shopify and custom ecommerce stores designed to maximize checkout conversion rate.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#d97706] flex items-center gap-1 pt-2">
                  Explore Development <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href="/services/seo-services"
                className="group p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[11px] font-mono text-blue-600 uppercase font-bold tracking-wider">Organic</span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mt-1">
                    SEO Services
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    Long-term organic authority and non-branded search dominance to lower blended acquisition costs.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#d97706] flex items-center gap-1 pt-2">
                  Explore SEO <ArrowRight className="w-3.5 h-3.5" />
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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
              Stop Wasting Budget on Unqualified Clicks
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
              Ready to Turn Your Google Ads Spend Into Predictable Profit?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Book a complimentary 1-on-1 Google Ads audit. We will dissect your search terms, product feeds, bidding parameters, and conversion tracking to pinpoint exactly where revenue is leaking.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20want%20to%20get%20a%20free%20Google%20Ads%20audit."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Chat on WhatsApp: +91 74394 69915</span>
              </a>
              <a
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base border border-white/20 transition-all duration-200"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-slate-400 pt-2 font-mono">
              contact@goadslive.com · +91 74394 69915 · Kolkata, West Bengal, India
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
