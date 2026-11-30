import React from 'react';

// Crisp circular SVG flags for India, Australia, and New Zealand
const FlagIndia: React.FC = () => (
  <svg className="w-7 h-7 rounded-full shadow-sm shrink-0 border border-slate-200 overflow-hidden" viewBox="0 0 32 32">
    <rect width="32" height="10.66" fill="#FF9933" />
    <rect y="10.66" width="32" height="10.66" fill="#FFFFFF" />
    <rect y="21.32" width="32" height="10.66" fill="#138808" />
    <circle cx="16" cy="16" r="3.2" stroke="#000080" strokeWidth="0.8" fill="none" />
    <circle cx="16" cy="16" r="0.8" fill="#000080" />
  </svg>
);

const FlagAustralia: React.FC = () => (
  <svg className="w-7 h-7 rounded-full shadow-sm shrink-0 border border-slate-200 overflow-hidden" viewBox="0 0 32 32">
    <rect width="32" height="32" fill="#00008B" />
    <g clipPath="url(#au-canton)">
      <rect width="16" height="16" fill="#00247D" />
      <path d="M0,0 L16,16 M16,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0,0 L16,16 M16,0 L0,16" stroke="#CC142B" strokeWidth="1.6" />
      <path d="M8,0 V16 M0,8 H16" stroke="#FFFFFF" strokeWidth="4.8" />
      <path d="M8,0 V16 M0,8 H16" stroke="#CC142B" strokeWidth="2.8" />
    </g>
    <clipPath id="au-canton"><rect width="16" height="16" /></clipPath>
    <circle cx="8" cy="24" r="2.4" fill="#FFFFFF" />
    <circle cx="24" cy="7" r="1.2" fill="#FFFFFF" />
    <circle cx="21" cy="14" r="1.2" fill="#FFFFFF" />
    <circle cx="27" cy="15" r="1.2" fill="#FFFFFF" />
    <circle cx="24" cy="25" r="1.5" fill="#FFFFFF" />
    <circle cx="25.5" cy="19.5" r="0.9" fill="#FFFFFF" />
  </svg>
);

const FlagNewZealand: React.FC = () => (
  <svg className="w-7 h-7 rounded-full shadow-sm shrink-0 border border-slate-200 overflow-hidden" viewBox="0 0 32 32">
    <rect width="32" height="32" fill="#00247D" />
    <g clipPath="url(#nz-canton)">
      <rect width="16" height="16" fill="#00247D" />
      <path d="M0,0 L16,16 M16,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0,0 L16,16 M16,0 L0,16" stroke="#CC142B" strokeWidth="1.6" />
      <path d="M8,0 V16 M0,8 H16" stroke="#FFFFFF" strokeWidth="4.8" />
      <path d="M8,0 V16 M0,8 H16" stroke="#CC142B" strokeWidth="2.8" />
    </g>
    <clipPath id="nz-canton"><rect width="16" height="16" /></clipPath>
    <circle cx="24" cy="7" r="1.5" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
    <circle cx="20.5" cy="15" r="1.5" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
    <circle cx="27.5" cy="15" r="1.5" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
    <circle cx="24" cy="24" r="1.8" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
  </svg>
);

export const Locations: React.FC = () => {
  const regions = [
    {
      country: 'India',
      flag: <FlagIndia />,
      badge: 'Domestic D2C Engine',
      tagline: 'Prepaid Scale & RTO Control',
      icon: 'fa-solid fa-bolt text-amber-500',
      description: 'The Indian ecommerce market demands aggressive COD risk mitigation, prepaid incentives, and hyper-targeted festive campaign execution.',
      highlights: [
        'Prepaid vs. COD conversion rate optimization',
        'Automated RTO reduction & address verification',
        'Peak festive scaling (Diwali, Wedding Season, EOSS)',
        'Tier 1 & Tier 2 regional language hooks'
      ],
      whatsappMsg: 'Hi GoAdsLive, I want to scale our eCommerce brand in India.'
    },
    {
      country: 'Australia',
      flag: <FlagAustralia />,
      badge: 'High-AOV Scale',
      tagline: 'AUD Market Dynamics & Peak Sales',
      icon: 'fa-solid fa-chart-line text-[#f5a623]',
      description: 'Australian consumers prioritize brand authenticity, clear delivery timeframes, and seamless BNPL checkout experiences.',
      highlights: [
        'Tailored for AUD pricing & high average order values',
        'Capitalizing on Click Frenzy, Boxing Day & EOFY',
        'Google Performance Max & Shopping dominance',
        'Meetings held within Sydney & Melbourne business hours (AEDT)'
      ],
      whatsappMsg: 'Hi GoAdsLive, I want to scale our eCommerce brand in Australia.'
    },
    {
      country: 'New Zealand',
      flag: <FlagNewZealand />,
      badge: 'Trans-Tasman Growth',
      tagline: 'Kiwi Brands & Cross-Border Expansion',
      icon: 'fa-solid fa-plane-departure text-blue-500',
      description: 'Helping New Zealand brands capture loyal domestic buyers while seamlessly opening scalable ad channels into Australia and beyond.',
      highlights: [
        'Trans-Tasman expansion strategies (NZ to AUS)',
        'Localized NZD shipping assurances & trust building',
        'Overcoming small-market audience saturation',
        'Direct founder strategy calls in NZST time zone'
      ],
      whatsappMsg: 'Hi GoAdsLive, I want to scale our eCommerce brand in New Zealand.'
    }
  ];

  return (
    <section id="locations" className="py-20 sm:py-24 bg-[#FAF9FF] border-t border-purple-100/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#f5a623] text-xs font-bold uppercase tracking-wider mb-4 border border-purple-200/80 shadow-sm">
            <i className="fa-solid fa-globe text-[#FAB20A]"></i>
            Cross-Border Reach
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight">
            Performance marketing agency for India, Australia and New Zealand
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Every country operates on distinct shopping psychology, payment infrastructure, and cultural timelines. We run localized strategies built around how your customers actually buy.
          </p>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {regions.map((reg, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-purple-900/10 hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Subtle top hover accent line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#f5a623]/0 group-hover:via-[#f5a623] to-transparent transition-all duration-500" />

              <div>
                {/* Header with Real Country Flag */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    {reg.flag}
                    <span className="text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#f5a623] transition-colors">
                      {reg.country}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[#f5a623] bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200/60 shadow-sm">
                    {reg.badge}
                  </span>
                </div>

                {/* Tagline */}
                <div className="mt-4 mb-2.5 text-sm font-bold text-slate-900 flex items-center gap-2">
                  <i className={`${reg.icon} text-xs shrink-0`}></i>
                  <span>{reg.tagline}</span>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {reg.description}
                </p>

                {/* Highlights with Real Solid Circle Check Icon */}
                <div className="space-y-3 pt-1">
                  {reg.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 font-medium leading-relaxed">
                      <i className="fa-solid fa-circle-check text-emerald-500 text-sm shrink-0 mt-0.5"></i>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* High-Converting CTA Button with Official WhatsApp Icon */}
              <div className="mt-8 pt-5 border-t border-slate-100">
                <a
                  href={`https://wa.me/917439469915?text=${encodeURIComponent(reg.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn form-opn w-inline-block w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] transition-all duration-200 shadow-md shadow-amber-500/20 hover:scale-[1.02] no-underline group/btn border-0"
                >
                  <div className="html-embed-5 w-embed w-4 h-4 flex items-center justify-center shrink-0">
                    <img src="/images/whatsapp-official.webp" alt="WhatsApp" className="w-full h-full object-contain" />
                  </div>
                  <p className="p1 m-0 p-0 text-white font-bold leading-none">Scale in {reg.country}</p>
                  <i className="fa-solid fa-arrow-right text-[10px] text-purple-300 group-hover/btn:translate-x-1 transition-transform ml-0.5"></i>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
