import React, { useState, useRef, useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import {
  ArrowRight,
  Video,
  Camera,
  Layers,
  Users,
  ShieldCheck,
  TrendingUp,
  Zap,
  Play,
  Pause,
  Volume2,
  VolumeX,
  HelpCircle,
  ChevronDown,
  MessageCircle,
  Award,
  RefreshCw,
  Eye,
  Sliders,
  DollarSign,
  Smartphone,
  Share2,
  BarChart3,
  X,
  Target,
  Clock,
  FileCheck,
  BadgePercent,
  FileText,
  Film,
  Star,
  CheckCircle2,
  Building2
} from 'lucide-react';

const FasCheckIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 512 512"
    className={`${className} fill-current`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
  </svg>
);

export const ServicesPage: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);
  const [mutedVideos, setMutedVideos] = useState<Record<number, boolean>>({});
  const [mutedBts, setMutedBts] = useState<Record<number, boolean>>({});
  const [mutedPortfolio, setMutedPortfolio] = useState<Record<string, boolean>>({
    'portfolio-vid-1': true,
    'portfolio-vid-3': true,
  });
  const [pausedPortfolio, setPausedPortfolio] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePortfolioSound = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const vid = document.getElementById(id) as HTMLVideoElement | null;
    if (!vid) return;
    const isCurrentlyMuted = mutedPortfolio[id] ?? true;
    vid.muted = !isCurrentlyMuted;
    setMutedPortfolio((prev) => ({ ...prev, [id]: !isCurrentlyMuted }));
  };

  const togglePlayPortfolioVideo = (id: string) => {
    const vid = document.getElementById(id) as HTMLVideoElement | null;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
      setPausedPortfolio((prev) => ({ ...prev, [id]: false }));
    } else {
      vid.pause();
      setPausedPortfolio((prev) => ({ ...prev, [id]: true }));
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => { });
    }
    ['portfolio-vid-1', 'portfolio-vid-3'].forEach((id) => {
      const vid = document.getElementById(id) as HTMLVideoElement | null;
      if (vid) {
        vid.muted = true;
        vid.play().catch(() => { });
      }
    });
  }, []);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const toggleBtsSound = (idx: number) => {
    setMutedBts((prev) => {
      const next = !(prev[idx] ?? true);
      const vid = document.getElementById(`bts-vid-${idx}`) as HTMLVideoElement | null;
      if (vid) {
        vid.muted = next;
        if (!next) {
          vid.play().catch(() => { });
        }
      }
      return { ...prev, [idx]: next };
    });
  };

  const togglePlayVideo = (idx: number) => {
    const el = document.getElementById(`showcase-vid-${idx}`) as HTMLVideoElement | null;
    if (!el) return;

    if (playingVideo === idx) {
      el.pause();
      setPlayingVideo(null);
    } else {
      if (playingVideo !== null) {
        const prev = document.getElementById(`showcase-vid-${playingVideo}`) as HTMLVideoElement | null;
        if (prev) prev.pause();
      }
      el.play().catch(() => { });
      setPlayingVideo(idx);
    }
  };

  const toggleMuteVideo = (idx: number) => {
    const el = document.getElementById(`showcase-vid-${idx}`) as HTMLVideoElement | null;
    if (!el) return;
    const current = mutedVideos[idx] ?? true;
    el.muted = !current;
    setMutedVideos(prev => ({ ...prev, [idx]: !current }));
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const marqueeRow1 = [
    {
      title: 'Healthcare & Clinics',
      desc: 'Grow patient appointments faster.',
      theme: 'green',
      iconClass: 'fa-solid fa-hospital fa fa-hospital-o'
    },
    {
      title: 'Real Estate',
      desc: 'Generate quality property leads.',
      theme: 'yellow',
      iconClass: 'fa-solid fa-building fa fa-building'
    },
    {
      title: 'Restaurants & Cafes',
      desc: 'Increase orders and customers.',
      theme: 'red',
      iconClass: 'fa-solid fa-utensils fa fa-cutlery'
    },
    {
      title: 'Ecommerce Brands',
      desc: 'Boost online sales with ads.',
      theme: 'blue',
      iconClass: 'fa-solid fa-bag-shopping fa fa-shopping-bag'
    }
  ];

  const marqueeRow2 = [
    {
      title: 'Startups & SaaS',
      desc: 'Accelerate business growth quickly.',
      theme: 'dark',
      iconClass: 'fa-solid fa-rocket fa fa-rocket'
    },
    {
      title: 'Education & Coaching',
      desc: 'Attract more student admissions.',
      theme: 'purple',
      iconClass: 'fa-solid fa-graduation-cap fa fa-graduation-cap'
    },
    {
      title: 'Fitness & Gyms',
      desc: 'Increase memberships with marketing.',
      theme: 'cyan',
      iconClass: 'fa-solid fa-heart-pulse fa fa-heartbeat'
    },
    {
      title: 'Travel & Tourism',
      desc: 'Get more travel bookings.',
      theme: 'orange',
      iconClass: 'fa-solid fa-plane fa fa-plane'
    }
  ];

  const videoPortfolioItems = [
    {
      id: 'portfolio-vid-1',
      title: 'Luxury Villa Tour',
      category: 'Real Estate & Architecture',
      desc: 'Cinematic walkthrough of premium residential properties with drone and steady-cam footage tailored for high-ticket buyers.',
      video: '/assets/ugc-video-creation/1.mp4',
      views: '1.2M+',
      conversion: '+34% Inquiries',
      impressions: '4.5M',
      roi: '9.5x ROI'
    },
    {
      id: 'portfolio-vid-3',
      title: 'Commercial Showcase',
      category: 'Corporate & Direct Response',
      desc: 'High-impact commercial video production designed to attract premium clients, scale investor interest, and drive direct ad conversions.',
      video: '/assets/ugc-video-creation/3.mp4',
      views: '2.8M+',
      conversion: '+42% Sales',
      impressions: '6.1M',
      roi: '7.8x ROI'
    }
  ];

  const videoProductionServices = [
    {
      num: '01',
      title: 'Corporate Video Editing',
      desc: 'Professional corporate videos tailored for UAE, Indian & global businesses. Color grading, sound design, and cinematic cuts with offshore cost efficiency.',
      icon: Film,
      href: 'tel:+917439469915'
    },
    {
      num: '02',
      title: 'Real Estate Videography',
      desc: 'Cinematic property tours, architectural walkthroughs, and drone editing for real estate agents, architects, and luxury developers.',
      icon: Building2,
      href: 'tel:+917439469915'
    },
    {
      num: '03',
      title: 'Social Media & Shorts',
      desc: 'High-retention TikToks, Instagram Reels, and YouTube Shorts. Fast-paced, scroll-stopping content designed to scale your brand engagement.',
      icon: Smartphone,
      href: 'tel:+917439469915'
    },
    {
      num: '04',
      title: 'Commercial Video Ads',
      desc: 'High-converting promotional video ads engineered for paid ad campaigns on Meta, Google, and YouTube to lower CPA and lift ROAS.',
      icon: TrendingUp,
      href: 'tel:+917439469915'
    },
    {
      num: '05',
      title: 'Premium Motion & Design',
      desc: 'Dynamic lower thirds, kinetic typography, animated captions, and graphic overlays that build instant trust in competitive markets.',
      icon: Sliders,
      href: 'tel:+917439469915'
    },
    {
      num: '06',
      title: 'Custom Video Solutions',
      desc: 'End-to-end scalable offshore video production and post-production solutions customized to your brand’s specific campaign goals.',
      icon: Zap,
      href: 'https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20am%20interested%20in%20Custom%20Video%20Production%20Solutions.'
    }
  ];

  const whyChooseBenefits = [
    {
      title: 'Creative Storytelling',
      desc: 'We craft compelling narratives that hook your target audience in the critical first 3 seconds, turning casual scrollers into engaged buyers.'
    },
    {
      title: 'High-Quality Production',
      desc: 'Utilizing 4K native cameras, studio-grade audio capture, and DaVinci color grading, we deliver cinematic standards for commercial campaigns.'
    },
    {
      title: 'Professional Offshore Editing',
      desc: 'Our dedicated editing team ensures lightning-fast turnarounds without compromising on quality, providing world-class production at competitive pricing.'
    },
    {
      title: 'Flexible & Scalable Services',
      desc: 'From high-velocity 9:16 vertical reels to full-scale commercial promos, we tailor every aspect of video production to fit your marketing roadmap.'
    }
  ];

  const workflowSteps = [
    {
      step: '1',
      title: 'Discovery',
      desc: 'We analyze your brand, product USP, target demographics, and competitor creatives to craft a winning concept and hook strategy.'
    },
    {
      step: '2',
      title: 'Production',
      desc: 'Demographic creator casting, native 4K shooting with authentic lighting, and high-energy multi-hook scene capture.'
    },
    {
      step: '3',
      title: 'Refinement',
      desc: 'Dynamic motion captions, sound design, DaVinci color grading, and rapid revision rounds based on your team’s feedback.'
    },
    {
      step: '4',
      title: 'Delivery',
      desc: 'Final high-converting assets delivered in multi-format cuts (9:16, 1:1, 16:9) ready for Meta, Google, TikTok, and YouTube Ads.'
    }
  ];

  const btsTiles = [
    {
      title: 'Setting the frame',
      subtitle: 'Phone on a tripod, eye level',
      poster: '/Videos/bts/bts-setup.webp?v=1',
      video: '/Videos/bts/bts-setup.mp4?v=1'
    },
    {
      title: 'Product demo',
      subtitle: 'Living-room set',
      poster: '/Videos/bts/bts-demo.webp?v=1',
      video: '/Videos/bts/bts-demo.mp4?v=1'
    },
    {
      title: 'Recipe shoot',
      subtitle: 'Home kitchen',
      poster: '/Videos/bts/bts-kitchen.webp?v=1',
      video: '/Videos/bts/bts-kitchen.mp4?v=1'
    },
    {
      title: 'Skincare routine',
      subtitle: 'Bathroom set',
      poster: '/Videos/bts/bts-skincare.webp?v=1',
      video: '/Videos/bts/bts-skincare.mp4?v=1'
    },
    {
      title: 'Direction',
      subtitle: 'Notes between takes',
      poster: '/Videos/bts/bts-direction.webp?v=1',
      video: '/Videos/bts/bts-direction.mp4?v=1'
    },
    {
      title: 'Talking head',
      subtitle: 'Crew on the monitor',
      poster: '/Videos/bts/bts-studio.webp?v=1',
      video: '/Videos/bts/bts-studio.mp4?v=1'
    }
  ];

  const packages: {
    name: string;
    price: string;
    period: string;
    features: (string | React.ReactNode)[];
    popular: boolean;
    ctaText: string;
    whatsappMsg: string;
  }[] = [
      {
        name: 'Starter',
        price: '₹72,000',
        period: '/month',
        features: [
          <>6 UGC ads, <strong>3 hook variations each</strong></>,
          '2 creators per set of 6 videos',
          'Shot on iPhone (authentic, native UGC)',
          'Script + storyboard',
          'Multi-format exports',
          '1 revision per video',
          '15–20 day turnaround',
          'Full commercial usage rights'
        ],
        popular: false,
        ctaText: 'Get Starter Batch',
        whatsappMsg: 'Hi Go Ads Live, I want to inquire about the Starter UGC Package (₹72,000 / month).'
      },
      {
        name: 'Growth',
        price: '₹1,20,000',
        period: '/month',
        features: [
          <>6 UGC ads, <strong>3 hook variations each</strong></>,
          'Deep research + competitor analysis',
          'Hook + trend research',
          'Script + creative brief',
          '2 revisions per video',
          '2 premium creators per set of 6 videos',
          'Shot on latest iPhone Pro Max',
          '15–20 day turnaround'
        ],
        popular: true,
        ctaText: 'Scale with Growth Batch',
        whatsappMsg: 'Hi Go Ads Live, I want to scale with the Growth UGC Package (₹1,20,000 / month).'
      },
      {
        name: 'Scale',
        price: '₹2,40,000',
        period: '/month',
        features: [
          <>6 UGC ads, <strong>3 hook variations each</strong></>,
          '2 creators per set of 6 videos',
          'Shot on DSLR (premium, cinematic, actor-led)',
          'Unlimited revisions',
          'Research-first, you approve every stage'
        ],
        popular: false,
        ctaText: 'Book Scale Batch',
        whatsappMsg: 'Hi Go Ads Live, I am interested in the Scale UGC Package (₹2,40,000 / month).'
      }
    ];

  const faqs = [
    {
      q: 'What is the difference between UGC creators and influencers?',
      a: 'Influencers are hired for their follower base and post content to their own social profiles, often charging steep fees for limited organic reach. UGC (User-Generated Content) creators are hired for their on-camera authenticity, relatable storytelling, and direct-response performance. The content is delivered directly to you with 100% full commercial rights to run as paid ads from your own brand account.'
    },
    {
      q: 'What is a UGC hook and why do you deliver 3 per video?',
      a: 'A hook is the critical opening 0 to 3 seconds of a vertical video ad. Studies across Meta and TikTok show that over 80% of viewers scroll away within the first 3 seconds. By producing 3 distinct opening hooks (e.g. Visual Shock Hook, Skeptical Reviewer Hook, and Direct Question Hook) paired with the same winning core body, you get 3 complete ad variations for the price of one, tripling your creative testing velocity.'
    },
    {
      q: 'How long does the entire production process take?',
      a: 'Our typical turnaround is 15 to 20 business days from the moment your product arrives at our creator\'s location. This includes deep creative angle research, direct-response scriptwriting, creator briefing, 4K native filming, dynamic editing with sound design, and quality assurance.'
    },
    {
      q: 'What platforms are these UGC videos optimized for?',
      a: 'All our UGC videos are engineered natively for 9:16 vertical full-screen feeds: Meta Ads (Instagram Reels, Instagram Stories, Facebook Feed & Reels), YouTube Shorts, and TikTok. We also provide exports formatted for Amazon product pages, Flipkart product videos, and website landing page embeds.'
    },
    {
      q: 'Do we own the rights to run these videos as paid ads?',
      a: 'Yes, 100%. All Go Ads Live packages include full, unrestricted, perpetual commercial digital advertising rights with zero renewal fees. You own the content and can run it across Meta, Google, YouTube, Amazon, your website, and email campaigns indefinitely.'
    },
    {
      q: 'Can we choose the creators or approve the scripts beforehand?',
      a: 'Absolutely. We share creator demographic profiles, visual portfolios, and frame-by-frame direct-response scripts for your review and sign-off before any shooting begins. You have full transparency and control over what is filmed.'
    },
    {
      q: 'How do UGC ads reduce Meta CPA compared to studio creatives?',
      a: 'Meta\'s algorithm rewards ads that keep users on the platform. Studio ads look slick and promotional, triggering immediate ad blindness and quick skips. UGC ads look like organic posts from a friend or creator, leading to higher thumb-stop rates, longer average watch times, and higher click-through rates (CTR). This lowers your CPM and slashes customer acquisition costs by 30% to 45%.'
    },
    {
      q: 'What industries and product categories do you work with?',
      a: 'We specialize in physical D2C e-commerce categories including Beauty, Skincare, Haircare, Men\'s Grooming, Fashion & Apparel, Health Supplements, Food & Beverages, Fitness Equipment, Home Goods, and Tech Gadgets. We also produce high-converting creator ads for Mobile Apps, SaaS, and Fintech.'
    },
    {
      q: 'What happens if a video needs revisions?',
      a: 'Our Growth and Scale packages include built-in revision rounds. If any text overlays, pacing, music tracks, or cuts need adjustment, our editing team turns around revisions within 48 to 72 hours. Re-shoots are also covered if creator instructions were not followed.'
    },
    {
      q: 'Do you provide raw footage for our in-house team to edit?',
      a: 'Yes! In our Growth and Scale packages, we provide the full unedited raw master footage (A-roll talking head clips and B-roll product cutaways) in 4K resolution so your internal video editors can cut endless iterations and carousels.'
    },
    {
      q: 'How much ad spend do we need to test UGC ads effectively?',
      a: 'We recommend having a monthly Meta ad spend budget of at least ₹1,00,000 to ₹3,00,000 to properly test our 6-video / 18-hook batch across Advantage+ Shopping Campaigns (ASC) and broad prospecting ad sets.'
    },
    {
      q: 'What is your typical turnaround time for video projects?',
      a: 'Turnaround times depend on the project scope. For social media shorts, reels, and promotional edits, we typically deliver initial cuts within 48 to 72 hours. For full-scale commercial productions and comprehensive UGC batches, delivery is within 15 to 20 business days, including revision rounds.'
    },
    {
      q: 'Do you work with international clients outside of Dubai and India?',
      a: 'Yes! We work with high-growth e-commerce brands, real estate firms, and corporate agencies worldwide, including the UAE, India, United States, United Kingdom, Canada, and Australia, utilizing secure cloud workflows and seamless offshore production.'
    },
    {
      q: 'What is your revision policy?',
      a: 'Every video package includes built-in complimentary revision rounds to ensure the final product perfectly aligns with your creative vision, brand guidelines, and direct-response performance goals.'
    }
  ];

  const industries = [
    'D2C E-commerce', 'Beauty & Cosmetics', 'Skincare & Haircare', 'Men\'s Grooming',
    'Fashion & Apparel', 'Health & Supplements', 'Food & Beverages', 'Fitness & Gym Wear',
    'Mobile Apps & Fintech', 'Home Decor & Kitchen', 'Electronics & Gadgets', 'Jewelry & Accessories',
    'Baby & Parenting', 'B2B SaaS & Tech'
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-[#56AAEA] selection:text-white">
      <Header />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-white text-slate-800 pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-slate-100">
          {/* Background Video */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover opacity-85 md:opacity-90 contrast-[1.08] saturate-[1.15] brightness-[1.03] transition-all duration-700"
              src="/Videos/ugc-hero-bg.mp4"
            >
              <source src="/Videos/ugc-hero-bg.mp4" type="video/mp4" />
              <source src="/Videos/ugc-hero-spring-warm.mp4" type="video/mp4" />
            </video>
            {/* Ultra-clean contrast gradient overlays: punchy & vivid video with crisp readable text */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/50 to-white/10 lg:from-white/85 lg:via-white/35 lg:to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/40 pointer-events-none" />
          </div>

          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-[#56AAEA]/10 to-[#FAB20A]/10 blur-3xl pointer-events-none z-[1]" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl pointer-events-none z-[1]" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-6">
              <a href="/" className="hover:text-[#56AAEA] transition-colors">Home</a>
              <span>/</span>
              <a href="/services" className="hover:text-[#56AAEA] transition-colors">Services</a>
              <span>/</span>
              <span className="text-[#56AAEA] font-bold">UGC Video Production</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-[#56AAEA] text-xs font-bold tracking-wide shadow-sm">
                  <span>UGC VIDEO PRODUCTION • 2026 PERFORMANCE CREATIVES</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#000000]">
                  UGC Video Creation Agency for Brands That Demand <span className="text-[#ffb400]">Lower CPA &amp; Higher ROAS</span>
                </h1>

                <p className="text-base sm:text-lg text-[#595858] leading-relaxed max-w-2xl font-normal">
                  Go Ads Live is an elite UGC video creation agency delivering high-converting UGC video production, UGC content creation services, and product video production. We produce scroll-stopping short form video creation and video advertising creatives engineered to scale alongside our <a href="/services/meta-ads" className="text-[#56AAEA] font-semibold hover:underline">Meta Ads agency</a> and <a href="/services/social-media-marketing" className="text-[#56AAEA] font-semibold hover:underline">social media marketing agency</a> campaigns.
                </p>

                {/* Hero Key Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 shadow-sm">
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#56AAEA]">100+</p>
                    <p className="text-xs text-[#595858] font-semibold mt-1">Brands Served</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 shadow-sm">
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#000000]">6</p>
                    <p className="text-xs text-[#595858] font-semibold mt-1">Videos Per Plan</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 shadow-sm">
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#56AAEA]">15–20</p>
                    <p className="text-xs text-[#595858] font-semibold mt-1">Days Turnaround</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 shadow-sm">
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">500+</p>
                    <p className="text-xs text-[#595858] font-semibold mt-1">Vetted Creators</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <a
                    href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20am%20interested%20in%20UGC%20Video%20Ads%20for%20my%20brand."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Get Started on WhatsApp</span>
                  </a>
                  <a
                    href="#pricing"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm sm:text-base border border-slate-200 transition-all duration-200"
                  >
                    <span>View Pricing Plans</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column / UGC Viewfinder Visual */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="pr-vis tx-in" aria-hidden="true" data-tx="">
                  <div className="vz-vf">
                    <video
                      key="ugc-hero-phone-viewfinder"
                      ref={videoRef}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      poster="/Videos/bts/bts-setup.webp?v=orig"
                      data-tx-loop="/Videos/bts/bts-setup.mp4?v=orig"
                      src="/Videos/bts/bts-setup.mp4?v=orig"
                    >
                      <source src="/Videos/bts/bts-setup.mp4?v=orig" type="video/mp4" />
                    </video>
                    <span className="vz-vf-c" />
                    <span className="vz-vf-x" />
                    <span className="vz-rec">
                      <i />REC
                    </span>
                    <span className="vz-tc" data-tx-tc="">00:00:16:12</span>
                    <span className="vz-vf-meta">9:16 · AF-L</span>
                    <button
                      type="button"
                      onClick={toggleSound}
                      className="vsnd-btn"
                      aria-pressed={!isMuted}
                      aria-label={isMuted ? "Turn sound on" : "Mute sound"}
                    >
                      <span className="vsnd-chip">
                        {isMuted ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-4 h-4 fill-current">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <line x1="22" y1="9.5" x2="17" y2="14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <line x1="17" y1="9.5" x2="22" y2="14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-4 h-4 fill-current">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        )}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST TICKER / BRANDS */}
        <div className="py-6 bg-white border-b border-slate-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#595858] mb-4">
              Trusted by Leading Indian D2C Brands &amp; Global E-Commerce Scale-Ups
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-90">
              <span className="text-sm sm:text-base font-extrabold tracking-wider text-[#000000]">SNITCH</span>
              <span className="text-sm sm:text-base font-extrabold tracking-wider text-[#000000]">MAMAEARTH</span>
              <span className="text-sm sm:text-base font-extrabold tracking-wider text-[#000000]">THE SOULED STORE</span>
              <span className="text-sm sm:text-base font-extrabold tracking-wider text-[#000000]">FOX TALE</span>
              <span className="text-sm sm:text-base font-extrabold tracking-wider text-[#000000]">PILGRIM</span>
              <span className="text-sm sm:text-base font-extrabold tracking-wider text-[#000000]">PLIX LIFE</span>
              <span className="text-sm sm:text-base font-extrabold tracking-wider text-[#000000]">BELLA VITA</span>
            </div>
          </div>
        </div>

        {/* WHAT UGC ADS ACTUALLY ARE */}
        <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200">
                Industry Shift
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000] tracking-tight">
                What UGC Ads Actually Are (and Why Indian D2C Is Now Multi-Hook)
              </h2>
              <p className="text-base text-[#595858] leading-relaxed">
                User-generated content (UGC) ads are short-form vertical videos (9:16) that mimic organic social content — customer reviews, unboxings, routine integrations, and problem-solution demos shot by real people on their smartphones.
              </p>
              <p className="text-base text-[#595858] leading-relaxed">
                Unlike traditional studio ads that cost ₹2L–₹5L per shoot and take 4–6 weeks, UGC ads are shot on smartphones in real homes with natural lighting. They look like a friend’s recommendation on Instagram Reels, not an advertisement.
              </p>
              <p className="text-base text-[#595858] leading-relaxed">
                Over the last 18 months, Indian D2C brands in beauty, fashion, fitness, food, and wellness have shifted over 60% of their top-of-funnel Meta budget into UGC — because the Meta algorithm aggressively rewards high thumb-stop rates and native watch time.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                  <FasCheckIcon className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-bold text-[#000000]">Higher Authenticity = Lower Meta CPA</h4>
                    <p className="text-xs text-[#595858] mt-0.5">Blends natively into Reels &amp; Stories feeds without triggering commercial ad blindness.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                  <FasCheckIcon className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-bold text-[#000000]">3-Hook Iteration = 3x Creative Lifespan</h4>
                    <p className="text-xs text-[#595858] mt-0.5">Test 3 opening angles with the same winning product body to identify scaleable winners at 1/3rd the cost.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                  <FasCheckIcon className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-bold text-[#000000]">Fast Turnaround = No Creative Fatigue</h4>
                    <p className="text-xs text-[#595858] mt-0.5">Fresh 15–20 day batches keep your Meta Advantage+ campaigns supplied with high-converting inventory.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side NLE 3-Hook Architecture Visual */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="pr-vis tx-in" aria-hidden="true" data-tx="">
                <div className="vz-nle">
                  <div className="vz-nle-top">
                    <span className="vz-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <b>Master_01</b>
                    <em>3 hooks</em>
                  </div>
                  <div className="vz-nle-mid">
                    <div className="vz-nle-mon">
                      <img
                        src="/Videos/posters/real-estate-hook-a.webp"
                        alt="Hook A - Real Estate UGC Ad"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <ul className="vz-nle-bin">
                      <li className="on">
                        <i style={{ backgroundImage: "url('/Videos/posters/real-estate-hook-a.webp')", backgroundPosition: '50% 18%' }} />
                        <span>Hook A</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </li>
                      <li>
                        <i style={{ backgroundImage: "url('/Videos/posters/real-estate-hook-b.webp')", backgroundPosition: '50% 20%' }} />
                        <span>Hook B</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </li>
                      <li>
                        <i style={{ backgroundImage: "url('/Videos/posters/real-estate-hook-c.webp')", backgroundPosition: '50% 20%' }} />
                        <span>Hook C</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </li>
                    </ul>
                  </div>
                  <div className="vz-tl" style={{ '--img': "url('/Videos/posters/real-estate-hook-a.webp')" } as React.CSSProperties}>
                    <div className="vz-ruler">
                      <span>0:00</span>
                      <span>0:05</span>
                      <span>0:10</span>
                      <span>0:15</span>
                      <span>0:20</span>
                    </div>
                    <div className="vz-trk">
                      <em>V3</em>
                      <span className="vz-clip h" style={{ left: 0, width: '17%', backgroundImage: "url('/Videos/posters/real-estate-hook-c.webp')" }}>Hook C</span>
                    </div>
                    <div className="vz-trk">
                      <em>V2</em>
                      <span className="vz-clip h" style={{ left: 0, width: '15%', backgroundImage: "url('/Videos/posters/real-estate-hook-b.webp')" }}>Hook B</span>
                    </div>
                    <div className="vz-trk">
                      <em>V1</em>
                      <span className="vz-clip h" style={{ left: 0, width: '16%', backgroundImage: "url('/Videos/posters/real-estate-hook-a.webp')" }}>Hook A</span>
                      <span className="vz-clip b" style={{ left: '18%', width: '57%', backgroundImage: "url('/Videos/posters/real-estate-hook-a.webp')" }}>Body</span>
                      <span className="vz-clip c" style={{ left: '77%', width: '23%', backgroundImage: "url('/Videos/posters/real-estate-hook-b.webp')" }}>CTA</span>
                    </div>
                    <div className="vz-trk">
                      <em>A1</em>
                      <svg className="vz-wave" viewBox="0 0 288 24" preserveAspectRatio="none">
                        <rect x="0" y="9.2" width="2" height="5.5" rx="1" />
                        <rect x="4" y="8.8" width="2" height="6.5" rx="1" />
                        <rect x="8" y="8.7" width="2" height="6.6" rx="1" />
                        <rect x="12" y="7.4" width="2" height="9.3" rx="1" />
                        <rect x="16" y="7.1" width="2" height="9.7" rx="1" />
                        <rect x="20" y="8.8" width="2" height="6.3" rx="1" />
                        <rect x="24" y="6.5" width="2" height="11.1" rx="1" />
                        <rect x="28" y="3.3" width="2" height="17.4" rx="1" />
                        <rect x="32" y="2.0" width="2" height="19.9" rx="1" />
                        <rect x="36" y="3.7" width="2" height="16.7" rx="1" />
                        <rect x="40" y="7.8" width="2" height="8.5" rx="1" />
                        <rect x="44" y="5.8" width="2" height="12.3" rx="1" />
                        <rect x="48" y="2.3" width="2" height="19.4" rx="1" />
                        <rect x="52" y="1.6" width="2" height="20.8" rx="1" />
                        <rect x="56" y="3.8" width="2" height="16.5" rx="1" />
                        <rect x="60" y="7.6" width="2" height="8.9" rx="1" />
                        <rect x="64" y="7.5" width="2" height="9.0" rx="1" />
                        <rect x="68" y="5.9" width="2" height="12.2" rx="1" />
                        <rect x="72" y="6.4" width="2" height="11.2" rx="1" />
                        <rect x="76" y="8.0" width="2" height="8.0" rx="1" />
                        <rect x="80" y="9.2" width="2" height="5.6" rx="1" />
                        <rect x="84" y="8.9" width="2" height="6.1" rx="1" />
                        <rect x="88" y="7.2" width="2" height="9.5" rx="1" />
                        <rect x="92" y="5.3" width="2" height="13.3" rx="1" />
                        <rect x="96" y="4.8" width="2" height="14.5" rx="1" />
                        <rect x="100" y="6.5" width="2" height="10.9" rx="1" />
                        <rect x="104" y="8.2" width="2" height="7.6" rx="1" />
                        <rect x="108" y="4.0" width="2" height="16.0" rx="1" />
                        <rect x="112" y="1.4" width="2" height="21.3" rx="1" />
                        <rect x="116" y="1.7" width="2" height="20.6" rx="1" />
                        <rect x="120" y="5.0" width="2" height="14.1" rx="1" />
                        <rect x="124" y="8.8" width="2" height="6.5" rx="1" />
                        <rect x="128" y="4.6" width="2" height="14.7" rx="1" />
                        <rect x="132" y="2.8" width="2" height="18.3" rx="1" />
                        <rect x="136" y="3.8" width="2" height="16.4" rx="1" />
                        <rect x="140" y="6.4" width="2" height="11.1" rx="1" />
                        <rect x="144" y="9.1" width="2" height="5.7" rx="1" />
                        <rect x="148" y="8.1" width="2" height="7.9" rx="1" />
                        <rect x="152" y="8.5" width="2" height="6.9" rx="1" />
                        <rect x="156" y="8.6" width="2" height="6.7" rx="1" />
                        <rect x="160" y="7.9" width="2" height="8.2" rx="1" />
                        <rect x="164" y="8.8" width="2" height="6.3" rx="1" />
                        <rect x="168" y="7.1" width="2" height="9.8" rx="1" />
                        <rect x="172" y="4.2" width="2" height="15.6" rx="1" />
                        <rect x="176" y="2.7" width="2" height="18.6" rx="1" />
                        <rect x="180" y="3.9" width="2" height="16.3" rx="1" />
                        <rect x="184" y="7.6" width="2" height="8.8" rx="1" />
                        <rect x="188" y="6.1" width="2" height="11.8" rx="1" />
                        <rect x="192" y="2.3" width="2" height="19.4" rx="1" />
                        <rect x="196" y="1.2" width="2" height="21.6" rx="1" />
                        <rect x="200" y="3.2" width="2" height="17.7" rx="1" />
                        <rect x="204" y="7.1" width="2" height="9.7" rx="1" />
                        <rect x="208" y="7.4" width="2" height="9.2" rx="1" />
                        <rect x="212" y="5.1" width="2" height="13.8" rx="1" />
                        <rect x="216" y="5.2" width="2" height="13.6" rx="1" />
                        <rect x="220" y="6.9" width="2" height="10.2" rx="1" />
                        <rect x="224" y="8.7" width="2" height="6.6" rx="1" />
                        <rect x="228" y="9.2" width="2" height="5.5" rx="1" />
                        <rect x="232" y="8.3" width="2" height="7.5" rx="1" />
                        <rect x="236" y="6.6" width="2" height="10.9" rx="1" />
                        <rect x="240" y="5.7" width="2" height="12.6" rx="1" />
                        <rect x="244" y="6.8" width="2" height="10.3" rx="1" />
                        <rect x="248" y="8.5" width="2" height="7.0" rx="1" />
                        <rect x="252" y="4.6" width="2" height="14.9" rx="1" />
                        <rect x="256" y="1.8" width="2" height="20.4" rx="1" />
                        <rect x="260" y="1.8" width="2" height="20.5" rx="1" />
                        <rect x="264" y="4.7" width="2" height="14.5" rx="1" />
                        <rect x="268" y="9.0" width="2" height="6.0" rx="1" />
                        <rect x="272" y="4.5" width="2" height="14.9" rx="1" />
                        <rect x="276" y="2.2" width="2" height="19.5" rx="1" />
                        <rect x="280" y="2.9" width="2" height="18.2" rx="1" />
                        <rect x="284" y="5.7" width="2" height="12.6" rx="1" />
                      </svg>
                    </div>
                    <i className="vz-play" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* START: INDUSTRIES WE SERVE SECTION */}
        <section className="industries-section py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Label */}
            <div className="text-center mb-3">
              <span className="why-badge">Industries We Serve</span>
            </div>

            {/* Heading */}
            <div className="section-title text-center mb-8">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1a1a1a] tracking-tight mb-2">
                Industries We Serve Across India, Dubai, USA &amp; Canada
              </h2>
              <p className="text-sm sm:text-base text-[#555555] max-w-3xl mx-auto leading-relaxed">
                We provide result-driven digital marketing solutions for businesses across multiple industries with customized growth strategies.
              </p>
            </div>

            <div className="industry-marquee-section">
              {/* Row 1 */}
              <div className="industry-marquee">
                <div className="industry-marquee-content">
                  {[...marqueeRow1, ...marqueeRow1, ...marqueeRow1, ...marqueeRow1].map((card, idx) => (
                    <div key={`r1-${idx}`} className={`industry-card-item ${card.theme}`}>
                      <div className="industry-icon-circle">
                        <i className={card.iconClass} />
                      </div>
                      <div className="industry-content">
                        <h4>{card.title}</h4>
                        <p>{card.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2 */}
              <div className="industry-marquee reverse mt-5">
                <div className="industry-marquee-content">
                  {[...marqueeRow2, ...marqueeRow2, ...marqueeRow2, ...marqueeRow2].map((card, idx) => (
                    <div key={`r2-${idx}`} className={`industry-card-item ${card.theme}`}>
                      <div className="industry-icon-circle">
                        <i className={card.iconClass} />
                      </div>
                      <div className="industry-content">
                        <h4>{card.title}</h4>
                        <p>{card.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END: INDUSTRIES WE SERVE SECTION */}

        {/* REAL UGC VIDEO SHOWCASE GALLERY */}
        <section className="py-20 bg-white text-slate-800 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200">
                Behind The Scenes
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000] tracking-tight mt-3">
                Behind The Scenes: Real UGC Production in Action
              </h2>
              <p className="mt-3 text-base text-[#595858]">
                Real creator studio setups, product demos, kitchen shoots, and live multi-hook direct-response production.
              </p>
            </div>

            <div className="tx-bts-row" role="list">
              {btsTiles.map((tile, idx) => {
                const isMuted = mutedBts[idx] ?? true;
                return (
                  <figure key={idx} className="tx-bts-tile tx-in" role="listitem" data-tx="">
                    <video
                      id={`bts-vid-${idx}`}
                      muted={isMuted}
                      loop
                      playsInline
                      autoPlay
                      preload="none"
                      aria-hidden="true"
                      poster={tile.poster}
                      data-tx-loop={tile.video}
                      src={tile.video}
                    />
                    <span className="tx-bts-rec" aria-hidden="true">REC</span>
                    <figcaption>
                      <b>{tile.title}</b>
                      <span>{tile.subtitle}</span>
                    </figcaption>
                    <button
                      type="button"
                      onClick={() => toggleBtsSound(idx)}
                      className="vsnd-btn"
                      aria-pressed={!isMuted}
                      aria-label={isMuted ? "Turn sound on" : "Mute sound"}
                      style={{ height: '44px', width: '44px', top: '4px', right: '4px' }}
                    >
                      <span className="vsnd-chip" style={{ height: '34px', width: '34px' }}>
                        {isMuted ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-4 h-4 fill-current">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <line x1="22" y1="9.5" x2="17" y2="14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <line x1="17" y1="9.5" x2="22" y2="14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-4 h-4 fill-current">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        )}
                      </span>
                    </button>
                  </figure>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <a
                href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20please%20share%20your%20full%20UGC%20video%20portfolio%20drive%20link."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm border border-slate-200 transition-all shadow-sm"
              >
                <span>Request Full UGC Video Drive Link</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 1. VIDEO PRODUCTION & PORTFOLIO SHOWCASE */}
        <section className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200">
                Featured Work &amp; Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight mt-3">
                Explore Our Video Production &amp; UGC Portfolio
              </h2>
              <p className="mt-4 text-base text-[#595858] leading-relaxed">
                From luxury real estate cinematography to high-converting direct-response commercial video ads, see how our productions drive measurable engagement and scale client revenue.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {videoPortfolioItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group"
                >
                  {/* Video Container */}
                  <div
                    onClick={() => togglePlayPortfolioVideo(item.id)}
                    className="relative aspect-video bg-black overflow-hidden flex items-center justify-center cursor-pointer group/vid"
                  >
                    <video
                      id={item.id}
                      ref={(el) => {
                        if (el) {
                          el.muted = true;
                          el.defaultMuted = true;
                          el.play().catch(() => { });
                        }
                      }}
                      src={item.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onLoadedData={(e) => {
                        e.currentTarget.muted = true;
                        e.currentTarget.play().catch(() => { });
                      }}
                      onCanPlay={(e) => {
                        e.currentTarget.muted = true;
                        e.currentTarget.play().catch(() => { });
                      }}
                      className="w-full h-full object-cover"
                    />

                    {/* Sound Mute/Unmute Toggle Button */}
                    <button
                      type="button"
                      onClick={(e) => togglePortfolioSound(item.id, e)}
                      className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 shadow-md"
                      aria-label={(mutedPortfolio[item.id] ?? true) ? "Unmute video" : "Mute video"}
                    >
                      {(mutedPortfolio[item.id] ?? true) ? (
                        <VolumeX className="w-5 h-5 text-white" />
                      ) : (
                        <Volume2 className="w-5 h-5 text-[#56AAEA]" />
                      )}
                    </button>

                    {/* Play/Pause Overlay Indicator */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlayPortfolioVideo(item.id);
                      }}
                      className={`absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-xl flex items-center justify-center transition-all duration-300 z-10 ${pausedPortfolio[item.id]
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 group-hover/vid:opacity-90 scale-95 group-hover/vid:scale-100'
                        }`}
                      aria-label={pausedPortfolio[item.id] ? "Play video" : "Pause video"}
                    >
                      {pausedPortfolio[item.id] ? (
                        <Play className="w-6 h-6 fill-slate-900 text-slate-900 ml-1" />
                      ) : (
                        <Pause className="w-6 h-6 fill-slate-900 text-slate-900" />
                      )}
                    </button>

                    {/* Category pill */}
                    <div className="absolute top-4 left-4 z-10 pointer-events-none">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/60 text-white backdrop-blur-md border border-white/20">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-[#000000] mb-2.5 group-hover:text-[#56AAEA] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#595858] leading-relaxed mb-6">
                        {item.desc}
                      </p>
                    </div>

                    {/* Metrics Banner */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
                      <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                        <span className="text-[11px] text-slate-500 font-medium block">Views</span>
                        <span className="text-sm font-bold text-slate-900">{item.views}</span>
                      </div>
                      <div className="bg-purple-50/70 rounded-xl p-2.5 text-center">
                        <span className="text-[11px] text-purple-700 font-medium block">Impact</span>
                        <span className="text-sm font-bold text-purple-900">{item.conversion}</span>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                        <span className="text-[11px] text-slate-500 font-medium block">Reach</span>
                        <span className="text-sm font-bold text-slate-900">{item.impressions}</span>
                      </div>
                      <div className="bg-amber-50/70 rounded-xl p-2.5 text-center">
                        <span className="text-[11px] text-amber-700 font-medium block">Return</span>
                        <span className="text-sm font-bold text-amber-900">{item.roi}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. END-TO-END VIDEO PRODUCTION SERVICES */}
        <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200">
                Comprehensive Production
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight mt-3">
                End-to-End Video Production &amp; Post-Production Services
              </h2>
              <p className="mt-4 text-base text-[#595858] leading-relaxed">
                We provide full-spectrum videography, editing, and creative production designed to build brand authority and maximize advertising performance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {videoProductionServices.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <div
                    key={idx}
                    className="relative rounded-3xl bg-white p-7 sm:p-8 border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
                  >
                    {/* Watermark number */}
                    <span className="absolute top-4 right-5 text-4xl font-extrabold text-slate-100 select-none group-hover:text-purple-100/60 transition-colors pointer-events-none">
                      {service.num}
                    </span>

                    <div>
                      {/* Icon Box */}
                      <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#56AAEA] border border-purple-100 flex items-center justify-center p-2.5 shadow-sm shrink-0 mb-5 group-hover:bg-[#56AAEA] group-hover:text-white transition-all">
                        <Icon className="w-5 h-5" />
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-[#000000] group-hover:text-[#56AAEA] transition-colors mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#595858] leading-relaxed mb-6">
                        {service.desc}
                      </p>
                    </div>

                    <a
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#56AAEA] group-hover:text-[#428bca] transition-colors mt-auto pt-2"
                    >
                      <span>Inquire About This Service</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY 3 HOOKS PER VIDEO MATTER */}
        <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200">
                Algorithmic Science
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000] tracking-tight">
                Why 3 Hooks Per Video Matter (and Why We Never Ship Just 1 Cut)
              </h2>
              <p className="text-base text-[#595858] leading-relaxed">
                Over 80% of users drop off before second 3 on Meta and TikTok. If your hook fails, the rest of the ad doesn't matter — your winning product demonstration never gets seen.
              </p>
              <p className="text-base text-[#595858] leading-relaxed">
                When you order 6 videos with Go Ads Live, you don't get 6 creative tests — you get <strong>18 unique creative tests</strong> (6 core video bodies × 3 opening hooks = 18 variations ready for your ad account).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-center">
                  <p className="text-2xl font-extrabold text-[#56AAEA]">6 Videos</p>
                  <p className="text-xs text-[#595858] font-medium mt-1">Core Concepts</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-center">
                  <p className="text-2xl font-extrabold text-[#FAB20A]">3 Hooks</p>
                  <p className="text-xs text-[#595858] font-medium mt-1">Per Concept</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-center">
                  <p className="text-2xl font-extrabold text-emerald-600">18 Cuts</p>
                  <p className="text-xs text-[#595858] font-medium mt-1">Ready to Deploy</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 font-extrabold text-sm">
                  H1
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#000000]">Visual Shock Hook (0–3s)</h3>
                  <p className="text-xs text-[#595858] mt-1 leading-relaxed">
                    A startling physical action, weird camera angle, or dramatic unboxing cut that halts mindless scrolling before the brain can process it is an ad.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#56AAEA] flex items-center justify-center shrink-0 font-extrabold text-sm">
                  H2
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#000000]">Skeptical Reviewer Hook (0–3s)</h3>
                  <p className="text-xs text-[#595858] mt-1 leading-relaxed">
                    "I was 100% sure this brand was fake marketing until I checked the third-party lab test report..." Dismantles buyer cynicism immediately.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-extrabold text-sm">
                  H3
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#000000]">Direct Question &amp; Pain Hook (0–3s)</h3>
                  <p className="text-xs text-[#595858] mt-1 leading-relaxed">
                    "Are you still waking up with dry skin even after applying night cream?" Calls out the high-intent buyer by naming their exact daily frustration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHY CHOOSE OUR VIDEO PRODUCTION SERVICES */}
        <section className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Video showcase & rating badge */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-black aspect-video sm:aspect-[4/3]">
                  <video
                    id="why-choose-video"
                    src="/assets/ugc-video-creation/3.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Rating Badge */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500">
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-base font-extrabold text-slate-900">4.9 / 5.0</span>
                          <span className="text-xs text-slate-500 font-medium">• 120+ Brands</span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">Proven Commercial Retention &amp; Ad ROAS</p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: 4 Benefits */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200">
                    Why Choose Go Ads Live
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000] tracking-tight mt-3">
                    Why Global Brands Choose Us For Video Production
                  </h2>
                  <p className="text-sm sm:text-base text-[#595858] leading-relaxed mt-3">
                    We combine cinematic storytelling with algorithmic direct-response rigor to deliver video creatives that captivate, convert, and retain customers.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  {whyChooseBenefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-purple-200 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#56AAEA] border border-purple-100 flex items-center justify-center mb-3">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-[#000000] mb-1.5">
                        {benefit.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#595858] leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. HOW WE WORK: 4-STEP PRODUCTION WORKFLOW */}
        <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200">
              Our Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#000000] tracking-tight mt-3">
              How We Work: Streamlined 4-Step Production Process
            </h2>
            <p className="mt-4 text-base text-[#595858] leading-relaxed">
              From creative concept discovery to high-impact ad delivery, our transparent workflow guarantees speed, precision, and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative rounded-3xl bg-slate-50/70 p-7 border border-slate-200/90 hover:bg-white hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center font-extrabold text-lg text-slate-900 group-hover:bg-[#56AAEA] group-hover:text-white group-hover:border-[#56AAEA] transition-all mb-5">
                    0{step.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#000000] group-hover:text-[#56AAEA] transition-colors mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#595858] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="w-full h-1 bg-slate-200 rounded-full mt-6 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#7C3AED] to-[#56AAEA] rounded-full group-hover:w-full transition-all duration-500"
                    style={{ width: `${(idx + 1) * 25}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRANSPARENT PRICING SECTION */}
        <section id="pricing" className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200">
                Transparent Pricing
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000] tracking-tight mt-3">
                UGC Ad Pricing: Transparent, No Hidden Fees
              </h2>
              <p className="mt-3 text-base text-[#595858]">
                No surprise creator surcharges. No usage rights renewals. Every batch includes full commercial rights and 3 opening hooks per video.
              </p>
            </div>

            <div className="money-pricing grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {packages.map((pkg, pIdx) => (
                <div
                  key={pIdx}
                  className={`money-pricing-card rounded-3xl bg-white flex flex-col justify-between transition-all duration-300 relative p-7 sm:p-8 ${pkg.popular
                    ? 'featured border-2 border-[#ff6801] shadow-xl shadow-orange-500/10'
                    : 'border border-slate-200/90 shadow-sm hover:shadow-xl'
                    }`}
                >
                  <div>
                    <div className="mb-3">
                      <h3 className="text-2xl font-black text-[#111827] tracking-tight">
                        {pkg.name}
                      </h3>
                    </div>

                    <div className="price mb-6 flex items-baseline gap-1">
                      <span className="text-4xl sm:text-[42px] font-black tracking-tight text-[#ff6801]">
                        {pkg.price}
                      </span>
                      <small className="text-xs sm:text-sm text-slate-500 font-normal">
                        {pkg.period}
                      </small>
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {pkg.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-[13px] sm:text-sm text-slate-700 leading-snug">
                          <FasCheckIcon className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#ff6801] fill-current" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <a
                      href={`https://wa.me/917439469915?text=${encodeURIComponent(pkg.whatsappMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-200 ${pkg.popular
                        ? 'bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white shadow-lg shadow-amber-500/20 hover:scale-[1.02]'
                        : 'bg-amber-50 text-[#d97706] hover:bg-gradient-to-r hover:from-[#d97706] hover:to-[#f5a623] hover:text-white border border-amber-300'
                        }`}
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>{pkg.ctaText}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES WE RUN UGC ADS FOR */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200">
              Category Specialization
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#000000] tracking-tight mt-3">
              Industries We Run UGC Ads For
            </h2>
            <p className="mt-2 text-sm text-[#595858]">
              Tailored creator demographics, script angles, and pacing for high-converting physical &amp; digital categories.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {industries.map((ind, iIdx) => (
              <span
                key={iIdx}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#595858] hover:border-[#56AAEA] hover:text-[#56AAEA] hover:shadow-sm transition-all cursor-default"
              >
                {ind}
              </span>
            ))}
          </div>
        </section>

        {/* FAQS SECTION */}
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56AAEA] px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200">
                Common Inquiries
              </span>
              <h2 className="text-3xl font-extrabold text-[#000000] tracking-tight mt-3">
                FAQs: UGC Ads in India
              </h2>
              <p className="mt-2 text-sm text-[#595858]">
                Everything you need to know about pricing, production timelines, creator selection, and ad rights.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-bold text-[#000000] text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#56AAEA] transition-transform duration-200 shrink-0 ${activeFaq === idx ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {activeFaq === idx && (
                    <div className="px-6 pb-5 pt-1 text-[#595858] text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM HIGH-CONVERTING CTA BANNER */}
        <section className="py-20 bg-white border-t border-slate-100 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-br from-[#0B081E] via-[#120A2E] to-[#1E1145] text-white p-10 sm:p-14 text-center relative overflow-hidden shadow-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/60 border border-purple-400/30 text-purple-200 text-xs font-bold">
                Ready to Upgrade Your Creative Engine?
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
                Ready to Cut Your Meta CPA and Scale ROAS?
              </h2>

              <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                Message us on WhatsApp with your website URL. Our creative growth strategist will send you 3 custom hook concepts for your top-selling product within 24 hours.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a
                  href="https://wa.me/917439469915?text=Hi%20Go%20Ads%20Live,%20I%20want%20to%20get%203%20free%20UGC%20hook%20concepts%20for%20my%20brand."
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
