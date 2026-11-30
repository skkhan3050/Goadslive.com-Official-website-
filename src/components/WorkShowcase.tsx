import React, { useState, useRef } from 'react';
import {
  Video,
  Search,
  Globe,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ExternalLink,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Eye,
  BarChart3,
  Code
} from 'lucide-react';

export const WorkShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'ugc' | 'campaigns' | 'seo' | 'web'>('all');
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [mutedVideos, setMutedVideos] = useState<Record<string, boolean>>({});

  const togglePlay = (id: string) => {
    const video = document.getElementById(`home-ugc-${id}`) as HTMLVideoElement | null;
    if (!video) return;

    if (video.paused) {
      // Pause any previously playing video
      if (playingVideoId && playingVideoId !== id) {
        const prev = document.getElementById(`home-ugc-${playingVideoId}`) as HTMLVideoElement | null;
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
    const video = document.getElementById(`home-ugc-${id}`) as HTMLVideoElement | null;
    if (!video) return;

    const isMuted = mutedVideos[id] ?? true;
    video.muted = !isMuted;
    setMutedVideos((prev) => ({ ...prev, [id]: !isMuted }));
  };

  // Verified Live Campaign Proofs (Meta & Google Ad Dashboards)
  const campaignProofs = [
    {
      img: '/images/showcase/meta-campaign-2.jpg',
      category: 'Meta Ads',
      tag: 'Healthcare & Clinics · Meta Ads',
      metric: '₹142 CPL',
      desc: 'Patient appointment booking funnel scaled with WhatsApp CAPI integration',
      type: 'meta'
    },
    {
      img: '/images/showcase/meta-campaign-3.jpg',
      category: 'Meta Ads',
      tag: 'WhatsApp Funnels · Meta Ads',
      metric: '+310% Inquiries',
      desc: 'Direct Click-to-WhatsApp campaigns with automated lead qualification',
      type: 'meta'
    },
    {
      img: '/images/showcase/google-campaign-2.png',
      category: 'Google Ads',
      tag: 'Local Services · Google Search',
      metric: '9.2x ROAS',
      desc: 'Hyper-local geo-targeted search campaigns dominating top-of-page rank',
      type: 'google'
    },
    {
      img: '/images/showcase/google-campaign-3.png',
      category: 'Google Ads',
      tag: 'E-commerce & D2C · Google Ads',
      metric: '7.65x ROAS',
      desc: 'High-intent Performance Max & Smart Bidding shopping feed optimization',
      type: 'google'
    },
    {
      img: '/images/showcase/meta-campaign-4.jpg',
      category: 'Meta Ads',
      tag: 'Education & EdTech · Meta Ads',
      metric: '5,200+ Leads',
      desc: 'Low CPL scaling with dynamic creative testing & video hook variations',
      type: 'meta'
    },
    {
      img: '/images/showcase/google-campaign-4.jpg',
      category: 'Google Ads',
      tag: 'Brand & Video · YouTube Ads',
      metric: '850K+ Views',
      desc: 'Targeted in-stream and short video ads driving high-recall engagement',
      type: 'google'
    }
  ];

  // UGC Videos Data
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
      title: 'Care One · Health & Supplements',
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
      metric: '1.2M+ Organic Views',
      submetric: 'Viral Food Pacing & Audio Edit',
      src: '/Videos/showcase/wok-chow.mp4',
      poster: '/Videos/showcase/wok-chow.webp'
    }
  ];

  // SEO Dashboards Data
  const seoDashboards = [
    {
      title: 'Enterprise Search Scale (YoY Comparison)',
      tag: 'Google Search Console · Last 3 Months YoY',
      metric: '1.42M Clicks · 149M Impressions',
      growth: '+48.2% Organic Clicks YoY',
      desc: 'Technical restructuring and high-velocity programmatic SEO delivered 462,000+ incremental organic visits.',
      img: '/images/seo/gsc-yoy-142m-growth.png'
    },
    {
      title: 'Fast-Track Traction in 90 Days',
      tag: 'Google Search Console · 3-Month Ramp',
      metric: '12.3K Clicks · 1.08M Impressions',
      growth: '12.3 Avg Ranking Position',
      desc: 'Overcoming crawl bottlenecks and resolving Core Web Vitals drove over 1 Million Google impressions in 12 weeks.',
      img: '/images/seo/gsc-12k-clicks-1m-impressions.webp'
    },
    {
      title: 'Competitive Query Domination (protuts.net)',
      tag: 'Google Search Console · Query Analytics',
      metric: '38.3K Clicks · 1.37M Impressions',
      growth: '#1 Position with 48% CTR',
      desc: 'Search intent optimization and rich snippet schema secured position 1 rankings on high-intent commercial terms.',
      img: '/images/seo/gsc-protuts-38k-queries.png'
    }
  ];

  // Website Development Projects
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

  return (
    <section id="omnichannel-work" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#d97706] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Full-Spectrum Execution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight">
            UGC Videos, SEO Dashboards &amp; Web Projects
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Real creative outputs, live search console dashboards, and speed-optimized storefronts engineered by our in-house team.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-[#110A2E] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Showcases
            </button>
            <button
              onClick={() => setActiveTab('ugc')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'ugc'
                  ? 'bg-[#d97706] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>UGC Video Ads</span>
            </button>
            <button
              onClick={() => setActiveTab('campaigns')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'campaigns'
                  ? 'bg-[#110A2E] text-[#f5a623] shadow-md border border-amber-500/40'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Live Campaign Proof ({campaignProofs.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('seo')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'seo'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>SEO Dashboards</span>
            </button>
            <button
              onClick={() => setActiveTab('web')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'web'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Website Development</span>
            </button>
          </div>
        </div>

        {/* =========================================================
            1. UGC VIDEO ADS SHOWCASE
            ========================================================= */}
        {(activeTab === 'all' || activeTab === 'ugc') && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#d97706] flex items-center justify-center font-bold">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">High-Converting UGC Video Creatives</h3>
                  <p className="text-xs text-slate-500">Authentic mobile-first video ads engineered with iterative hook testing</p>
                </div>
              </div>
              <a
                href="/services"
                className="text-xs font-bold text-[#d97706] hover:underline inline-flex items-center gap-1"
              >
                <span>View UGC Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ugcVideos.map((vid) => {
                const isPlaying = playingVideoId === vid.id;
                const isMuted = mutedVideos[vid.id] ?? true;

                return (
                  <div
                    key={vid.id}
                    className="rounded-2xl bg-slate-900 text-white overflow-hidden shadow-lg border border-slate-800 flex flex-col group relative"
                  >
                    {/* 9:16 Video Player Container */}
                    <div
                      className="relative w-full aspect-[9/16] bg-black cursor-pointer overflow-hidden"
                      onClick={() => togglePlay(vid.id)}
                    >
                      <video
                        id={`home-ugc-${vid.id}`}
                        loop
                        playsInline
                        muted={isMuted}
                        poster={vid.poster}
                        src={vid.src}
                        className="w-full h-full object-cover"
                      />

                      {/* Play/Pause Overlay Icon */}
                      <div
                        className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity ${
                          isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                        </div>
                      </div>

                      {/* Sound Toggle Button */}
                      <button
                        type="button"
                        onClick={(e) => toggleMute(vid.id, e)}
                        className="absolute bottom-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-all z-10"
                        title={isMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
                      </button>

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
                        <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono font-bold text-amber-400 border border-white/10">
                          {vid.tag}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Info Card */}
                    <div className="p-4 bg-slate-900/95 border-t border-slate-800/80 space-y-1">
                      <p className="text-xs font-bold text-white truncate">{vid.title}</p>
                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="font-extrabold text-emerald-400">{vid.metric}</span>
                        <span className="text-[11px] text-slate-400 truncate max-w-[120px]">{vid.submetric}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================
            2. LIVE VERIFIED CAMPAIGN PROOF (META & GOOGLE ADS)
            ========================================================= */}
        {(activeTab === 'all' || activeTab === 'campaigns') && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#d97706] flex items-center justify-center font-bold">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Live Campaign Performance Proof (Meta &amp; Google Ads)</h3>
                  <p className="text-xs text-slate-500">Direct ad manager dashboards across high-growth D2C, Healthcare, Local Services &amp; EdTech</p>
                </div>
              </div>
              <a
                href="/portfolio"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#d97706] hover:text-[#b45309] transition-colors"
              >
                <span>View All Case Studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaignProofs.map((item, idx) => (
                <a
                  key={idx}
                  href={item.img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-amber-400/60 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                    <img
                      src={item.img}
                      alt={item.tag}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white">
                      {item.tag}
                    </div>
                    <div className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] text-white font-extrabold text-xs shadow-md">
                      {item.metric}
                    </div>
                  </div>
                  <div className="p-4 bg-white text-left">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">{item.category}</div>
                    <div className="text-base font-extrabold text-slate-900 group-hover:text-[#d97706] transition-colors">{item.metric}</div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">{item.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================
            3. SEO PERFORMANCE DASHBOARDS SHOWCASE
            ========================================================= */}
        {(activeTab === 'all' || activeTab === 'seo') && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <Search className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Google Search Console Verified Proofs</h3>
                  <p className="text-xs text-slate-500">Raw organic search clicks, impression surges &amp; Top #1 rankings</p>
                </div>
              </div>
              <a
                href="/services/seo-services"
                className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
              >
                <span>View SEO Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {seoDashboards.map((dash, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Dashboard Screenshot */}
                    <div className="relative aspect-video w-full bg-slate-100 border-b border-slate-200/80 overflow-hidden group">
                      <img
                        src={dash.img}
                        alt={dash.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold text-emerald-400 border border-white/10">
                        Live GSC Data
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <span className="text-[11px] font-mono text-slate-500 font-semibold">{dash.tag}</span>
                      <h4 className="text-base font-extrabold text-slate-900 leading-snug">{dash.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">{dash.desc}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-extrabold text-slate-900">{dash.metric}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                      {dash.growth}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================
            3. WEBSITE DEVELOPMENT SHOWCASE
            ========================================================= */}
        {(activeTab === 'all' || activeTab === 'web') && (
          <div>
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Custom E-Commerce &amp; High-Speed Web Development</h3>
                  <p className="text-xs text-slate-500">Shopify Plus &amp; modern custom code builds designed for maximum conversion rate</p>
                </div>
              </div>
              <a
                href="/services/website-development"
                className="text-xs font-bold text-blue-700 hover:underline inline-flex items-center gap-1"
              >
                <span>View Web Dev Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {webProjects.map((proj, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Browser Window Mockup Header */}
                    <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                      <span className="ml-2 text-[10px] font-mono text-slate-400 truncate">https://client-store.com</span>
                    </div>

                    {/* Screenshot */}
                    <div className="relative aspect-video w-full bg-slate-50 border-b border-slate-200/80 overflow-hidden group">
                      <img
                        src={proj.img}
                        alt={proj.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold text-white border border-white/10">
                        {proj.metric}
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <span className="text-[11px] font-mono text-blue-600 font-bold uppercase">{proj.tag}</span>
                      <h4 className="text-base font-extrabold text-slate-900 leading-snug">{proj.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">{proj.desc}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-mono text-slate-500 font-medium">{proj.tech}</span>
                    <a
                      href={proj.link}
                      className="font-bold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default WorkShowcase;
