import React, { useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface CaseStudy {
  id: string;
  category: 'ecommerce' | 'enterprise' | 'leadgen' | 'shopify';
  title: string;
  client: string;
  industry: string;
  badge: string;
  highlightNumber: string;
  highlightLabel: string;
  stats: { label: string; value: string }[];
  summary: string;
  challenge: string;
  strategy: string[];
  results: string[];
  image: string;
  tags: string[];
  liveUrl?: string;
}

export const PortfolioPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ecommerce' | 'enterprise' | 'leadgen' | 'shopify'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // UGC Video Play & Sound Handlers
  const [playingVideos, setPlayingVideos] = useState<{ [key: string]: boolean }>({});
  const [mutedVideos, setMutedVideos] = useState<{ [key: string]: boolean }>({
    'pf-ugc-1': true,
    'pf-ugc-2': true,
    'pf-ugc-3': true,
    'pf-ugc-4': true
  });

  const handleTogglePlay = (id: string) => {
    const vid = document.getElementById(id) as HTMLVideoElement | null;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPlayingVideos((prev) => ({ ...prev, [id]: true }));
    } else {
      vid.pause();
      setPlayingVideos((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleToggleMute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = document.getElementById(id) as HTMLVideoElement | null;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMutedVideos((prev) => ({ ...prev, [id]: vid.muted }));
  };

  const caseStudies: CaseStudy[] = [
    {
      id: 'ethnic-wear-scale',
      category: 'ecommerce',
      title: 'Scaling South Indian Ethnic Wear from ₹5.2L to ₹49.1L Monthly Revenue',
      client: 'Premium Silk & Ethnic Apparel',
      industry: 'D2C Fashion & Ethnic Wear',
      badge: '9.44x Peak ROAS',
      highlightNumber: '₹49.1L',
      highlightLabel: 'Monthly Revenue Achieved',
      stats: [
        { label: 'Revenue Growth', value: '844%' },
        { label: 'Blended ROAS', value: '3.82x - 9.44x' },
        { label: 'Orders Scaled', value: '3,800+ / mo' },
        { label: 'Customer CAC', value: '-38% Lower' }
      ],
      summary:
        'A traditional South Indian silk and ethnic wear brand struggled with stagnant sales and escalating customer acquisition costs on Meta. We completely revamped their full-funnel strategy, transitioning from generic single-image ads to high-converting user-generated storytelling and dynamic catalog retargeting.',
      challenge:
        'The brand was burning ad spend on broad audiences with static product photography that failed to convey fabric authenticity, drape, and premium craftsmanship. Checkout drop-offs were over 68% on mobile devices.',
      strategy: [
        'Creative Overhaul: Introduced authentic UGC videos spotlighting fabric textures, real customer unboxings, and quick styling tips.',
        'High-Intent Advantage+ Catalog Ads: Clustered top-selling silk collections into dynamic multi-card carousels matching customer browsing intent.',
        'Checkout Optimization: Streamlined Shopify checkout, integrated one-click COD verification, and reduced cart abandonment by 27%.'
      ],
      results: [
        'Scaled monthly run rate from ₹5.2 Lakhs to ₹49.1 Lakhs within 120 days.',
        'Maintained a healthy 3.82x blended ROAS even at high ad spend scale.',
        'Delivered over 3,800 monthly orders with a repeat purchase rate of 24%.'
      ],
      image: '/images/showcase/meta-campaign-1.jpg',
      tags: ['Meta Ads', 'Shopify CRO', 'Advantage+ Shopping', 'D2C Fashion']
    },
    {
      id: 'enterprise-greenhouse',
      category: 'enterprise',
      title: '$4.4M+ International Ad Account Management for Commercial Greenhouses',
      client: 'Commercial AgriTech & Greenhouse Manufacturer',
      industry: 'Global Commercial Agriculture & B2B Equipment',
      badge: '$4.4M+ Managed Spend',
      highlightNumber: '$4.4M+',
      highlightLabel: 'Global Ad Spend Deployed',
      stats: [
        { label: 'Target Markets', value: 'US, EU & Gulf' },
        { label: 'B2B Inquiries', value: '4,200+' },
        { label: 'Pipeline Value', value: '$28M+' },
        { label: 'Impression Share', value: '74%' }
      ],
      summary:
        'Managing high-ticket international B2B advertising demands absolute precision, negative keyword hygiene, and multi-touch attribution. Our leadership team engineered search and programmatic funnels targeting commercial growers across North America and Europe.',
      challenge:
        'High cost-per-click ($18 - $45 per click) in the commercial greenhouse niche required zero tolerance for irrelevant traffic and unqualified consumer hobbyists.',
      strategy: [
        'Granular Negative Keyword Matrices: Filtered out retail hobby searches and non-commercial inquiries.',
        'High-Intent Google Search: Dominated exact match bidding on commercial turnkey greenhouse installation terms.',
        'Account-Based LinkedIn & Display Retargeting: Nurtured enterprise decision-makers across engineering firms and agricultural investors.'
      ],
      results: [
        'Successfully managed over $4.4 Million in global ad spend with consistent profitability.',
        'Captured $28M+ in enterprise sales pipeline opportunities for commercial installations.',
        'Maintained a market-leading 74% search impression share on core commercial queries.'
      ],
      image: '/images/exp/exp-greenhouses-b.jpg',
      tags: ['Google Search Ads', 'B2B Enterprise', 'International Expansion', 'AgriTech']
    },
    {
      id: 'cgh-earth-hospitality',
      category: 'enterprise',
      title: 'Luxury Eco-Hospitality Direct Bookings: CGH Earth Heritage Resorts',
      client: 'CGH Earth Experiences',
      industry: 'Luxury Travel & Eco-Resorts',
      badge: '₹17.8L Direct Revenue',
      highlightNumber: '₹17.8L',
      highlightLabel: 'Direct Direct Bookings',
      stats: [
        { label: 'Direct Spend', value: '₹2.9 Lakhs' },
        { label: 'Direct Bookings', value: '₹17.8 Lakhs' },
        { label: 'Direct ROAS', value: '6.14x' },
        { label: 'OTA Commission Saved', value: '18% Avg' }
      ],
      summary:
        'Leading eco-resort group CGH Earth needed to reclaim direct high-margin reservations and decrease reliance on online travel agencies (OTAs) that charge steep commissions.',
      challenge:
        'Guests frequently researched properties on brand channels but finalized bookings on third-party aggregators due to perceived loyalty incentives.',
      strategy: [
        'Direct Booking Perk Highlighting: Communicated exclusive experiential perks (guided nature walks, complimentary wellness consultations) available solely on direct reservations.',
        'High-Intent Google Brand Protection: Prevented OTAs from poaching high-value branded search traffic.',
        'Visual Meta Storytelling: Showcased serene, authentic property experiences to affluent urban travellers.'
      ],
      results: [
        'Generated ₹17.8 Lakhs in direct high-value stays from ₹2.9 Lakhs ad spend (6.14x ROAS).',
        'Saved significant OTA commission fees on luxury multi-night stays.',
        'Increased direct mobile booking conversion rates by 41%.'
      ],
      image: '/images/exp/exp-cgh-meta-b.jpg',
      tags: ['Hospitality Marketing', 'Brand Protection', 'Google Ads', 'Luxury Tourism']
    },
    {
      id: 'phoenix-mall-launch',
      category: 'enterprise',
      title: 'Phoenix Mall of Asia: Flagship Retail Launch & High-Footfall Campaign',
      client: 'The Phoenix Mills Limited',
      industry: 'Premium Retail & Entertainment Hub',
      badge: '85,000+ Footfall Driven',
      highlightNumber: '85,000+',
      highlightLabel: 'Attributed Mall Footfalls',
      stats: [
        { label: 'Total Reach', value: '1.4M+ Shoppers' },
        { label: 'Brand Lift', value: '+46%' },
        { label: 'Store Visit Rate', value: '6.2%' },
        { label: 'Cost Per Visit', value: '₹4.80' }
      ],
      summary:
        'For the monumental launch of Bangalore’s largest luxury shopping destination, Phoenix Mall of Asia, Go Ads Live executed a hyper-localized multi-channel awareness and visit-intent campaign.',
      challenge:
        'Driving foot traffic across 15+ sub-localities in Bangalore with high commuter friction, requiring urgent and compelling experiential reasons to visit.',
      strategy: [
        'Hyper-Local Geo-Radius Fencing: Deployed targeted video ads within 5km, 10km, and 15km radii highlighting luxury international brand debuts and gourmet dining.',
        'Google Performance Max for Store Goals: Optimized local inventory feeds and directional map searches.',
        'Weekend Event Promotions: Deployed dynamic countdown creative for launch concerts and pop-up events.'
      ],
      results: [
        'Generated over 85,000 attributed shopper visits during the launch activation period.',
        'Achieved reach of over 1.4 Million targeted high-income residents in Bangalore North.',
        'Delivered an ultra-efficient ₹4.80 average cost per store visit.'
      ],
      image: '/images/exp/exp-google-phoenix.jpg',
      tags: ['Local Campaigns', 'Retail Marketing', 'PMax Store Goals', 'Omnichannel']
    },
    {
      id: 'cicerai-legal-tech',
      category: 'leadgen',
      title: 'B2B LegalTech SaaS: Slashing Cost-Per-Acquisition by 68%',
      client: 'Cicerai AI Legal Platform',
      industry: 'B2B Software & Legal Tech',
      badge: '68% CPL Reduction',
      highlightNumber: '₹185',
      highlightLabel: 'Cost Per Qualified Trial',
      stats: [
        { label: 'CPL Reduction', value: '-68%' },
        { label: 'Qualified Demos', value: '640+' },
        { label: 'Trial-to-Paid', value: '22%' },
        { label: 'Pipeline Total', value: '₹1.2Cr+' }
      ],
      summary:
        'An AI-powered legal document review software struggled with expensive, tire-kicker leads on Google Ads. We restructured their entire qualification funnel to capture practicing corporate attorneys and legal teams.',
      challenge:
        'Standard B2B lead forms collected law student registrations rather than corporate counsel with purchasing authority.',
      strategy: [
        'Multi-Step Qualifying Funnels: Implemented dynamic intake forms asking firm size and current document management workflow.',
        'Competitor Conquesting & High-Intent Search: Targeted alternative keywords for legacy legal software platforms.',
        'Case Study Retargeting: Nurtured demo viewers with video testimonials from managing partners.'
      ],
      results: [
        'Cut cost per qualified demo signup from ₹580 down to ₹185 (68% savings).',
        'Delivered 640+ qualified corporate trials with a 22% trial-to-paid conversion rate.',
        'Built a predictable enterprise sales pipeline of ₹1.2 Crore.'
      ],
      image: '/images/showcase/google-campaign-1.png',
      tags: ['B2B SaaS', 'Lead Generation', 'Google Search', 'High-Ticket Funnels']
    },
    {
      id: 'whatsapp-lead-funnel',
      category: 'leadgen',
      title: 'High-Ticket B2B & Wholesale: 850+ Direct WhatsApp Inquiries at Scale',
      client: 'Hastkala Artisan Wholesalers',
      industry: 'B2B Manufacturing & Wholesale Exports',
      badge: '42% Deal Closure Rate',
      highlightNumber: '850+',
      highlightLabel: 'B2B Buyer Leads Generated',
      stats: [
        { label: 'Cost Per Chat', value: '₹28' },
        { label: 'Closure Rate', value: '42%' },
        { label: 'Export Orders', value: '120+' },
        { label: 'Bulk Pipeline', value: '₹45L+' }
      ],
      summary:
        'Hastkala required bulk catalog inquiries from boutique owners and international retailers. We engineered direct Click-to-WhatsApp ad funnels with automated qualification bots.',
      challenge:
        'Standard website forms had low response rates as Indian wholesale buyers prefer immediate conversation and catalog exchanges on WhatsApp.',
      strategy: [
        'Click-to-WhatsApp Ads on Meta: Routed prospect clicks straight into WhatsApp with pre-filled catalog requests.',
        'Automated Welcome & Catalog Bot: Instantly shared the latest wholesale PDF collection and MOQ details.',
        'Priority Sales Routing: Handed qualified buyers ordering over ₹50,000 directly to senior account managers.'
      ],
      results: [
        'Delivered 850+ direct WhatsApp business conversations at an average cost of ₹28.',
        'Closed 120+ bulk export and domestic retail orders totaling ₹45 Lakhs+.',
        'Generated a 42% deal closure rate on qualified conversations.'
      ],
      image: '/images/showcase/meta-campaign-4.jpg',
      tags: ['Click-to-WhatsApp', 'B2B Lead Gen', 'Catalog Ads', 'Automations']
    },
    {
      id: 'shopify-store-the-panna-shop',
      category: 'shopify',
      title: 'The Panna Shop: Bespoke High-Speed Luxury Jewelry Shopify Store',
      client: 'The Panna Shop',
      industry: 'Fine Jewelry & Luxury Accessories',
      badge: '98 Mobile Speed Score',
      highlightNumber: '3.4x',
      highlightLabel: 'Conversion Rate Increase',
      stats: [
        { label: 'Page Speed', value: '98/100' },
        { label: 'Add-to-Cart', value: '+48%' },
        { label: 'Bounce Rate', value: '-35%' },
        { label: 'Session Time', value: '3m 42s' }
      ],
      summary:
        'High-ticket gemstone and silver jewelry requires unmatched visual elegance and frictionless mobile checkout. Go Ads Live designed and developed a bespoke Shopify Plus storefront optimized for luxury trust markers and lightning-fast load times.',
      challenge:
        'The existing store suffered from 6-second mobile load times, broken variant selectors, and poor image zoom capabilities that undermined customer trust in authentic gemstones.',
      strategy: [
        'Custom Liquid Architecture: Stripped bloated third-party apps and built native high-resolution zoom and metal/stone variant selectors.',
        'Trust & Authenticity Modules: Integrated hallmark certificates, video product reviews, and secure insured shipping badges right above the buy button.',
        'Frictionless COD & Prepaid Checkout: Added address auto-completion and WhatsApp order confirmation.'
      ],
      results: [
        'Increased mobile conversion rate by 3.4x within the first 60 days of launch.',
        'Achieved a 98/100 Google Lighthouse performance score on mobile devices.',
        'Reduced cart abandonment by 35% with transparent shipping and guarantee modules.'
      ],
      image: '/images/showcase/google-campaign-2.png',
      tags: ['Shopify Store Build', 'Custom Liquid', 'Luxury Jewelry', 'CRO Optimization'],
      liveUrl: 'https://thepannashop.com'
    },
    {
      id: 'shopify-store-saroj-jain',
      category: 'shopify',
      title: 'Saroj Jain Couture: Bespoke Bridal & Festive Wear Digital Flagship',
      client: 'Saroj Jain Couture',
      industry: 'High-End Bridal Couture & Pret',
      badge: 'Bespoke UI/UX',
      highlightNumber: '+185%',
      highlightLabel: 'Direct Online Inquiries',
      stats: [
        { label: 'Load Speed', value: '1.2s' },
        { label: 'Consultations', value: '240+ / mo' },
        { label: 'Intl Orders', value: '38%' },
        { label: 'Client Rating', value: '4.9/5' }
      ],
      summary:
        'A prestigious designer atelier required a digital flagship that replicated the warmth and luxury of their physical studio experience. We developed an omnichannel bridal appointment and ready-to-ship couture portal.',
      challenge:
        'High average order values (₹40,000 - ₹2,50,000) meant customers required personalized virtual consultation booking alongside direct ecommerce capabilities.',
      strategy: [
        'Dual-Track UX: Designed parallel paths for instant ready-to-wear checkout and bespoke bridal video appointments.',
        'Multi-Currency & Global Shipping: Integrated localized pricing in USD, GBP, AED, and EUR for global diaspora buyers.',
        'Visual Fabric Zoom: Built high-framerate video preview modules showing intricate hand-embroidery and zardozi detailing.'
      ],
      results: [
        'Drove a 185% increase in online bridal consultation bookings.',
        'Expanded international direct orders to 38% of total brand sales.',
        'Delivered 1.2s instant page transitions with clean responsive layouts.'
      ],
      image: '/images/showcase/google-campaign-3.png',
      tags: ['Couture Fashion', 'Shopify Development', 'Global Currencies', 'Appointment Booking'],
      liveUrl: 'https://sarojjain.com'
    }
  ];

  const quickWins = [
    {
      brand: 'Pink Cactii',
      category: 'Fast Fashion & Apparel',
      metric: '10.72x',
      metricDesc: 'Peak Account ROAS',
      trend: '+340% YoY',
      channel: 'Meta Advantage+',
      channelIcon: 'fa-brands fa-meta',
      channelLogos: ['/images/channels/meta-icon.png'],
      result: '₹14.2L generated in 30 days via viral trend Reels & high-converting product catalog ad sets.',
      icon: 'fa-solid fa-shirt',
      badgeBg: 'bg-rose-50 text-rose-600 border border-rose-200/80',
      logo: '/images/logos/pink-cactus.png'
    },
    {
      brand: 'La Pink Skin Care',
      category: 'Organic Beauty & Wellness',
      metric: '10.50x',
      metricDesc: 'Campaign ROAS',
      trend: '-34% CAC',
      channel: 'Meta & Google Ads',
      channelIcon: 'fa-solid fa-chart-line',
      channelLogos: ['/images/channels/meta-icon.png', '/images/channels/google-icon.svg'],
      result: 'Scaled micro-influencer UGC routine video hooks with 34% lower customer acquisition costs.',
      icon: 'fa-solid fa-spray-can-sparkles',
      badgeBg: 'bg-purple-50 text-purple-600 border border-purple-200/80',
      logo: '/images/logos/la-pink.png'
    },
    {
      brand: 'Omvai Luxury',
      category: 'Pure Cashmere & Pashmina',
      metric: '+266%',
      metricDesc: 'YoY Revenue Surge',
      trend: '₹35K AOV',
      channel: 'Google High-Intent Search',
      channelIcon: 'fa-brands fa-google',
      channelLogos: ['/images/channels/google-icon.svg'],
      result: 'Engineered high-ticket gift & bespoke catalog campaigns for US, UK, and European high-net-worth buyers.',
      icon: 'fa-solid fa-gem',
      badgeBg: 'bg-amber-50 text-amber-600 border border-amber-200/80',
      logo: '/images/logos/omvai-luxury.png'
    },
    {
      brand: 'Homsy Living',
      category: 'Home Decor & Furnishings',
      metric: '4.15x',
      metricDesc: 'Blended Festive ROAS',
      trend: '₹18.5L GMV',
      channel: 'Meta Dynamic Catalog',
      channelIcon: 'fa-brands fa-meta',
      channelLogos: ['/images/channels/meta-icon.png'],
      result: 'Generated ₹18.5L in seasonal sales utilizing dynamic room-inspiration carousels and checkout retargeting.',
      icon: 'fa-solid fa-couch',
      badgeBg: 'bg-indigo-50 text-indigo-600 border border-indigo-200/80',
      logo: '/images/logos/homsy-living.png'
    },
    {
      brand: 'Aishwaryam Oils',
      category: 'Cold-Pressed Health FMCG',
      metric: '₹77 Lakhs+',
      metricDesc: 'Total Direct Revenue',
      trend: '38% Repeat Rate',
      channel: 'Shopify Plus & Meta',
      channelIcon: 'fa-brands fa-shopify',
      channelLogos: ['/images/channels/shopify-icon.png', '/images/channels/meta-icon.png'],
      result: 'Built high-converting subscription & wellness bundle retention funnels with recurring repeat orders.',
      icon: 'fa-solid fa-bottle-droplet',
      badgeBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200/80',
      logo: '/images/logos/aishwaryam-oils.png'
    },
    {
      brand: 'Kalkandu Singapore',
      category: 'Cross-Border Specialty Foods',
      metric: '3.88x',
      metricDesc: 'International ROAS',
      trend: '+190% Scaling',
      channel: 'Cross-Border Meta Ads',
      channelIcon: 'fa-solid fa-globe',
      channelLogos: ['/images/channels/meta-icon.png'],
      result: 'Scaled localized SGD checkout funnels across Singapore and Malaysia with zero currency friction.',
      icon: 'fa-solid fa-globe',
      badgeBg: 'bg-blue-50 text-blue-600 border border-blue-200/80',
      logo: '/images/logos/kalkandu-singapore.png'
    }
  ];

  const clientLogos = [
    { name: 'Aastra Aesthetic', src: '/images/client-logos/aastra_aesthetic.png' },
    { name: 'Aura By Pranvi', src: '/images/client-logos/aura_by_pranvi.png' },
    { name: 'Bengal Ice', src: '/images/client-logos/bengal_ice.png' },
    { name: 'Eri Clinic', src: '/images/client-logos/eri_clinic.png' },
    { name: 'HS Fashion', src: '/images/client-logos/hs_logo.png' },
    { name: 'Koyel Studio', src: '/images/client-logos/koyel_logo.png' },
    { name: 'Naat Mustafa', src: '/images/client-logos/naat_mustafa.png' },
    { name: 'Protein DXB', src: '/images/client-logos/protein_dxb.png' },
    { name: 'Shree Balaji', src: '/images/client-logos/shree_balaji.png' },
    { name: 'Social Night', src: '/images/client-logos/social_night.png' },
    { name: 'SV Events', src: '/images/client-logos/sv_events.png' },
    { name: 'The Auto Aura', src: '/images/client-logos/the_auto_aura.png' },
    { name: 'Trade Pulse', src: '/images/client-logos/trade_pulse.png' },
    { name: 'Vibes Couture', src: '/images/client-logos/vibes.png' }
  ];

  const faqs = [
    {
      q: 'How quickly can we expect to see tangible results after onboarding?',
      a: 'During our first 7 to 10 days, we conduct a deep-dive technical audit of your ad accounts, pixel data, tracking events, and landing page conversions. We test initial rapid-learning campaigns within the second week. Most ecommerce clients begin witnessing improved ROAS and stabilized customer acquisition costs within the first 14 to 21 days.'
    },
    {
      q: 'What is your creative strategy for Meta and Google Ads?',
      a: 'Creative is the new targeting. We do not rely on static stock graphics. We craft high-converting short-form video hooks, customer reviews, unboxings, comparison charts, and problem-solution angles. We test dozens of ad variants weekly to discover breakout winners, then scale those winners with Advantage+ Shopping campaigns and Performance Max.'
    },
    {
      q: 'Do you work with startups, or only established brands?',
      a: 'We work with high-potential emerging startups as well as established multi-crore enterprises. The primary criterion is product-market fit and operational readiness (inventory, fast dispatch, and customer support). If you have a solid product and ambitious growth goals, we have the battle-tested roadmap to scale your revenue.'
    },
    {
      q: 'How do you navigate privacy and attribution post-iOS 14?',
      a: 'We implement robust server-side tracking (Meta Conversions API via Cloud CAPI / Stape) alongside Google Analytics 4, UTM tracking parameters, and blended MER (Marketing Efficiency Ratio). This ensures zero lost conversion data, improved ad delivery algorithms, and accurate financial attribution.'
    },
    {
      q: 'Can Go Ads Live build or redesign our Shopify website?',
      a: 'Yes! Beyond performance ad management, our in-house engineering team crafts bespoke, high-converting Shopify websites built on custom Liquid code. We focus on sub-2-second mobile load speeds, intuitive UX, one-click checkout, and conversion rate optimization (CRO) modules proven to lift sales.'
    },
    {
      q: 'What monthly ad budget is recommended to begin?',
      a: 'For performance marketing retainer partnerships, we generally recommend a minimum monthly ad spend of ₹50,000 to ₹1,00,000. This provides the ad algorithms sufficient daily conversion volume to optimize quickly and deliver statistically meaningful scaling results.'
    }
  ];

  const filteredCaseStudies =
    activeFilter === 'all'
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-[#FAB20A]/30 selection:text-slate-900">
      <Header />

      {/* HERO SECTION */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden bg-[#070514] text-white border-b border-white/10">
        {/* Background Dashboard Image with High-Tech Overlays */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/images/portfolio-hero-bg.jpg"
            alt="Performance Analytics & AI Dashboard"
            className="w-full h-full object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B081E]/90 via-[#070514]/80 to-[#070514]" />
          <div className="absolute inset-0 bg-radial-[at_center_center] from-transparent via-[#070514]/50 to-[#070514]" />
          {/* Ambient background glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-600/20 blur-[140px] rounded-full pointer-events-none" />
          <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-amber-500/15 blur-[120px] rounded-full pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge with Real Corporate Icon */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#FAB20A] text-xs sm:text-sm font-semibold mb-6 shadow-sm">
              <i className="fa-solid fa-award text-[#FAB20A] text-sm"></i>
              <span className="tracking-wide">VERIFIED CASE STUDIES &amp; REAL PERFORMANCE METRICS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Digital Marketing Portfolio &amp;{' '}
              <span className="bg-gradient-to-r from-amber-400 via-[#FAB20A] to-amber-300 bg-clip-text text-transparent">
                Proven Case Studies
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
              Explore Go Ads Live's digital marketing portfolio and marketing campaign examples. Discover verified <a href="/services/meta-ads" className="text-amber-400 font-semibold hover:underline">Meta ads campaign results</a>, high-intent <a href="/services/google-ads" className="text-amber-400 font-semibold hover:underline">Google Ads campaign projects</a>, organic <a href="/services/seo-services" className="text-amber-400 font-semibold hover:underline">SEO project portfolio</a> wins, and conversion-first <a href="/services/website-development" className="text-amber-400 font-semibold hover:underline">website development portfolio</a> builds.
            </p>

            {/* Quick CTA buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#case-studies-grid"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all transform hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-chart-pie text-base"></i>
                <span>View All Case Studies</span>
              </a>
              <a
                href="https://wa.me/917439469915?text=Hi%20GoAdsLive%20Team,%20I%20am%20interested%20in%20scaling%20my%20business%20and%20would%20like%20a%20free%20growth%20audit."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <img src="/images/whatsapp-official.webp" alt="WhatsApp" className="w-5 h-5 object-contain" />
                <span>Request Free Growth Audit</span>
              </a>
            </div>
          </div>

          {/* KEY PERFORMANCE STATS BAR */}
          <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-[#0B081E]/85 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/15 shadow-2xl text-white">
            {/* Stat 1 */}
            <div className="text-center p-3 sm:p-4 group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-[#f5a623] border border-amber-500/30 flex items-center justify-center text-xl mx-auto mb-3 group-hover:scale-105 transition-transform">
                <i className="fa-solid fa-arrow-trend-up"></i>
              </div>
              <div className="text-2xl sm:text-4xl font-extrabold text-[#f5a623] mb-1">
                ₹3Cr+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200">
                Direct Revenue Scaled
              </div>
              <div className="text-[11px] text-slate-400 mt-1 hidden sm:block">
                For D2C &amp; eCommerce clients
              </div>
            </div>

            {/* Stat 2 */}
            <div className="text-center p-3 sm:p-4 border-l border-white/10 group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-[#FAB20A] border border-amber-500/30 flex items-center justify-center text-xl mx-auto mb-3 group-hover:scale-105 transition-transform">
                <i className="fa-solid fa-bag-shopping"></i>
              </div>
              <div className="text-2xl sm:text-4xl font-extrabold text-[#FAB20A] mb-1">
                7,500+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200">
                eCommerce Orders
              </div>
              <div className="text-[11px] text-slate-400 mt-1 hidden sm:block">
                Delivered with low return rates
              </div>
            </div>

            {/* Stat 3 */}
            <div className="text-center p-3 sm:p-4 border-l border-white/10 group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-[#f5a623] border border-amber-500/30 flex items-center justify-center text-xl mx-auto mb-3 group-hover:scale-105 transition-transform">
                <i className="fa-solid fa-bullseye"></i>
              </div>
              <div className="text-2xl sm:text-4xl font-extrabold text-[#f5a623] mb-1">
                9.44x
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200">
                Peak Account ROAS
              </div>
              <div className="text-[11px] text-slate-400 mt-1 hidden sm:block">
                Across Meta &amp; Google Ads
              </div>
            </div>

            {/* Stat 4 */}
            <div className="text-center p-3 sm:p-4 border-l border-white/10 group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-[#FAB20A] border border-amber-500/30 flex items-center justify-center text-xl mx-auto mb-3 group-hover:scale-105 transition-transform">
                <i className="fa-solid fa-handshake"></i>
              </div>
              <div className="text-2xl sm:text-4xl font-extrabold text-[#FAB20A] mb-1">
                70+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200">
                Growing Brands
              </div>
              <div className="text-[11px] text-slate-400 mt-1 hidden sm:block">
                Trusted across India &amp; Global
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK WINS CAROUSEL / HIGHLIGHT GRID */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f5a623] bg-purple-50 px-3.5 py-1.5 rounded-full border border-purple-200/80 shadow-sm">
                <i className="fa-solid fa-bolt text-[#FAB20A]"></i>
                Performance Highlights
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2.5 tracking-tight">
                Snapshots of Profitable Scaling
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mt-3 md:mt-0 leading-relaxed">
              Real verified metric snapshots from live ad accounts. We prioritize unit economics, net margin, and repeatable customer acquisition.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {quickWins.map((win, idx) => (
              <div
                key={idx}
                className="group relative bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 hover:border-purple-300 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle top accent bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#f5a623]/0 group-hover:via-[#f5a623] to-transparent transition-all duration-500" />

                <div>
                  {/* Top Bar: Brand, Category & Live Status */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg overflow-hidden ${win.logo ? 'bg-white p-1 border border-slate-200/90' : win.badgeBg} shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0`}>
                        {win.logo ? (
                          <img src={win.logo} alt={win.brand} className="w-full h-full object-contain" />
                        ) : (
                          <i className={win.icon}></i>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#f5a623] transition-colors leading-tight">
                            {win.brand}
                          </h3>
                          <i className="fa-solid fa-circle-check text-[#f5a623] text-xs shrink-0" title="Verified Growth Client"></i>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500 block mt-0.5">
                          {win.category}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/80 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Verified
                    </span>
                  </div>

                  {/* SaaS Dashboard Metric Widget */}
                  <div className="my-4 p-4 rounded-xl bg-[#FAF9FF] border border-purple-100/70 group-hover:border-purple-200 group-hover:bg-purple-50/30 transition-all duration-300 shadow-inner">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {win.metricDesc}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-md border border-emerald-200/60">
                        <i className="fa-solid fa-arrow-trend-up text-[10px]"></i>
                        {win.trend}
                      </span>
                    </div>

                    <div className="text-3xl sm:text-4xl font-black text-[#f5a623] tracking-tight">
                      {win.metric}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-purple-100/80 flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1.5 text-slate-700 font-semibold">
                        {(win as any).channelLogos && (win as any).channelLogos.length > 0 ? (
                          <span className="inline-flex items-center gap-1.5 shrink-0">
                            {(win as any).channelLogos.map((cLogo: string, cIdx: number) => (
                              <img
                                key={cIdx}
                                src={cLogo}
                                alt="channel logo"
                                className="h-3.5 w-auto max-w-[20px] object-contain shrink-0"
                              />
                            ))}
                          </span>
                        ) : (
                          <i className={`${win.channelIcon} text-[#f5a623] text-xs`}></i>
                        )}
                        <span>{win.channel}</span>
                      </span>
                      <span className="font-semibold text-slate-400 text-[10px] uppercase tracking-wider">
                        Live Tracking
                      </span>
                    </div>
                  </div>

                  {/* Execution Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {win.result}
                  </p>
                </div>

                {/* Bottom Card Footer */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Growth Outcome
                  </span>
                  <a
                    href="#case-studies-grid"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#f5a623] hover:text-purple-700 transition-colors group/link"
                  >
                    <span>View In Case Studies</span>
                    <i className="fa-solid fa-arrow-right text-[9px] group-hover/link:translate-x-0.5 transition-transform"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FILTER & IN-DEPTH CASE STUDIES SECTION */}
      <section id="case-studies-grid" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#f5a623] bg-purple-50 px-4 py-2 rounded-full border border-purple-200">
              <i className="fa-solid fa-trophy text-[#FAB20A]"></i>
              In-Depth Breakdowns
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 mb-4 tracking-tight">
              Featured Growth Case Studies
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Filter by industry and channel to see the exact strategies, creative playbooks,
              and outcomes we executed for our partner brands.
            </p>

            {/* Filter Tabs with Real Clean Corporate Icons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
              {[
                { id: 'all', label: 'All Case Studies', icon: 'fa-solid fa-layer-group' },
                { id: 'ecommerce', label: 'D2C & eCommerce', icon: 'fa-solid fa-cart-shopping' },
                { id: 'enterprise', label: 'Enterprise & Global', icon: 'fa-solid fa-globe' },
                { id: 'leadgen', label: 'B2B & Lead Gen', icon: 'fa-solid fa-user-tie' },
                { id: 'shopify', label: 'Shopify Store Builds', icon: 'fa-brands fa-shopify' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold transition-all duration-200 ${activeFilter === tab.id
                    ? 'bg-[#f5a623] text-white shadow-md shadow-purple-600/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                >
                  <i className={tab.icon}></i>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Case Studies List */}
          <div className="space-y-10 sm:space-y-12">
            {filteredCaseStudies.map((cs) => (
              <div
                key={cs.id}
                className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-[0_10px_35px_-10px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_45px_-10px_rgba(114,0,251,0.10)] transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                  {/* Left Column: Visual proof / Image */}
                  <div className="lg:col-span-5 relative bg-gradient-to-tr from-slate-900 to-purple-950 p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay" />

                    {/* Top tags */}
                    <div className="relative z-10 flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FAB20A] text-slate-950 shadow-sm">
                        <i className="fa-solid fa-trophy text-[11px]"></i>
                        <span>{cs.badge}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-md">
                        <i className="fa-solid fa-tag text-[10px] text-white/80"></i>
                        <span>{cs.industry}</span>
                      </span>
                    </div>

                    {/* Screenshot card display with browser mockup */}
                    <div className="relative z-10 my-auto py-2 flex-1 flex flex-col justify-center">
                      <div className="rounded-xl overflow-hidden border border-white/20 shadow-2xl bg-slate-950 group/img">
                        <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 border-b border-white/10 flex items-center justify-between text-[10px] text-slate-300">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-red-400/80 inline-block"></span>
                            <span className="w-2 h-2 rounded-full bg-amber-400/80 inline-block"></span>
                            <span className="w-2 h-2 rounded-full bg-emerald-400/80 inline-block"></span>
                            <span className="font-mono text-[10px] text-slate-300 ml-1">Live Ad Account Proof</span>
                          </div>
                          <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            Verified
                          </span>
                        </div>
                        <a
                          href={cs.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block relative overflow-hidden group"
                        >
                          <img
                            src={cs.image}
                            alt={`${cs.client} case study results`}
                            className="w-full h-auto max-h-[320px] object-cover object-top hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs text-white font-bold backdrop-blur-[2px]">
                            <i className="fa-solid fa-expand text-xs"></i>
                            <span>Click to Enlarge Proof</span>
                          </div>
                        </a>
                      </div>
                    </div>

                    {/* Highlight Box */}
                    <div className="relative z-10 mt-3 p-3.5 sm:p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-white">
                      <div className="text-xs uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
                        <i className="fa-solid fa-circle-check text-xs"></i>
                        <span>{cs.highlightLabel}</span>
                      </div>
                      <div className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                        {cs.highlightNumber}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Case study details */}
                  <div className="lg:col-span-7 p-5 sm:p-7 md:p-8 flex flex-col justify-between">
                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        {cs.tags.map((t, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-md border border-purple-100"
                          >
                            <span className="text-[11px] text-purple-400">#</span>
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2 leading-snug">
                        {cs.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                        {cs.summary}
                      </p>

                      {/* 4 Stat Boxes with clean compact styling */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                        {cs.stats.map((s, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-50/70 p-2.5 sm:p-3 rounded-xl border border-slate-200 text-center shadow-sm hover:border-purple-200 transition-colors"
                          >
                            <div className="text-base sm:text-lg md:text-xl font-black text-[#f5a623]">
                              {s.value}
                            </div>
                            <div className="text-[11px] sm:text-xs text-slate-600 font-semibold mt-0.5">
                              {s.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Strategy Execution Points - COMPACT & CLEAN */}
                      <div className="space-y-3 mb-4">
                        {/* Core Challenge Box */}
                        <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 shadow-sm">
                          <div className="flex items-center gap-2.5 mb-1.5">
                            <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden p-1 shadow-xs">
                              <img src="/images/icons/audit-challenge.jpg" alt="Audit & Challenge" className="w-full h-full object-contain mix-blend-multiply" />
                            </div>
                            <div>
                              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900 block leading-tight">
                                Core Challenge &amp; Problem
                              </span>
                              <span className="text-[11px] text-slate-500 font-medium">Bottlenecks identified during ad account audit</span>
                            </div>
                          </div>
                          <p className="text-xs sm:text-[13px] text-slate-700 leading-normal pl-0.5">
                            {cs.challenge}
                          </p>
                        </div>

                        {/* What We Implemented Box */}
                        <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 shadow-sm">
                          <div className="flex items-center gap-2.5 mb-2">
                            <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden p-1 shadow-xs">
                              <img src="/images/icons/implementation-sync.png" alt="What We Implemented" className="w-full h-full object-contain" />
                            </div>
                            <div>
                              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900 block leading-tight">
                                What We Implemented &amp; Executed
                              </span>
                              <span className="text-[11px] text-slate-500 font-medium">High-converting strategic full-funnel roadmap</span>
                            </div>
                          </div>
                          <ul className="space-y-2 pl-0.5">
                            {cs.strategy.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-snug">
                                <i className="fa-solid fa-circle-check text-emerald-500 text-xs shrink-0 mt-0.5"></i>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA / Action */}
                    <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-700 font-semibold">
                        <i className="fa-solid fa-shield-halved text-emerald-600 text-sm"></i>
                        <span>Verified Account Metric Proof</span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {cs.liveUrl && (
                          <a
                            href={cs.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all border border-slate-200"
                          >
                            <i className="fa-brands fa-shopify text-emerald-600 text-sm"></i>
                            <span>Visit Live Store</span>
                            <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-slate-400"></i>
                          </a>
                        )}

                        <a
                          href="https://wa.me/917439469915?text=Hi%20GoAdsLive,%20I%20am%20interested%20in%20results%20similar%20to%20your%20case%20study:%20"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn form-opn w-inline-block inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B081E] hover:bg-purple-950 text-white text-xs font-bold transition-all duration-200 border border-purple-900/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 no-underline"
                        >
                          <div className="html-embed-5 w-embed w-3.5 h-3.5 flex items-center justify-center shrink-0">
                            <img src="/images/whatsapp-official.webp" alt="WhatsApp" className="w-full h-full object-contain" />
                          </div>
                          <p className="p1 m-0 p-0 text-white font-bold leading-none text-xs">Get Similar Results</p>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* START: UGC VIDEO CREATIVES & CUSTOM STOREFRONT BUILDS SHOWCASE */}
          <div className="omnichannel-showcase-wrapper mt-20 text-left">
            {/* SECTION TOPIC HEADER & DESCRIPTION */}
            <div className="text-center max-w-3xl mx-auto mb-12 pt-8 border-t border-slate-200">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                  <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                  <path d="M5 3v4" />
                  <path d="M19 17v4" />
                  <path d="M3 5h4" />
                  <path d="M17 19h4" />
                </svg>
                <span>Omnichannel Creative &amp; Technical Execution</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight leading-tight">
                High-Converting UGC Videos &amp; Sub-Second Custom Storefronts
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Scaling modern brands requires high-performing ad creatives and conversion-optimized websites. Explore how our in-house UGC creators and frontend engineering drive profitable ROAS.
              </p>
            </div>

            {/* 1. UGC VIDEO CREATIVES */}
            <div className="ugc-showcase-block mb-12">
              <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-3.5 mb-6 gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-600 inline-block"></span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      UGC Video Creatives (Interactive Playable Videos)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 pl-4">
                    Authentic, mobile-first video ads engineered with iterative hook testing, direct-response script formulas, and creator pacing.
                  </p>
                </div>
                <a
                  href="/services"
                  className="text-xs sm:text-sm font-bold text-purple-600 hover:text-purple-700 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Explore UGC Video Services</span>
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* UGC 1: Lasya Care */}
                <div className="ugc-video-card rounded-[20px] overflow-hidden bg-[#0f172a] border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex flex-col justify-between">
                  <div
                    className="relative w-full aspect-[9/16] bg-black overflow-hidden cursor-pointer"
                    onClick={() => handleTogglePlay('pf-ugc-1')}
                  >
                    <video
                      id="pf-ugc-1"
                      loop
                      playsInline
                      preload="metadata"
                      poster="/Videos/showcase/lasya-care.webp"
                      src="/Videos/showcase/lasya-care.mp4"
                      className="w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                      <span className="bg-black/65 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        BEAUTY &amp; SKINCARE
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                    </div>

                    <div
                      className={`ugc-play-btn absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#f5a623]/95 text-white flex items-center justify-center shadow-lg pointer-events-none transition-all duration-200 ${
                        playingVideos['pf-ugc-1'] ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                      }`}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleToggleMute('pf-ugc-1', e)}
                      className="ugc-audio-btn absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center cursor-pointer z-20 hover:scale-105 transition-transform"
                      title="Toggle Sound"
                    >
                      {mutedVideos['pf-ugc-1'] !== false ? (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                          <line x1="23" y1="9" x2="17" y2="15"></line>
                          <line x1="17" y1="9" x2="23" y2="15"></line>
                        </svg>
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      )}
                    </button>

                    <div className="absolute bottom-3 left-3.5 right-12 text-left pointer-events-none z-10">
                      <div className="text-xs font-bold text-white leading-tight drop-shadow">Lasya Care · Skincare D2C</div>
                      <div className="text-[11.5px] font-extrabold text-[#f5a623] drop-shadow mt-0.5">4.8X Blended ROAS</div>
                    </div>
                  </div>

                  <div className="p-3.5 sm:px-4 bg-white border-t border-slate-100 text-left">
                    <p className="text-xs text-slate-600 m-0 leading-normal font-medium">3 High-Converting Hooks Tested</p>
                  </div>
                </div>

                {/* UGC 2: Gear Bags */}
                <div className="ugc-video-card rounded-[20px] overflow-hidden bg-[#0f172a] border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex flex-col justify-between">
                  <div
                    className="relative w-full aspect-[9/16] bg-black overflow-hidden cursor-pointer"
                    onClick={() => handleTogglePlay('pf-ugc-2')}
                  >
                    <video
                      id="pf-ugc-2"
                      loop
                      playsInline
                      preload="metadata"
                      poster="/Videos/showcase/gear-bags.webp"
                      src="/Videos/showcase/gear-bags.mp4"
                      className="w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                      <span className="bg-black/65 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        E-COMMERCE D2C
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                    </div>

                    <div
                      className={`ugc-play-btn absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#f5a623]/95 text-white flex items-center justify-center shadow-lg pointer-events-none transition-all duration-200 ${
                        playingVideos['pf-ugc-2'] ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                      }`}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleToggleMute('pf-ugc-2', e)}
                      className="ugc-audio-btn absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center cursor-pointer z-20 hover:scale-105 transition-transform"
                      title="Toggle Sound"
                    >
                      {mutedVideos['pf-ugc-2'] !== false ? (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                          <line x1="23" y1="9" x2="17" y2="15"></line>
                          <line x1="17" y1="9" x2="23" y2="15"></line>
                        </svg>
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      )}
                    </button>

                    <div className="absolute bottom-3 left-3.5 right-12 text-left pointer-events-none z-10">
                      <div className="text-xs font-bold text-white leading-tight drop-shadow">Gear Bags - Lifestyle &amp; Travel</div>
                      <div className="text-[11.5px] font-extrabold text-[#f5a623] drop-shadow mt-0.5">5.2X Meta ROAS</div>
                    </div>
                  </div>

                  <div className="p-3.5 sm:px-4 bg-white border-t border-slate-100 text-left">
                    <p className="text-xs text-slate-600 m-0 leading-normal font-medium">Unboxing &amp; Durability Showcase</p>
                  </div>
                </div>

                {/* UGC 3: Care One */}
                <div className="ugc-video-card rounded-[20px] overflow-hidden bg-[#0f172a] border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex flex-col justify-between">
                  <div
                    className="relative w-full aspect-[9/16] bg-black overflow-hidden cursor-pointer"
                    onClick={() => handleTogglePlay('pf-ugc-3')}
                  >
                    <video
                      id="pf-ugc-3"
                      loop
                      playsInline
                      preload="metadata"
                      poster="/Videos/showcase/care-one.webp"
                      src="/Videos/showcase/care-one.mp4"
                      className="w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                      <span className="bg-black/65 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        NUTRACEUTICALS
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                    </div>

                    <div
                      className={`ugc-play-btn absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#f5a623]/95 text-white flex items-center justify-center shadow-lg pointer-events-none transition-all duration-200 ${
                        playingVideos['pf-ugc-3'] ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                      }`}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleToggleMute('pf-ugc-3', e)}
                      className="ugc-audio-btn absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center cursor-pointer z-20 hover:scale-105 transition-transform"
                      title="Toggle Sound"
                    >
                      {mutedVideos['pf-ugc-3'] !== false ? (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                          <line x1="23" y1="9" x2="17" y2="15"></line>
                          <line x1="17" y1="9" x2="23" y2="15"></line>
                        </svg>
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      )}
                    </button>

                    <div className="absolute bottom-3 left-3.5 right-12 text-left pointer-events-none z-10">
                      <div className="text-xs font-bold text-white leading-tight drop-shadow">Care One - Health Supplements</div>
                      <div className="text-[11.5px] font-extrabold text-[#f5a623] drop-shadow mt-0.5">+42% Conversion Rate</div>
                    </div>
                  </div>

                  <div className="p-3.5 sm:px-4 bg-white border-t border-slate-100 text-left">
                    <p className="text-xs text-slate-600 m-0 leading-normal font-medium">Direct Response Testimonial</p>
                  </div>
                </div>

                {/* UGC 4: Wok Chow */}
                <div className="ugc-video-card rounded-[20px] overflow-hidden bg-[#0f172a] border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex flex-col justify-between">
                  <div
                    className="relative w-full aspect-[9/16] bg-black overflow-hidden cursor-pointer"
                    onClick={() => handleTogglePlay('pf-ugc-4')}
                  >
                    <video
                      id="pf-ugc-4"
                      loop
                      playsInline
                      preload="metadata"
                      poster="/Videos/showcase/wok-chow.webp"
                      src="/Videos/showcase/wok-chow.mp4"
                      className="w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                      <span className="bg-black/65 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        FOOD &amp; HOSPITALITY
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                    </div>

                    <div
                      className={`ugc-play-btn absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#f5a623]/95 text-white flex items-center justify-center shadow-lg pointer-events-none transition-all duration-200 ${
                        playingVideos['pf-ugc-4'] ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                      }`}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleToggleMute('pf-ugc-4', e)}
                      className="ugc-audio-btn absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center cursor-pointer z-20 hover:scale-105 transition-transform"
                      title="Toggle Sound"
                    >
                      {mutedVideos['pf-ugc-4'] !== false ? (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                          <line x1="23" y1="9" x2="17" y2="15"></line>
                          <line x1="17" y1="9" x2="23" y2="15"></line>
                        </svg>
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      )}
                    </button>

                    <div className="absolute bottom-3 left-3.5 right-12 text-left pointer-events-none z-10">
                      <div className="text-xs font-bold text-white leading-tight drop-shadow">Wok Chow - Dining &amp; QSR</div>
                      <div className="text-[11.5px] font-extrabold text-[#f5a623] drop-shadow mt-0.5">1.2M+ Views</div>
                    </div>
                  </div>

                  <div className="p-3.5 sm:px-4 bg-white border-t border-slate-100 text-left">
                    <p className="text-xs text-slate-600 m-0 leading-normal font-medium">Viral Food Pacing &amp; Audio Edit</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. CUSTOM WEBSITE & SHOPIFY STOREFRONT BUILDS */}
            <div className="web-showcase-block mb-6">
              <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-3.5 mb-6 gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      Custom Website &amp; Shopify Storefront Builds
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 pl-4">
                    Lightning-fast page speeds, mobile-first UX, and 1-click checkout funnels optimized for high conversion rates and AOV expansion.
                  </p>
                </div>
                <a
                  href="/services/website-development"
                  className="text-xs sm:text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Explore Web Development</span>
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Web Project 1 */}
                <div className="web-mockup-card rounded-[18px] overflow-hidden bg-white border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.05)] flex flex-col justify-between hover:shadow-lg hover:border-emerald-300 transition-all duration-300">
                  <div>
                    <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
                        HIGH-END CUSTOM WEB BUILD
                      </span>
                    </div>

                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 group">
                      <img
                        loading="lazy"
                        decoding="async"
                        src="/assets/website-development/project1home.jpeg"
                        alt="Luxury Architecture & Design Firm"
                        className="w-full h-full object-cover object-top block group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-black/80 backdrop-blur-md border border-white/20 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                        99/100 Mobile Speed
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 text-left">
                      <h4 className="text-[15px] font-bold text-slate-900 m-0 mb-1 leading-snug">
                        Luxury Architecture &amp; Design Firm
                      </h4>
                      <div className="text-[11.5px] font-semibold text-emerald-600 mb-2">
                        Next.js · Tailwind CSS · Fast-Load CDN
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed m-0">
                        Sleek portfolio, smooth micro-animations, and instant contact routing built for high-ticket client acquisition.
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-left">
                    <a
                      href="/services/website-development"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-emerald-600 transition-colors"
                    >
                      <span>Learn More About Web Architecture</span>
                      <i className="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
                    </a>
                  </div>
                </div>

                {/* Web Project 2 */}
                <div className="web-mockup-card rounded-[18px] overflow-hidden bg-white border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.05)] flex flex-col justify-between hover:shadow-lg hover:border-emerald-300 transition-all duration-300">
                  <div>
                    <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
                        SHOPIFY PLUS OPTIMIZATION
                      </span>
                    </div>

                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 group">
                      <img
                        loading="lazy"
                        decoding="async"
                        src="/assets/website-development/project2image1.png"
                        alt="Aastra Aesthetic Laser & Hair Removal"
                        className="w-full h-full object-cover object-top block group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-black/80 backdrop-blur-md border border-white/20 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                        +41% Checkout Conversion
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 text-left">
                      <h4 className="text-[15px] font-bold text-slate-900 m-0 mb-1 leading-snug">
                        High-Converting E-Commerce Storefront
                      </h4>
                      <div className="text-[11.5px] font-semibold text-emerald-600 mb-2">
                        Shopify Plus · Liquid · 1-Click Checkout
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed m-0">
                        Streamlined checkout funnel, mobile-first product pages, and dynamic upsells engineered to maximize AOV.
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-left">
                    <a
                      href="/services/website-development"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-emerald-600 transition-colors"
                    >
                      <span>Learn More About Web Architecture</span>
                      <i className="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
                    </a>
                  </div>
                </div>

                {/* Web Project 3 */}
                <div className="web-mockup-card rounded-[18px] overflow-hidden bg-white border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.05)] flex flex-col justify-between hover:shadow-lg hover:border-emerald-300 transition-all duration-300">
                  <div>
                    <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
                        FULL-STACK HEADLESS BUILD
                      </span>
                    </div>

                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 group">
                      <img
                        loading="lazy"
                        decoding="async"
                        src="/assets/website-development/project3image1.jpeg"
                        alt="Ecommerce Ads Services"
                        className="w-full h-full object-cover object-top block group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-black/80 backdrop-blur-md border border-white/20 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                        Sub-Second Page Loads
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 text-left">
                      <h4 className="text-[15px] font-bold text-slate-900 m-0 mb-1 leading-snug">
                        Modern D2C Brand Experience Platform
                      </h4>
                      <div className="text-[11.5px] font-semibold text-emerald-600 mb-2">
                        Next.js · Headless CMS · Global Edge
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed m-0">
                        Modern visual storytelling with rapid product filtering and server-side rendering for optimal Google indexing.
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-left">
                    <a
                      href="/services/website-development"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-emerald-600 transition-colors"
                    >
                      <span>Learn More About Web Architecture</span>
                      <i className="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* END: UGC VIDEO CREATIVES & CUSTOM STOREFRONT BUILDS SHOWCASE */}
        </div>
      </section>

      {/* CLIENT LOGO WALL / TRUST MARKS */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f5a623] bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
            <i className="fa-solid fa-handshake text-[#FAB20A]"></i>
            Brand Partners
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-3">
            70+ Brands Trust Go Ads Live
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto mb-12">
            From emerging bootstrapped D2C innovators to high-volume multi-brand retailers and hospitality groups.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6 items-center">
            {clientLogos.map((logo, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex items-center justify-center h-24 group"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 opacity-75 group-hover:opacity-100"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f5a623] bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
              <i className="fa-solid fa-circle-question text-[#FAB20A]"></i>
              Clear &amp; Transparent
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Everything you need to know about partnering with Go Ads Live for performance marketing and web builds.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-[#f5a623] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-circle-question text-[#f5a623] text-base shrink-0"></i>
                    <span className="text-sm sm:text-base">{faq.q}</span>
                  </div>
                  <div className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center shrink-0 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 bg-purple-100 text-[#f5a623]' : 'text-slate-500'}`}>
                    <i className="fa-solid fa-chevron-down text-xs"></i>
                  </div>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white pl-12">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL HIGH-CONVERTING AUDIT CALL TO ACTION */}
      <section className="py-24 bg-[#0b081e] text-white relative overflow-hidden border-t border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#FAB20A] text-xs font-bold mb-6">
            <i className="fa-solid fa-bolt text-[#FAB20A]"></i>
            <span>READY TO SCALE YOUR BRAND PROFITABLY?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Claim Your Free 30-Minute{' '}
            <span className="bg-gradient-to-r from-[#FAB20A] to-amber-200 bg-clip-text text-transparent">
              Growth &amp; ROAS Audit
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            We will review your ad account architecture, creative hooks, and checkout conversion funnel
            to highlight exactly where you are losing revenue and how to unlock predictable scaling.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/917439469915?text=Hi%20GoAdsLive%20Team,%20I%20would%20like%20to%20book%20my%20Free%20Growth%20Audit%20for%20my%20brand."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all transform hover:-translate-y-0.5"
            >
              <img src="/images/whatsapp-official.webp" alt="WhatsApp" className="w-6 h-6 object-contain" />
              <span>Claim Free Audit via WhatsApp</span>
            </a>

            <a
              href="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-all"
            >
              <i className="fa-solid fa-phone text-[#FAB20A] text-base"></i>
              <span>Book a Strategy Call</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-circle-check text-emerald-400 text-sm"></i>
              <span>100% Confidential Ad Account Review</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-circle-check text-emerald-400 text-sm"></i>
              <span>Zero Obligation or Hard Selling</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-circle-check text-emerald-400 text-sm"></i>
              <span>Direct Insights from Senior Growth Strategists</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
