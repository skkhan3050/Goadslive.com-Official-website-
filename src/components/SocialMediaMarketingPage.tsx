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
  ChevronDown,
  Layers,
  Sparkles,
  Target,
  Calendar,
  Globe2,
  Video,
  Share2,
  Users,
  Instagram,
  Heart,
  MessageSquare,
  Repeat,
  Check,
  Flame,
  Zap,
  BarChart3,
  Award,
  Clock,
  Sparkle,
  BadgeCheck,
  Quote
} from 'lucide-react';

export const SocialMediaMarketingPage: React.FC = () => {
  // FAQ Accordion State (first open by default)
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  // Problems Section Data (100% Unique, Fresh SEO Copy for Go Ads Live)
  const problems = [
    {
      num: '01',
      tag: 'Aimless Output',
      title: 'Posting Without Strategic Purpose',
      desc: 'Graphics and random photos uploaded sporadically whenever someone has time, lacking unified brand themes, conversion psychology, or clear commercial goals.',
      solution: 'Solved with our 30-Day Conversion Architecture'
    },
    {
      num: '02',
      tag: 'Algorithm Freeze',
      title: 'Stagnant Algorithmic Reach',
      desc: 'Reels and videos repeatedly capped under 400 views due to weak 3-second hook retention, lack of trending audio cues, and missing algorithmic categorization.',
      solution: 'Solved with High-Retention Video Hooks & Audio Sync'
    },
    {
      num: '03',
      tag: 'Feed Fatigue',
      title: 'The "Discount Catalog" Trap',
      desc: 'The profile feed reads like a boring price sheet with endless product mockups and sale codes, giving potential customers zero incentive to follow or engage.',
      solution: 'Solved with High-Value Storytelling & Carousels'
    },
    {
      num: '04',
      tag: 'Resource Drain',
      title: 'Midnight Founder Burnout',
      desc: 'E-commerce founders end up writing captions and scouring hashtags late at night instead of focusing on supply chain, product innovation, and business growth.',
      solution: 'Solved with 100% Done-for-You Content Execution'
    },
    {
      num: '05',
      tag: 'Leaking Funnel',
      title: 'Lost Revenue in Ignored DMs',
      desc: 'Buying inquiries, sizing questions, and checkout objections sit unanswered in comments and message inboxes for days, directly leaking high-intent revenue.',
      solution: 'Solved with 7-Day Active Comment & DM Triage'
    },
    {
      num: '06',
      tag: 'Vanity Trap',
      title: 'Zero Correlation to Actual Sales',
      desc: 'Vanity likes and superficial comments that fail to register in Shopify checkouts or reduce blended customer acquisition costs across paid advertising campaigns.',
      solution: 'Solved with Commerce-Linked Social Funnels'
    }
  ];

  // 4-Step Methodology
  const steps = [
    {
      num: '01',
      phase: 'Phase 1 · Week 1',
      title: 'Architect & Plan',
      desc: 'We conduct a deep competitive category audit, establish your visual brand guidelines, map core customer personas, and deliver a comprehensive 30-day calendar for your review.',
      tag: 'Strategic Blueprint',
      icon: Target
    },
    {
      num: '02',
      phase: 'Phase 2 · Week 2',
      title: 'Design & Produce',
      desc: 'Our in-house creatives script high-retention reels, design swipe-worthy carousels, write direct-response captions in your native brand voice, and curate contextual hashtag clusters.',
      tag: 'Creative Sprint',
      icon: Sparkles
    },
    {
      num: '03',
      phase: 'Phase 3 · Ongoing',
      title: 'Publish & Time',
      desc: 'Content is scheduled and distributed at algorithmically optimized peak engagement windows across your target markets (India, Australia, New Zealand, and North America).',
      tag: 'Algorithmic Distribution',
      icon: Clock
    },
    {
      num: '04',
      phase: 'Phase 4 · Weekly',
      title: 'Engage & Optimize',
      desc: 'We handle ongoing comment replies, guide DM inquiries toward checkout links, monitor audience sentiment, and refine top-performing content angles in weekly sprints.',
      tag: 'Revenue Conversion',
      icon: TrendingUp
    }
  ];

  // Market Specs
  const markets = [
    {
      flag: '🇮🇳',
      region: 'India D2C Ecosystem',
      currency: 'INR / ₹',
      tag: 'Fastest-Growing Market',
      bullets: [
        'Festival and cultural campaign synchronization (Diwali, Holi, Wedding season)',
        'WhatsApp commerce and direct checkout DM routing workflows',
        'High-velocity reels production optimized for mass youth and millennial engagement',
        'Hinglish / local vernacular nuance matching authentic customer expectations'
      ]
    },
    {
      flag: '🇦🇺 🇳🇿',
      region: 'Australia & New Zealand',
      currency: 'AUD / NZD ($)',
      tag: 'High-AOV Markets',
      bullets: [
        'Aesthetic, lifestyle-centric visual standards and minimalist editorial curation',
        'Sustainability, ingredient purity, and ethical transparency messaging',
        'Seasonal alignment with Southern Hemisphere calendar (Summer peaks in Dec–Feb)',
        'Synchronized posting times aligned to AEST, ACST, and NZST peak hours'
      ]
    },
    {
      flag: '🌐',
      region: 'Global Cross-Border D2C',
      currency: 'USD / Multi-Currency',
      tag: 'International Reach',
      bullets: [
        'Clear international shipping FAQs and currency clarity in bio and highlights',
        'Global social proof, user unboxings, and worldwide customer testimonials',
        'Round-the-clock comment monitoring across divergent global time zones',
        'Direct synergy with international Meta and Google Performance Max campaigns'
      ]
    }
  ];

  // FAQ List
  const faqs = [
    {
      q: 'Which social media platforms do you manage for brands?',
      a: 'We specialize in Instagram, Facebook, and YouTube Shorts for all our D2C e-commerce partners. For brands operating in Australia, New Zealand, and North America, we also manage TikTok and Pinterest where visual discovery strongly influences buying decisions.'
    },
    {
      q: 'Do you create the video content and reels from scratch?',
      a: 'Yes! We handle the entire creative pipeline — from direct-response scripting and hook ideation to editing raw product footage, animating motion graphics, styling kinetic captions, and pairing trending commercial audio. If you have an internal team or shoot assets, we supply storyboard briefs; otherwise, we can utilize your product library and high-resolution creative assets.'
    },
    {
      q: 'How does active organic social media lower my paid advertising CAC?',
      a: 'When prospective buyers see your Meta or Google ads, over 70% visit your social profile before buying. An active, vibrant feed with recent reviews, genuine user comments, and polished product reels validates your legitimacy, instantly removing purchase friction and lifting blended ROAS across all paid channels.'
    },
    {
      q: 'Do I get to review and approve posts before they go live?',
      a: 'Absolutely. We deliver a complete 30-day content calendar at least 5–7 days before the start of each month. You have complete visibility and sign-off authority on every visual asset, copy caption, date, and promotional theme before anything is published.'
    },
    {
      q: 'How do you handle comments and customer inquiries in DMs?',
      a: 'We establish an approved FAQ protocol and brand knowledge base with your team. Our community managers handle customer questions, sizing doubts, shipping inquiries, and feedback within minutes, sharing direct checkout links so high-intent interest translates into completed orders.'
    },
    {
      q: 'What metrics do you report on each month?',
      a: 'We focus on commercial metrics rather than just vanity figures: net follower growth velocity, total non-follower reach, content saves and shares, story completion rates, click-throughs to website, and assisted conversions verified through Google Analytics 4 and Shopify referrals.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-[#f5a623] selection:text-white">
      {/* 1. Header */}
      <Header />

      <main className="flex-grow">
        
        {/* =========================================================
            HERO SECTION WITH DYNAMIC GLOBAL SOCIAL ECOSYSTEM BACKGROUND
            ========================================================= */}
        <section className="relative overflow-hidden pt-12 sm:pt-14 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10 bg-[#07214e] text-white">
          {/* Full-Section Background Image Layer */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <img
              src="/images/smm-hero-bg.jpg"
              alt="Global Social Media Marketing & Network Ecosystem Background"
              className="w-full h-full object-cover object-center lg:object-[center_35%]"
            />
            {/* Gradient overlays for crisp readability while showcasing the global social network & icons */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#07214e]/95 via-[#07214e]/85 to-[#07214e]/50 lg:to-[#07214e]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07214e] via-transparent to-[#07214e]/80" />
            <div className="absolute inset-0 bg-[#07214e]/20" />
          </div>

          {/* Subtle Ambient Brand Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-[#56AAEA]/20 via-blue-500/10 to-[#FAB20A]/15 blur-3xl pointer-events-none z-[1]" />
          <div className="absolute top-10 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none z-[1]" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-6" aria-label="Breadcrumb">
              <a href="/" className="hover:text-[#f5a623] transition-colors">Home</a>
              <span>/</span>
              <a href="/#services" className="hover:text-[#f5a623] transition-colors">Services</a>
              <span>/</span>
              <span className="text-[#f5a623] font-bold" aria-current="page">Social Media Marketing</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Copy */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Pill Tag */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wide backdrop-blur-md shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse"></span>
                  <span>ORGANIC SOCIAL ENGINE • COMMERCE-DRIVEN ENGAGEMENT</span>
                </div>

                {/* Primary Headline */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.12]">
                  Social Media Marketing Agency for D2C Brands That Want{' '}
                  <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                    Followers Who Buy
                  </span>
                </h1>

                {/* Subtitle / Lede */}
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal">
                  Go Ads Live is a premier social media marketing agency providing complete social media management services, Instagram marketing agency strategies, and social media advertising. We deliver high-impact social media content creation, brand storytelling, and viral reels designed to amplify our <a href="/services/meta-ads" className="text-amber-400 font-semibold hover:underline">Meta Ads agency</a> funnels and direct-response <a href="/services" className="text-amber-400 font-semibold hover:underline">UGC video production</a>.
                </p>

                {/* Target Markets */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="px-3.5 py-1 rounded-full bg-white/10 text-white border border-white/20 text-xs font-bold backdrop-blur-md hover:bg-white/15 transition-colors">🇮🇳 India (D2C)</span>
                  <span className="px-3.5 py-1 rounded-full bg-white/10 text-white border border-white/20 text-xs font-bold backdrop-blur-md hover:bg-white/15 transition-colors">🇦🇺 Australia</span>
                  <span className="px-3.5 py-1 rounded-full bg-white/10 text-white border border-white/20 text-xs font-bold backdrop-blur-md hover:bg-white/15 transition-colors">🇳🇿 New Zealand</span>
                  <span className="px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold backdrop-blur-md flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                    <span>Global Scaling</span>
                  </span>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <a
                    href="https://calendly.com/contact-thebrandhawk/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Book a Free Strategy Call</span>
                  </a>

                  <a
                    href="/services/meta-ads"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/20 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Explore Meta Ads</span>
                    <ArrowUpRight className="w-4 h-4 text-amber-300" />
                  </a>
                </div>

                {/* Micro Guarantee */}
                <div className="pt-1 flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Pre-Approved Calendars · Founder-Led Strategic Direction · No Junior Delegation</span>
                </div>
              </div>

              {/* Right Column: Global Social Media Network Ecosystem Visual */}
              <div className="lg:col-span-5 flex items-center justify-center relative">
                <div className="relative w-full max-w-lg flex items-center justify-center group">
                  {/* Ambient Glows */}
                  <div className="absolute w-80 h-80 bg-gradient-to-tr from-cyan-500/25 via-[#f5a623]/20 to-blue-600/30 rounded-full blur-3xl pointer-events-none -top-8 -right-8 animate-pulse" />
                  <div className="absolute w-72 h-72 bg-blue-500/25 rounded-full blur-3xl pointer-events-none -bottom-8 -left-8" />

                  {/* SMM Social Network Sphere Visual Container with 3D Float Animation */}
                  <div className="relative z-10 w-full max-w-[440px] sm:max-w-[490px] animate-smm-globe group-hover:scale-105 transition-all duration-500 cursor-pointer">
                    {/* Base Layer: Globe and Social Icons (with dimmed lines) */}
                    <img
                      src="/images/smm-globe-base-dimmed.png"
                      alt="Organic Social Media Marketing Global Network: Facebook, Instagram, YouTube, Twitter, LinkedIn"
                      className="w-full h-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.7)]"
                    />

                    {/* Animated Layer 1: Electric Blue Connecting Lines Pulse (Aayega Jaayega Effect) */}
                    <img
                      src="/images/smm-globe-lines-glow.png"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none animate-smm-lines-pulse"
                    />

                    {/* Animated Layer 2: Traveling Energy Wave Sweep through Blue Lines */}
                    <img
                      src="/images/smm-globe-lines-glow.png"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none animate-smm-lines-sweep"
                    />
                  </div>

                  {/* Floating Micro Badge 1: Omnichannel Brand Scaling */}
                  <div className="absolute -top-3 left-2 sm:-left-4 z-20 px-3.5 py-2 rounded-2xl bg-[#071739]/90 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2.5 animate-smm-badge1 hover:scale-105 transition-transform">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold text-amber-300">Omnichannel Brand Scaling</span>
                  </div>

                  {/* Floating Micro Badge 2: Organic Reach Velocity */}
                  <div className="absolute -bottom-3 right-2 sm:-right-4 z-20 px-4 py-2.5 rounded-2xl bg-[#071739]/90 backdrop-blur-xl border border-amber-500/30 shadow-xl flex items-center gap-3 animate-smm-badge2 hover:scale-105 transition-transform">
                    <div className="text-right">
                      <div className="text-[11px] font-bold text-slate-300 uppercase tracking-tight">Organic Reach</div>
                      <div className="text-sm font-black text-[#f5a623] leading-none">+340% Growth</div>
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
            KEY METRICS HIGHLIGHT BAR (LUXURY DARK GLASS STRIP)
            ========================================================= */}
        <section className="bg-[#0b081e] text-white py-14 border-b border-slate-800 relative overflow-hidden">
          {/* Ambient decorative backlights */}
          <div className="absolute top-0 left-1/4 w-96 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Metric Card 1 */}
              <div className="group relative rounded-2xl p-6 bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 hover:bg-white/[0.08] hover:-translate-y-1.5 transition-all duration-300 shadow-lg overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-28 h-28 bg-amber-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-[#f5a623] group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    High Intent
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-white via-amber-100 to-[#f5a623] bg-clip-text text-transparent tracking-tight">
                  4.6X
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-2 font-medium leading-snug">
                  Higher Organic Engagement vs. Industry Average
                </div>
              </div>

              {/* Metric Card 2 */}
              <div className="group relative rounded-2xl p-6 bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 hover:bg-white/[0.08] hover:-translate-y-1.5 transition-all duration-300 shadow-lg overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-28 h-28 bg-blue-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <Video className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30">
                    Done-for-You
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-white via-amber-100 to-[#f5a623] bg-clip-text text-transparent tracking-tight">
                  16–24
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-2 font-medium leading-snug">
                  Bespoke Reels &amp; Carousel Creatives Produced / Month
                </div>
              </div>

              {/* Metric Card 3 */}
              <div className="group relative rounded-2xl p-6 bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 hover:bg-white/[0.08] hover:-translate-y-1.5 transition-all duration-300 shadow-lg overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Flame className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    Explosive
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-white via-amber-100 to-[#f5a623] bg-clip-text text-transparent tracking-tight">
                  +340%
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-2 font-medium leading-snug">
                  Average Organic Non-Follower Reach Growth
                </div>
              </div>

              {/* Metric Card 4 */}
              <div className="group relative rounded-2xl p-6 bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 hover:bg-white/[0.08] hover:-translate-y-1.5 transition-all duration-300 shadow-lg overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-28 h-28 bg-purple-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    100% Senior
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-white via-amber-100 to-[#f5a623] bg-clip-text text-transparent tracking-tight">
                  100%
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-2 font-medium leading-snug">
                  Founder Strategic Oversight · Zero Junior Delegation
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            PROBLEM STATEMENT SECTION (GLOSSY 3D GLASSMORPHIC CARDS)
            ========================================================= */}
        <section className="py-24 bg-gradient-to-b from-white via-amber-50/20 to-white border-b border-slate-100 relative overflow-hidden">
          {/* Subtle Ambient Background Orbs */}
          <div className="absolute top-1/3 left-10 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-left max-w-3xl mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#d97706] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <Sparkle className="w-3.5 h-3.5 fill-current" />
                <span>Sound Familiar?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Posting Every Single Day, Yet Organic Sales{' '}
                <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                  Refuse to Move?
                </span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed font-normal">
                Most e-commerce founders and brand teams pour countless hours into social media, but make the mistake of prioritizing vanity metrics instead of direct customer conversion psychology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {problems.map((p, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-3xl p-7 sm:p-8 bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06),0_0_0_1px_rgba(226,232,240,0.7)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.18),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white transition-all duration-300 text-left flex flex-col justify-between overflow-hidden"
                >
                  {/* Glowing Ambient Corner Flare */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-amber-400/20 via-orange-400/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-white border border-amber-500/25 text-[#d97706] font-mono font-black text-sm flex items-center justify-center shadow-xs group-hover:bg-gradient-to-tr group-hover:from-[#d97706] group-hover:to-[#f5a623] group-hover:text-white group-hover:shadow-md group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                        {p.num}
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-rose-50/90 text-rose-700 border border-rose-200/80 backdrop-blur-sm group-hover:bg-amber-50 group-hover:text-[#d97706] group-hover:border-amber-200 transition-colors">
                        {p.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#d97706] transition-colors duration-200 mb-3 tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors">
                      {p.desc}
                    </p>
                  </div>

                  <div className="relative z-10 pt-5 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-[#d97706] transition-colors font-medium">
                    <span className="font-semibold">{p.solution}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            DELIVERABLES SECTION ("WHAT YOU GET" - FULL SUITE)
            ========================================================= */}
        <section className="py-24 bg-[#FAF9FF] border-b border-slate-200/80 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-left max-w-3xl mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#d97706] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <Award className="w-3.5 h-3.5 fill-current" />
                <span>What You Get</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Fully Done-for-You Social Media Management{' '}
                <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                  Built for E-Commerce
                </span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed font-normal">
                We handle the creative strategy, visual design, video editing, direct-response copywriting, and community management from start to finish.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Featured Anchor Card: 30-Day Content Plan (Brand Dark Background) */}
              <div className="lg:col-span-5 rounded-3xl bg-[#0b081e] text-white p-8 sm:p-10 flex flex-col justify-between shadow-2xl text-left border border-amber-500/30 relative overflow-hidden group hover:border-amber-400/60 transition-all duration-300">
                {/* Glow lights */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-[#f5a623] text-xs font-mono font-bold uppercase tracking-wider">
                      <Calendar className="w-3.5 h-3.5 text-[#f5a623]" />
                      <span>The Foundation</span>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                      Pre-Approved Calendar
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight leading-snug">
                    A 30-Day Conversion Content Plan
                  </h3>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-5 font-normal">
                    Targeted content pillars, dynamic publishing schedules, and category-focused angles built directly around your hero SKUs, customer objections, and viral niche trends.
                  </p>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    Every graphic, video reel, and caption is delivered for your review and approval well before the month starts — nothing goes live without your green light.
                  </p>
                </div>

                <div className="relative z-10 border-t border-slate-800/80 pt-6 mt-4">
                  <div className="text-xs font-mono text-[#f5a623] mb-3 uppercase tracking-wider font-bold flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Included in Every Plan:</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    <li className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-[#f5a623] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>Competitor creative teardown &amp; trend scouting</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-[#f5a623] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>Seasonal promotions &amp; launch event integrations</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-[#f5a623] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>100% pre-scheduled calendar with zero guesswork</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 4 Supporting Feature Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* 1. Reels & Shorts */}
                <div className="group relative rounded-3xl p-7 bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_10px_30px_-8px_rgba(15,11,38,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(217,119,6,0.18),0_0_0_1px_rgba(245,166,35,0.4)] hover:-translate-y-2 hover:bg-white transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-amber-400/20 to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-300 pointer-events-none" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#d97706] to-[#f5a623] text-white flex items-center justify-center shadow-md shadow-amber-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <Video className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-50 text-[#d97706] border border-amber-200">
                        9:16 Vertical
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mb-2">
                      High-Retention Reels
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      Scroll-stopping vertical video creatives engineered with direct-response hooks, fast-paced cuts, sound-sync edits, and kinetic subtitles.
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold text-[#d97706]">
                    <span>Instagram &amp; YouTube Shorts</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* 2. Educational Carousels */}
                <div className="group relative rounded-3xl p-7 bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_10px_30px_-8px_rgba(15,11,38,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(217,119,6,0.18),0_0_0_1px_rgba(245,166,35,0.4)] hover:-translate-y-2 hover:bg-white transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-amber-400/20 to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-300 pointer-events-none" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#d97706] to-[#f5a623] text-white flex items-center justify-center shadow-md shadow-amber-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <Layers className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-50 text-[#d97706] border border-amber-200">
                        Multi-Slide
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mb-2">
                      Swipe-Worthy Carousels
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      Multi-slide infographics, product routine guides, and customer transformation galleries designed to maximize bookmarking, saves, and shares.
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold text-[#d97706]">
                    <span>Built for Algorithmic Saves</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* 3. Captions & Hashtags */}
                <div className="group relative rounded-3xl p-7 bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_10px_30px_-8px_rgba(15,11,38,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(16,185,129,0.18),0_0_0_1px_rgba(16,185,129,0.4)] hover:-translate-y-2 hover:bg-white transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-emerald-400/20 to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-300 pointer-events-none" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <Target className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        SEO Search
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2">
                      Conversion Copy &amp; SEO
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      Compelling copy tailored precisely to your brand’s tone, paired with research-backed keyword clusters for native Instagram search indexing.
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold text-emerald-700">
                    <span>Native Brand Voice</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* 4. Community Management */}
                <div className="group relative rounded-3xl p-7 bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_10px_30px_-8px_rgba(15,11,38,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(59,130,246,0.18),0_0_0_1px_rgba(59,130,246,0.4)] hover:-translate-y-2 hover:bg-white transition-all duration-300 text-left flex flex-col justify-between overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-300 pointer-events-none" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center shadow-md shadow-blue-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <MessageCircle className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        DM Routing
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-2">
                      Active Community Care
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      Rapid responses to customer comments, questions, and message inquiries to ensure zero high-intent sales slip through the cracks.
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold text-blue-700">
                    <span>7-Day Comment &amp; DM Triage</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            HOW IT WORKS (4-STEP CONNECTED TIMELINE PIPELINE)
            ========================================================= */}
        <section className="py-24 bg-white border-b border-slate-100 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-left max-w-3xl mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#d97706] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <Target className="w-3.5 h-3.5 fill-current" />
                <span>Execution Roadmap</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                How Our Social Media Management{' '}
                <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                  Process Works
                </span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed font-normal">
                A seamless, predictable workflow designed to save you 20+ hours a week while accelerating organic brand authority and lowering your blended CAC.
              </p>
            </div>

            <div className="relative">
              {/* Connecting Line across Steps (Desktop Only) */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-[#f5a623] to-amber-300 -translate-y-12 z-0 opacity-20" />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                {steps.map((st, i) => {
                  const StepIcon = st.icon;
                  return (
                    <div
                      key={i}
                      className="group relative rounded-3xl p-7 bg-[#FAF9FF] border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-amber-400/60 hover:-translate-y-2 hover:bg-white transition-all duration-300 text-left flex flex-col justify-between overflow-hidden"
                    >
                      <div className="absolute -top-16 -right-16 w-32 h-32 bg-amber-400/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-300 pointer-events-none" />

                      <div>
                        {/* Step Header with Node */}
                        <div className="flex items-center justify-between mb-5">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#07214e] to-[#12397d] border border-amber-400/40 text-amber-300 font-mono font-black text-base flex items-center justify-center shadow-md group-hover:scale-110 group-hover:border-amber-400 group-hover:shadow-amber-500/25 transition-all duration-300">
                            {st.num}
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-tight bg-white text-slate-600 border border-slate-200 group-hover:border-amber-300 group-hover:text-[#d97706] transition-colors">
                            {st.phase}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#d97706] mb-1 uppercase tracking-wider">
                          <StepIcon className="w-3.5 h-3.5" />
                          <span>{st.tag}</span>
                        </div>

                        <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#d97706] transition-colors mb-3">
                          {st.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {st.desc}
                        </p>
                      </div>

                      <div className="pt-4 mt-6 border-t border-slate-200/70 flex items-center justify-between text-xs font-medium text-slate-400 group-hover:text-[#d97706] transition-colors">
                        <span>Milestone verified</span>
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            REGIONAL D2C EXPERTISE (INDIA, AUSTRALIA, NEW ZEALAND)
            ========================================================= */}
        <section className="py-24 bg-[#FAF9FF] border-b border-slate-200/80 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-left max-w-3xl mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#d97706] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <Globe2 className="w-3.5 h-3.5 fill-current" />
                <span>Regional Nuance</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Tailored for E-Commerce in{' '}
                <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                  India, Australia &amp; New Zealand
                </span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed font-normal">
                Every market operates with distinct cultural triggers, aesthetic standards, and purchasing habits. We adapt our organic voice and calendar accordingly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {markets.map((m, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/90 p-8 text-left flex flex-col justify-between shadow-[0_12px_35px_-8px_rgba(15,11,38,0.06)] hover:shadow-[0_25px_50px_-12px_rgba(217,119,6,0.18),0_0_0_1px_rgba(245,166,35,0.45)] hover:-translate-y-2 hover:bg-white transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-400/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl sm:text-3xl">{m.flag}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-amber-50 text-[#d97706] border border-amber-200">
                          {m.currency}
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#d97706] mb-1">
                      {m.tag}
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-[#d97706] transition-colors mb-5">
                      {m.region}
                    </h3>

                    <ul className="space-y-3.5">
                      {m.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="text-xs sm:text-sm text-slate-600 flex items-start gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-[#f5a623] mt-1.5 shrink-0 group-hover:scale-125 transition-transform" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-5 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#d97706]">
                    <span>Localized Creative Calendar</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            FOUNDER STATEMENT SECTION (LUXURY EXECUTIVE GOLD ACCENT)
            ========================================================= */}
        <section className="py-20 bg-white border-b border-slate-200/80 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0b081e] via-[#120a2e] to-[#0b081e] text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl text-left border border-amber-500/30 relative overflow-hidden group hover:border-amber-400/60 transition-all duration-300">
              {/* Subtle Quote Watermark in Background */}
              <Quote className="absolute -bottom-6 -right-6 w-44 h-44 text-amber-500/10 pointer-events-none group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-0 right-1/3 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Founder Monogram Avatar */}
              <div className="relative shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-[#d97706] to-[#f5a623] flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-amber-500/30 group-hover:scale-105 transition-transform">
                  PV
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 border-2 border-[#0b081e] flex items-center justify-center text-white shadow-md">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                <blockquote className="text-lg sm:text-xl font-medium text-slate-100 leading-relaxed italic">
                  "We don't post just to fill an empty feed. Every reel, carousel, and story we produce is engineered to earn real customer trust, boost brand recall, and make your paid ads convert at a significantly lower CAC."
                </blockquote>
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-white/10">
                  <div>
                    <div className="font-bold text-white text-base sm:text-lg flex items-center gap-2">
                      <span>Priyanshu Vyas</span>
                      <BadgeCheck className="w-4 h-4 text-[#f5a623]" />
                    </div>
                    <div className="text-xs text-[#f5a623] font-mono">Founder, Go Ads Live · Hands-On Strategic Direction</div>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    Direct Founder Review Guarantee
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FAQ SECTION (INTERACTIVE ACCORDION WITH AMBER HIGHLIGHT)
            ========================================================= */}
        <section className="py-24 bg-[#FAF9FF] border-b border-slate-200/80 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Heading */}
              <div className="lg:col-span-5 text-left space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#d97706] text-xs font-mono font-bold uppercase tracking-widest">
                  <Sparkle className="w-3.5 h-3.5 fill-current" />
                  <span>Got Questions?</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  Frequently Asked{' '}
                  <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  Everything you need to know about our social media management methodology, content creation workflow, and commercial impact.
                </p>
                <div className="pt-4">
                  <a
                    href="https://api.whatsapp.com/send/?phone=919893697059&text=Hi%20Go%20Ads%20Live,%20I'd%20like%20to%20discuss%20social%20media%20management%20for%20my%20brand"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-amber-300 text-sm font-bold text-[#d97706] hover:text-[#b45309] hover:shadow-md transition-all group"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                    <span>Have a quick question? Chat on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Right Column: Accordion */}
              <div className="lg:col-span-7 space-y-4">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={index}
                      className={`border rounded-2xl bg-white overflow-hidden transition-all duration-200 shadow-sm ${
                        isOpen
                          ? 'border-amber-400/70 shadow-md ring-1 ring-amber-400/20'
                          : 'border-slate-200/90 hover:border-slate-300'
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-base sm:text-lg focus:outline-none hover:text-[#d97706] transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span className={isOpen ? 'text-[#d97706]' : 'text-slate-900'}>{faq.q}</span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isOpen ? 'bg-amber-100 text-[#d97706] rotate-180' : 'bg-slate-100 text-slate-500'
                        }`}>
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-amber-100 pt-4 text-left font-normal animate-fadeIn">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            CROSS-SELL: PAIR WITH OTHER SERVICES
            ========================================================= */}
        <section className="py-24 bg-white border-b border-slate-100 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-left max-w-3xl mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#d97706] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                <span>Growth Multipliers</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Pair Social Media with{' '}
                <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                  Performance Channels
                </span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-4 font-normal">
                Organic authority works best when integrated seamlessly into your full growth funnel.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <a
                href="/services/meta-ads"
                className="group p-7 rounded-3xl bg-[#FAF9FF] border border-slate-200/90 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#d97706] font-bold block mb-2">Our Core Engine</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#d97706] transition-colors">Meta Ads</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    Facebook &amp; Instagram direct-response ad scaling that turns cold impressions into high-ticket e-commerce purchases.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/60 font-bold text-xs text-[#d97706] flex items-center justify-between">
                  <span>Explore Meta Ads</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </a>

              <a
                href="/services/google-ads"
                className="group p-7 rounded-3xl bg-[#FAF9FF] border border-slate-200/90 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#d97706] font-bold block mb-2">High Intent</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#d97706] transition-colors">Google Ads</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    Search, Shopping &amp; Performance Max campaigns capturing ready-to-buy customers at the peak moment of purchase intent.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/60 font-bold text-xs text-[#d97706] flex items-center justify-between">
                  <span>Explore Google Ads</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </a>

              <a
                href="/services/website-development"
                className="group p-7 rounded-3xl bg-[#FAF9FF] border border-slate-200/90 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#d97706] font-bold block mb-2">Store Architecture</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#d97706] transition-colors">Web Development</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    Lightning-fast Shopify and headless storefronts engineered for friction-free mobile checkout and maximum AOV.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/60 font-bold text-xs text-[#d97706] flex items-center justify-between">
                  <span>Explore Web Dev</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </a>

              <a
                href="/services/seo-services"
                className="group p-7 rounded-3xl bg-[#FAF9FF] border border-slate-200/90 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#d97706] font-bold block mb-2">Organic Authority</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#d97706] transition-colors">SEO Services</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    Technical SEO, intent-driven keyword rankings, and Answer Engine Optimization (AEO) driving sustainable compounding traffic.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/60 font-bold text-xs text-[#d97706] flex items-center justify-between">
                  <span>Explore SEO</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================
            FINAL CALL TO ACTION BANNER (SIGNATURE DARK NAVY + GOLD)
            ========================================================= */}
        <section className="py-24 bg-[#0b081e] text-white relative overflow-hidden border-t border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 text-left space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-[#f5a623] text-xs font-mono font-bold uppercase tracking-widest border border-amber-500/30">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>Ready to Turn Social Media into Real Revenue?</span>
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                  Stop Wasting Hours on Vanity Likes.{' '}
                  <span className="bg-gradient-to-r from-[#d97706] to-[#f5a623] bg-clip-text text-transparent">
                    Start Building Buyers.
                  </span>
                </h2>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-normal">
                  Book a free 30-minute growth consultation. We’ll analyze your existing social presence, identify your biggest retention leaks, and give you 3 bespoke content angles tailored for immediate traction on the call.
                </p>
                <div className="pt-2 font-mono text-xs text-slate-400 flex flex-wrap items-center gap-4">
                  <span>Direct Contact: founder@goadslive.com</span>
                  <span>•</span>
                  <span>+91 98936 97059</span>
                  <span>•</span>
                  <span className="text-emerald-400 font-bold">100% Free Strategy Session</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
                <a
                  href="https://calendly.com/contact-thebrandhawk/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-extrabold text-sm sm:text-base transition-all shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-[1.02] duration-200"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Book Free Strategy Call</span>
                </a>

                <a
                  href="https://api.whatsapp.com/send/?phone=919893697059&text=Hi%20Go%20Ads%20Live,%20I'd%20like%20to%20discuss%20social%20media%20management%20for%20my%20brand"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all hover:scale-[1.01]"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SocialMediaMarketingPage;
