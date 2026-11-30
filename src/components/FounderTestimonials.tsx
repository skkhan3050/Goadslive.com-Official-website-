import React, { useState } from 'react';
import { Play, Pause, ArrowUpRight, Volume2, Star, CheckCircle } from 'lucide-react';

export const FounderTestimonials: React.FC = () => {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  const testimonials = [
    {
      id: 1,
      founder: 'Shruti Sharma',
      role: 'Founder & Creative Director',
      brand: 'Aavya Ethnic Couture',
      growth: '₹2.8L → ₹31.4L / month',
      roas: '9.44X Peak ROAS',
      quote: 'We were burned by two agencies before meeting the Go Ads Live team. They restructured our entire catalog ads and we broke all our festive revenue records without burning cash.',
      bgGradient: 'from-amber-900/80 via-purple-900/70 to-slate-950',
      avatarInitial: 'SS',
      verified: true
    },
    {
      id: 2,
      founder: 'Rohan Mehra',
      role: 'Co-Founder & CEO',
      brand: 'Northstar Apparel (AUS & NZ)',
      growth: '$14K → $185K AUD / month',
      roas: '4.82X Blended ROAS',
      quote: 'Direct founder attention is the real differentiator. Whenever we launch a new drop, the campaigns are tuned in real time. Our acquisition cost in Australia dropped by 28%.',
      bgGradient: 'from-blue-950/80 via-purple-950/80 to-slate-950',
      avatarInitial: 'RM',
      verified: true
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-[#FAF9FF] relative border-t border-purple-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading and Context */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
              Real Brand Operators
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight">
              Hear it from the founders
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              No scripts and no paid celebrity endorsements. These are real D2C brand founders sharing the exact revenue numbers, scaling friction, and bottom-line profit unlocked with Go Ads Live.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200"
              >
                <span>Book a Call With Our Founder</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-4 border-t border-purple-100 flex items-center gap-3 text-xs text-slate-500">
              <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Full unedited video case studies available upon request</span>
            </div>
          </div>

          {/* Right Column: Two Portrait Video Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-3xl overflow-hidden border border-purple-200/80 shadow-xl bg-slate-900 flex flex-col justify-between aspect-[9/13] max-w-sm mx-auto w-full transition-all duration-300 hover:shadow-2xl hover:shadow-purple-900/30 hover:-translate-y-1"
              >
                {/* Background Art / Simulated Video Frame */}
                <div className={`absolute inset-0 bg-gradient-to-t ${item.bgGradient} opacity-90 group-hover:scale-105 transition-transform duration-500`} />
                <div className="absolute inset-0 bg-radial-gradient from-purple-500/10 via-transparent to-black/80" />

                {/* Top Bar of Video Card */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-[11px] font-semibold text-white border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    Founder Story
                  </span>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                      {item.roas}
                    </span>
                  </div>
                </div>

                {/* Center Play Button Overlay */}
                <div className="relative z-10 flex flex-col items-center justify-center p-4">
                  <button
                    onClick={() => setPlayingVideo(playingVideo === item.id ? null : item.id)}
                    className="w-16 h-16 rounded-full bg-white/90 hover:bg-white text-purple-900 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-200"
                    aria-label={`Play story of ${item.founder}`}
                  >
                    {playingVideo === item.id ? (
                      <Pause className="w-7 h-7 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 fill-current translate-x-0.5" />
                    )}
                  </button>
                  <span className="text-[11px] text-white/80 font-medium mt-2 bg-black/40 px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                    {playingVideo === item.id ? 'Playing Testimonial' : 'Watch Story (1:45)'}
                  </span>
                </div>

                {/* Bottom Details */}
                <div className="relative z-10 p-5 bg-gradient-to-t from-black via-black/80 to-transparent pt-8 text-left">
                  <p className="text-xs text-slate-200 italic line-clamp-3 mb-3 leading-relaxed">
                    "{item.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-xs border border-white/30">
                      {item.avatarInitial}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-1">
                        {item.founder}
                        {item.verified && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <div className="text-[11px] text-purple-300 font-medium">
                        {item.role} • {item.brand}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        Scale: {item.growth}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
