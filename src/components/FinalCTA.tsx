import React from 'react';
import { ArrowUpRight, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#0b081e] relative overflow-hidden text-white border-t border-slate-800">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/60 border border-purple-700/50 text-purple-300 text-xs font-bold uppercase tracking-wider mb-6">
          <ShieldCheck className="w-4 h-4 text-purple-400" />
          Zero Obligation Discovery Audit
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Let's find out what's holding your brand back.
        </h2>

        <p className="mt-6 text-base sm:text-lg md:text-xl text-purple-200/80 max-w-2xl mx-auto font-normal leading-relaxed">
          Book a free 30-minute growth diagnostic. We will review your ad managers, pinpoint wasted media spend, inspect your Shopify checkout, and hand you a crystal-clear scaling plan.
        </p>

        {/* Dual CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://calendly.com"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white text-base font-bold shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200"
          >
            <span>Book a Free Strategy Call</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white text-base font-semibold border border-purple-400/30 backdrop-blur-sm transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-10 pt-8 border-t border-purple-900/50 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-purple-300/80 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Direct founder consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Strict NDA & data confidentiality</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>No high-pressure sales pitch</span>
          </div>
        </div>

      </div>
    </section>
  );
};
