import React, { useState } from 'react';
import { DollarSign, Eye, MousePointerClick, TrendingUp, ShieldCheck, ArrowUpRight, Play, Pause, Volume2, VolumeX, ArrowRight } from 'lucide-react';

export const AdAccounts: React.FC = () => {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [mutedVideos, setMutedVideos] = useState<Record<string, boolean>>({});

  const togglePlay = (id: string) => {
    const video = document.getElementById(`adaccounts-ugc-${id}`) as HTMLVideoElement | null;
    if (!video) return;

    if (video.paused) {
      if (playingVideoId && playingVideoId !== id) {
        const prev = document.getElementById(`adaccounts-ugc-${playingVideoId}`) as HTMLVideoElement | null;
        if (prev) prev.pause();
      }
      video.play().catch(() => { });
      setPlayingVideoId(id);
    } else {
      video.pause();
      setPlayingVideoId(null);
    }
  };

  const toggleMute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const video = document.getElementById(`adaccounts-ugc-${id}`) as HTMLVideoElement | null;
    if (!video) return;

    const isMuted = mutedVideos[id] ?? true;
    video.muted = !isMuted;
    setMutedVideos((prev) => ({ ...prev, [id]: !isMuted }));
  };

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
      title: 'Gear Bags - Lifestyle & Travel',
      tag: 'E-commerce D2C',
      metric: '5.2X Meta ROAS',
      submetric: 'Unboxing & Durability Showcase',
      src: '/Videos/showcase/gear-bags.mp4',
      poster: '/Videos/showcase/gear-bags.webp'
    },
    {
      id: 'care-one',
      title: 'Care One - Health Supplements',
      tag: 'Nutraceuticals',
      metric: '+42% Conversion Rate',
      submetric: 'Direct Response Testimonial',
      src: '/Videos/showcase/care-one.mp4',
      poster: '/Videos/showcase/care-one.webp'
    },
    {
      id: 'wok-chow',
      title: 'Wok Chow - Dining & QSR',
      tag: 'Food & Hospitality',
      metric: '1.2M+ Views',
      submetric: 'Viral Food Pacing & Audio Edit',
      src: '/Videos/showcase/wok-chow.mp4',
      poster: '/Videos/showcase/wok-chow.webp'
    }
  ];

  const webProjects = [
    {
      title: 'Luxury Architecture & Design Firm',
      tag: 'HIGH-END CUSTOM WEB BUILD',
      metric: '99/100 Mobile Speed',
      tech: 'Next.js · Tailwind CSS · Fast-Load CDN',
      desc: 'Sleek portfolio, smooth micro-animations, and instant contact routing built for high-ticket client acquisition.',
      img: '/assets/website-development/project1home.jpeg',
      link: '/services/website-development'
    },
    {
      title: 'High-Converting E-Commerce Storefront',
      tag: 'SHOPIFY PLUS OPTIMIZATION',
      metric: '+41% Checkout Conversion',
      tech: 'Shopify Plus · Liquid · 1-Click Checkout',
      desc: 'Streamlined checkout funnel, mobile-first product pages, and dynamic upsells engineered to maximize AOV.',
      img: '/assets/website-development/project2image1.png',
      link: '/services/website-development'
    },
    {
      title: 'Modern D2C Brand Experience Platform',
      tag: 'FULL-STACK HEADLESS BUILD',
      metric: 'Sub-Second Page Loads',
      tech: 'Next.js · Headless CMS · Global Edge',
      desc: 'Modern visual storytelling with rapid product filtering and server-side rendering for optimal Google indexing.',
      img: '/assets/website-development/project3image1.jpeg',
      link: '/services/website-development'
    }
  ];

  const accounts = [
    {
      title: 'Greenhouse Brand · Europe',
      badge: 'Meta Ads • USD Account',
      spend: '$4.4M+',
      spendLabel: 'Total Ad Spend Managed',
      metric1: '3,018',
      metric1Label: 'Direct Purchases',
      metric2: '362M',
      metric2Label: 'Impressions Delivered',
      description: 'Scaled large enterprise account across 14 European markets with dynamic multilingual creative sets and high-efficiency bid caps.',
      borderAccent: 'border-purple-500/40'
    },
    {
      title: 'Phoenix Mall of Asia',
      badge: 'Google Ads • High Volume',
      spend: '347K',
      spendLabel: 'Total High-Intent Clicks',
      metric1: '35.1M',
      metric1Label: 'Total Impressions',
      metric2: '₹3.63',
      metric2Label: 'Average CPC Achieved',
      description: 'Managed massive local and digital awareness campaigns driving high-intent retail visitors and omni-channel luxury shoppers.',
      borderAccent: 'border-indigo-500/40'
    },
    {
      title: 'Global D2C Fashion Label',
      badge: 'Blended Meta & Google',
      spend: '₹8.2Cr+',
      spendLabel: 'Annual Media Spend',
      metric1: '64,000+',
      metric1Label: 'Orders Generated',
      metric2: '6.84X',
      metric2Label: 'Sustained Annual ROAS',
      description: 'Full-funnel festive scale, server-side Conversions API integration, and aggressive creative pipeline testing that prevented ad fatigue.',
      borderAccent: 'border-purple-400/40'
    }
  ];

  return (
    <section id="ad-accounts" className="py-24 bg-[#0b081e] text-white relative overflow-hidden border-y border-slate-800">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/60 border border-purple-700/50 text-purple-300 text-xs font-bold uppercase tracking-wider mb-3">
            <DollarSign className="w-3.5 h-3.5 text-purple-400" />
            Enterprise Experience
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Big budget ad accounts our founders have run
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Large-scale ad management through international partnerships and senior founder expertise — bringing multimillion-dollar scaling playbooks directly to fast-growing D2C brands.
          </p>
        </div>

        {/* 3 Dashboard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {accounts.map((acc, index) => (
            <div
              key={index}
              className={`rounded-2xl bg-[#140D2F] border ${acc.borderAccent} p-6 sm:p-7 flex flex-col justify-between shadow-2xl shadow-black/40 hover:bg-[#1A113E] transition-all duration-300 group`}
            >
              <div>
                {/* Card Top */}
                <div className="flex items-center justify-between pb-4 border-b border-purple-900/40">
                  <span className="text-[11px] font-bold text-purple-300 bg-purple-950/80 border border-purple-800/60 px-2.5 py-1 rounded-full">
                    {acc.badge}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>

                <h3 className="text-xl font-bold text-white mt-4 mb-5 tracking-tight group-hover:text-purple-300 transition-colors">
                  {acc.title}
                </h3>

                {/* Primary Spend Block */}
                <div className="p-4 rounded-xl bg-purple-950/60 border border-purple-800/40 mb-5">
                  <div className="text-xs text-purple-300/80 font-medium">{acc.spendLabel}</div>
                  <div className="text-3xl font-extrabold text-white mt-1 tracking-tight font-mono">
                    {acc.spend}
                  </div>
                </div>

                {/* Secondary Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="p-3 rounded-lg bg-[#0E0824] border border-purple-900/40">
                    <div className="text-[11px] text-slate-400">{acc.metric1Label}</div>
                    <div className="text-lg font-bold text-slate-100 mt-0.5 font-mono">{acc.metric1}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0E0824] border border-purple-900/40">
                    <div className="text-[11px] text-slate-400">{acc.metric2Label}</div>
                    <div className="text-lg font-bold text-emerald-400 mt-0.5 font-mono">{acc.metric2}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {acc.description}
                </p>
              </div>

              <div className="pt-6 border-t border-purple-900/40 mt-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 group-hover:text-purple-200 transition-colors"
                >
                  <span>Apply large-scale tactics to your brand</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 6 Verified Live Campaign Proof Cards */}
        <div className="proof grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-purple-900/40">
          <a className="pf flex flex-col bg-[#131126] border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300" href="/images/showcase/meta-campaign-2.jpg" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async" src="/images/showcase/meta-campaign-2.jpg" alt="Clinic &amp; Healthcare Lead Scaling" className="w-full aspect-[16/9] object-cover object-top border-b border-white/10" width="1200" height="675" />
            <div className="p-5 flex flex-col gap-1 text-left">
              <em className="not-italic text-[11.5px] font-bold text-amber-400 uppercase tracking-wider">Healthcare &amp; Clinics · Meta Ads</em>
              <b className="text-xl font-extrabold text-white">₹142 CPL</b>
              <span className="text-xs text-slate-300 leading-relaxed">Patient appointment booking funnel scaled with WhatsApp CAPI integration</span>
            </div>
          </a>
          <a className="pf flex flex-col bg-[#131126] border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300" href="/images/showcase/meta-campaign-3.jpg" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async" src="/images/showcase/meta-campaign-3.jpg" alt="Meta Direct WhatsApp Funnels" className="w-full aspect-[16/9] object-cover object-top border-b border-white/10" width="1200" height="675" />
            <div className="p-5 flex flex-col gap-1 text-left">
              <em className="not-italic text-[11.5px] font-bold text-amber-400 uppercase tracking-wider">WhatsApp Funnels · Meta Ads</em>
              <b className="text-xl font-extrabold text-white">+310% Inquiries</b>
              <span className="text-xs text-slate-300 leading-relaxed">Direct Click-to-WhatsApp campaigns with automated lead qualification</span>
            </div>
          </a>
          <a className="pf flex flex-col bg-[#131126] border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300" href="/images/showcase/google-campaign-2.png" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async" src="/images/showcase/google-campaign-2.png" alt="Local Search &amp; Car Detailing Leads" className="w-full aspect-[16/9] object-cover object-top border-b border-white/10" width="1200" height="675" />
            <div className="p-5 flex flex-col gap-1 text-left">
              <em className="not-italic text-[11.5px] font-bold text-amber-400 uppercase tracking-wider">Local Services · Google Search</em>
              <b className="text-xl font-extrabold text-white">9.2x ROAS</b>
              <span className="text-xs text-slate-300 leading-relaxed">Hyper-local geo-targeted search campaigns dominating top-of-page rank</span>
            </div>
          </a>
          <a className="pf flex flex-col bg-[#131126] border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300" href="/images/showcase/google-campaign-3.png" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async" src="/images/showcase/google-campaign-3.png" alt="High ROI &amp; Low CPL Conversion Growth" className="w-full aspect-[16/9] object-cover object-top border-b border-white/10" width="1200" height="675" />
            <div className="p-5 flex flex-col gap-1 text-left">
              <em className="not-italic text-[11.5px] font-bold text-amber-400 uppercase tracking-wider">E-commerce &amp; D2C · Google Ads</em>
              <b className="text-xl font-extrabold text-white">7.65x ROAS</b>
              <span className="text-xs text-slate-300 leading-relaxed">High-intent Performance Max &amp; Smart Bidding shopping feed optimization</span>
            </div>
          </a>
          <a className="pf flex flex-col bg-[#131126] border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300" href="/images/showcase/meta-campaign-4.jpg" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async" src="/images/showcase/meta-campaign-4.jpg" alt="Low Cost-Per-Lead CPL Scale" className="w-full aspect-[16/9] object-cover object-top border-b border-white/10" width="1200" height="675" />
            <div className="p-5 flex flex-col gap-1 text-left">
              <em className="not-italic text-[11.5px] font-bold text-amber-400 uppercase tracking-wider">Education &amp; EdTech · Meta Ads</em>
              <b className="text-xl font-extrabold text-white">5,200+ Leads</b>
              <span className="text-xs text-slate-300 leading-relaxed">Low CPL scaling with dynamic creative testing &amp; video hook variations</span>
            </div>
          </a>
          <a className="pf flex flex-col bg-[#131126] border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300" href="/images/showcase/google-campaign-4.jpg" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async" src="/images/showcase/google-campaign-4.jpg" alt="YouTube &amp; High-Volume Video Reach" className="w-full aspect-[16/9] object-cover object-top border-b border-white/10" width="1200" height="675" />
            <div className="p-5 flex flex-col gap-1 text-left">
              <em className="not-italic text-[11.5px] font-bold text-amber-400 uppercase tracking-wider">Brand &amp; Video · YouTube Ads</em>
              <b className="text-xl font-extrabold text-white">850K+ Views</b>
              <span className="text-xs text-slate-300 leading-relaxed">Targeted in-stream and short video ads driving high-recall engagement</span>
            </div>
          </a>
        </div>

        {/* =========================================================
            UGC VIDEO CREATIVES & CUSTOM STOREFRONT BUILDS
            ========================================================= */}
        <div className="mt-20 space-y-14 text-left border-t border-purple-900/40 pt-16">

          {/* Section Topic Heading & Description */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-[#f5a623] text-xs font-bold uppercase tracking-wider">
              <span>Omnichannel Creative &amp; Technical Execution</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              High-Converting UGC Videos &amp; Sub-Second Custom Storefronts
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Scaling modern brands requires high-performing ad creatives and conversion-optimized websites. Explore how our in-house UGC creators and frontend engineering drive profitable ROAS.
            </p>
          </div>

          {/* 1. UGC VIDEO CREATIVES */}
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 flex-wrap gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
                  <h3 className="text-lg font-bold text-white tracking-tight">UGC Video Creatives (Interactive Playable Videos)</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1 ml-4.5">Authentic, mobile-first video ads engineered with iterative hook testing, direct-response script formulas, and creator pacing.</p>
              </div>
              <a href="/services" className="text-xs font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors">
                <span>Explore UGC Video Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ugcVideos.map((video) => (
                <div
                  key={video.id}
                  className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shadow-lg hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div
                    className="relative aspect-[9/16] w-full bg-black overflow-hidden cursor-pointer"
                    onClick={() => togglePlay(video.id)}
                  >
                    <video
                      id={`adaccounts-ugc-${video.id}`}
                      src={video.src}
                      poster={video.poster}
                      playsInline
                      loop
                      muted={mutedVideos[video.id] ?? true}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-wider">
                        {video.tag}
                      </span>
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div
                        className={`w-12 h-12 rounded-full bg-amber-500/90 text-white flex items-center justify-center shadow-lg transition-transform duration-200 ${playingVideoId === video.id ? 'opacity-0 scale-75' : 'opacity-100 scale-100 group-hover:scale-110'
                          }`}
                      >
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => toggleMute(video.id, e)}
                      className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/90 transition-colors"
                      aria-label="Toggle Sound"
                    >
                      {mutedVideos[video.id] ? (
                        <VolumeX className="w-4 h-4 text-slate-300" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-[#f5a623]" />
                      )}
                    </button>

                    <div className="absolute bottom-3 left-3 right-12 pointer-events-none text-left z-10">
                      <div className="text-xs font-bold text-white drop-shadow-md leading-tight">
                        {video.title}
                      </div>
                      <div className="text-[11px] font-extrabold text-[#f5a623] drop-shadow-md mt-0.5">
                        {video.metric}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-[#131126] border-t border-white/10 text-left">
                    <p className="text-xs text-slate-300">
                      {video.submetric}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. CUSTOM WEBSITE & SHOPIFY STOREFRONT BUILDS */}
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 flex-wrap gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <h3 className="text-lg font-bold text-white tracking-tight">Custom Website &amp; Shopify Storefront Builds</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1 ml-4.5">Lightning-fast page speeds, mobile-first UX, and 1-click checkout funnels optimized for high conversion rates and AOV expansion.</p>
              </div>
              <a href="/services/website-development" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors">
                <span>Explore Web Development</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {webProjects.map((project, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#131126] border border-white/10 overflow-hidden shadow-xl hover:border-emerald-400/50 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="bg-[#0B081E] px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {project.tag}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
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
                      <h4 className="text-base font-bold text-white mb-1">{project.title}</h4>
                      <div className="text-xs font-semibold text-emerald-400 mb-2.5">{project.tech}</div>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        {project.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-0">
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-emerald-400 transition-colors"
                    >
                      <span>Learn More About Web Architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Strategy Audit Button */}
        <div className="mt-12 text-center">
          <a
            href="#dmc_form"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-slate-950 font-bold text-sm hover:bg-amber-400 transition-colors shadow-lg"
          >
            Request A Free Strategy Audit
          </a>
        </div>

      </div>
    </section>
  );
};
