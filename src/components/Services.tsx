import React from 'react';
import { ArrowUpRight } from 'lucide-react';

// Founder Shield
const IconFounder: React.FC = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L3 6v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V6l-9-4z" fill="url(#founderShieldGrad)" />
    <path d="M10 15.5l-3.5-3.5 1.4-1.4 2.1 2.1 5.6-5.6 1.4 1.4L10 15.5z" fill="#FFFFFF" />
    <defs>
      <linearGradient id="founderShieldGrad" x1="3" y1="2" x2="21" y2="20">
        <stop offset="0%" stopColor="#C084FC" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
  </svg>
);

// Google Ads Official Multi-Color Logo
const IconGoogle: React.FC = () => (
  <svg className="w-6 h-6" viewBox="0 0 48 48" fill="none">
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.55 10.79l7.98-6.2z" />
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.55 13.21l7.98 6.19C12.43 13.71 17.74 9.5 24 9.5z" />
  </svg>
);

// User-Provided Logos
const IconMeta: React.FC = () => (
  <img src="/images/services/meta-ads.png" alt="Meta Ads" className="w-full h-full object-contain" />
);

const IconCreative: React.FC = () => (
  <img src="/images/services/reels-creative.png" alt="UGC Video Creation" className="w-full h-full object-contain" />
);

const IconShopify: React.FC = () => (
  <img src="/images/services/shopify-cro.jpg" alt="Website Development" className="w-full h-full object-contain mix-blend-multiply" />
);

const IconAnalytics: React.FC = () => (
  <img src="/images/services/ga4-analytics.png" alt="Server-Side CAPI & GA4 Analytics" className="w-full h-full object-contain" />
);

const IconSocial: React.FC = () => (
  <img src="/images/services/social-media.jpg" alt="Social Media Marketing" className="w-full h-full object-contain mix-blend-multiply" />
);

const IconSEO: React.FC = () => (
  <img src="/images/services/seo-service.jpg" alt="SEO Services" className="w-full h-full object-contain mix-blend-multiply" />
);

export const Services: React.FC = () => {
  const services = [
    {
      isDark: true,
      tag: 'Founder-Led Oversight',
      title: 'Performance Marketing Built for Profitability',
      description: 'We do not pass your ad accounts to junior interns or account managers who just forward emails. Every campaign, bid, and creative test is managed directly by seasoned growth operators.',
      icon: IconFounder,
      linkText: 'Our founder promise',
      href: '#review',
    },
    {
      isDark: false,
      tag: 'Facebook & Instagram Scaling',
      title: 'Meta Ads',
      description: 'Advantage+ Shopping Campaigns, structured broad scaling, dynamic catalog retargeting, and high-velocity ad creative testing designed to lower customer acquisition cost (CAC) and scale ROAS.',
      icon: IconMeta,
      linkText: 'Explore Meta Ads',
      href: '/portfolio',
    },
    {
      isDark: false,
      tag: 'Search, Shopping & PMax',
      title: 'Google Ads',
      description: 'Capture active buying intent with granular Search campaigns, Google Shopping feeds, Performance Max (PMax), and YouTube video funnels tailored for high average order values.',
      icon: IconGoogle,
      linkText: 'Explore Google Ads',
      href: '/portfolio',
    },
    {
      isDark: false,
      tag: 'High-Converting Creatives',
      title: 'UGC Video Creation',
      description: 'Viral trend Reels and TikTok video ads, scroll-stopping hook testing, authentic creator unboxings, product reviews, and performance creative scripts engineered to stop the scroll.',
      icon: IconCreative,
      linkText: 'Explore UGC Video Creation',
      href: '/services',
    },
    {
      isDark: false,
      tag: 'Speed & Conversion Focused',
      title: 'Website Development',
      description: 'High-speed, mobile-first Shopify storefronts with optimized checkout funnels, custom Liquid builds, CRO speed architecture, COD verification, and seamless payment integrations.',
      icon: IconShopify,
      linkText: 'Explore Website Development',
      href: '/services/website-development',
    },
    {
      isDark: false,
      tag: 'Brand Building & Engagement',
      title: 'Social Media Marketing',
      description: 'Organic brand authority building, multi-platform community growth across Instagram, YouTube, and LinkedIn, viral content distribution, and cohesive brand storytelling.',
      icon: IconSocial,
      linkText: 'Explore Social Media Marketing',
      href: '/services/social-media-marketing',
    },
    {
      isDark: false,
      tag: 'Search Engine Optimization',
      title: 'SEO Services',
      description: 'Technical SEO audits, commercial keyword ranking dominance, Answer Engine Optimization (AEO), on-page optimization, and high-authority backlinks for sustainable organic revenue.',
      icon: IconSEO,
      linkText: 'Explore SEO Services',
      href: '/contact',
    },
    {
      isDark: false,
      tag: 'Attribution & Truth',
      title: 'Server-Side CAPI & Advanced Analytics',
      description: 'Complete Meta Conversions API (CAPI) implementation, GA4 event tracking, Shopify pixel sync, and transparent profit attribution dashboards so you know where every rupee goes.',
      icon: IconAnalytics,
      linkText: 'Explore Tracking Setup',
      href: '#ad-accounts',
    },
  ];

  return (
    <section id="services" className="py-20 bg-[#FAF9FF] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#7C3AED] text-xs font-bold uppercase tracking-wider mb-3 border border-purple-200/80 shadow-sm">
            Growth Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight">
            Performance marketing services for D2C and ecommerce brands
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            From cold customer acquisition to full-funnel creative testing, high-speed website development, organic SEO rankings, and conversion rate optimization, we provide the full architecture required to scale profitably.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {services.map((item, index) => {
            const Icon = item.icon;
            if (item.isDark) {
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-gradient-to-br from-[#120A2E] to-[#1E1145] p-7 text-white flex flex-col justify-between shadow-xl shadow-purple-950/20 border border-purple-900/40 relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 md:col-span-2 lg:col-span-1"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/20 rounded-full blur-2xl group-hover:scale-125 transition-transform" />
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center p-2.5 shadow-sm group-hover:scale-105 group-hover:border-white/30 transition-all duration-300 shrink-0">
                        <Icon />
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/20">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-6">
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-300 group-hover:text-white transition-colors"
                    >
                      <span>{item.linkText}</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 sm:p-7 text-slate-900 flex flex-col justify-between border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-purple-900/10 hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center justify-center p-2.5 shadow-sm group-hover:scale-105 group-hover:border-purple-300 group-hover:shadow-md transition-all duration-300 shrink-0 overflow-hidden">
                      <Icon />
                    </div>
                    <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60 truncate max-w-[160px]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mb-2.5 group-hover:text-[#7C3AED] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100">
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7C3AED] group-hover:text-purple-900 transition-colors"
                  >
                    <span>{item.linkText}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
