import React from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Users,
  Sparkles,
  Flame,
  Target,
  Zap,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';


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

export const AboutAgencySection: React.FC = () => {
  const corePillars = [
    {
      step: '01',
      title: 'High-Velocity Creative Engine',
      subtitle: 'Creative-First Scaling',
      description: 'Creative is your primary targeting lever. We script, produce, test, and iterate 20+ UGC video angles, problem-solution hooks, and dynamic carousels every month so your ad fatigue hits zero.',
      icon: Flame,
      benefits: ['Scripted by direct-response copywriters', 'Authentic creator network across India & overseas', 'Rapid 48-hour turnaround on winning hooks']
    },
    {
      step: '02',
      title: 'Algorithmic Full-Funnel Media Buying',
      subtitle: 'Meta Advantage+ & Google PMax',
      description: 'We feed Meta and Google machine learning pristine conversion data, scaling Advantage+ Shopping and Google Performance Max campaigns to drive customers with high lifetime value.',
      icon: Target,
      benefits: ['Advantage+ Shopping Campaigns (ASC)', 'Google Search & PMax feed mastery', 'Scientific budget scaling with zero ROAS drop-off']
    },
    {
      step: '03',
      title: 'High-Converting Digital Infrastructure',
      subtitle: 'Sub-2s Shopify & Web Speed',
      description: 'Great ads cannot rescue a slow, confusing store. Our full-stack web engineering team optimizes Core Web Vitals, builds custom frictionless landing pages, and removes friction at checkout.',
      icon: Zap,
      benefits: ['Sub-2 second mobile page speed guarantee', 'Streamlined one-click checkout flows', 'Custom conversion rate optimization (CRO)']
    },
    {
      step: '04',
      title: 'Server-Side Precision Data Tracking',
      subtitle: 'First-Party CAPI & GA4 Attribution',
      description: 'Say goodbye to iOS signal loss and browser ad-blocker blindness. We build dedicated server-side Conversions API (CAPI) and GA4 pipelines that deliver 95%+ event match quality.',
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

  return (
    <section id="agency-standards" className="relative">
      {/* =========================================================
          PART 1: THE FOUNDER MISSION (OLD AGENCY VS GO ADS LIVE)
          ========================================================= */}
      <div className="py-20 lg:py-24 bg-white text-slate-900 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                Founder-Led Accountability
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#110A2E] leading-tight">
                Built to Eliminate Agency Fluff &amp; Drive Predictable Profit
              </h2>

              <p className="text-base text-slate-600 leading-relaxed">
                Too many ecommerce founders burn marketing capital with agencies that care more about retainers than delivering profitable customer acquisition. We watched promising D2C products fail simply because their ad partners ran stagnant creative campaigns and blamed the product.
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                At Go Ads Live, we operate on a completely different premise: <strong>we act as your dedicated growth department</strong>. We unite direct-response copywriters, seasoned performance media buyers, high-converting UGC video creators, and Shopify web engineers under one synchronized engine.
              </p>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#0B081E] text-[#f5a623] flex items-center justify-center font-bold text-lg shadow-md">
                    ZA
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Zeeshan Aziz</h4>
                    <p className="text-xs text-slate-500">Founder &amp; Performance Marketing Director</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 italic pt-1 border-t border-slate-200/60">
                  &ldquo;I look after every single account personally. If your campaigns aren&rsquo;t making money, I want to know before you do. We treat client budgets like our own family capital.&rdquo;
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#d97706] hover:text-[#b45309] transition-colors"
                >
                  <span>Learn more about our agency mission and team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          PART 2: THE 4 PILLARS OF OUR GROWTH FLYWHEEL
          ========================================================= */}
      <div className="py-20 lg:py-24 bg-[#FAF9FF] text-slate-900 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-4">
            Comprehensive Growth System
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#110A2E] tracking-tight max-w-2xl mx-auto">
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
                  className="p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-amber-400 hover:shadow-xl transition-all duration-300 relative group flex flex-col justify-between"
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

                  <div className="pt-4 border-t border-slate-100 space-y-2">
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
      </div>

      {/* =========================================================
          PART 3: THE CODE OF ETHICS / NON-NEGOTIABLES
          ========================================================= */}
      <div className="py-20 lg:py-28 bg-gradient-to-br from-[#0F0B26] via-[#1A1244] to-[#0F0B26] text-white relative overflow-hidden">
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
      </div>
    </section>
  );
};
