import React from 'react';
import { Quote, ShieldCheck } from 'lucide-react';

export const Review: React.FC = () => {
  return (
    <section id="review" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-[#FAF9FF] border border-purple-100 p-8 sm:p-12 md:p-16 shadow-lg shadow-purple-900/5 relative overflow-hidden">
          {/* Subtle quote watermark */}
          <Quote className="absolute -bottom-6 -right-6 w-44 h-44 text-purple-100/60 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
            
            {/* Circular Founder Avatar */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#120A2E] to-[#4C1D95] p-1 shadow-xl shadow-purple-950/20">
                <div className="w-full h-full rounded-full bg-[#120A2E] flex items-center justify-center text-white border-2 border-[#FAB20A]/60">
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-[#FAB20A]">
                    ZA
                  </span>
                </div>
              </div>
            </div>

            {/* Testimonial Quote & Info */}
            <div className="space-y-5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-purple-700" />
                Founder Commitment
              </div>

              <blockquote className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#110A2E] leading-snug tracking-tight">
                "I look after every account myself. No juniors, no handoffs. If your marketing isn't making money, I want to know before you do."
              </blockquote>

              <div className="pt-2">
                <div className="text-lg font-extrabold text-slate-900">
                  Zeeshan Aziz
                </div>
                <div className="text-sm font-semibold text-[#FAB20A] mt-0.5">
                  Founder &amp; CEO, Go Ads Live
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Founder-led performance agency scaling brands across India, Australia &amp; Global Markets
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
