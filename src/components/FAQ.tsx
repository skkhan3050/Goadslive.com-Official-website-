import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowUpRight } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What makes Go Ads Live different from traditional digital marketing agencies?',
      answer: 'Most agencies sell you on the senior partner, only to immediately delegate your account to fresh interns or junior executives who simply recycle basic ad sets. At Go Ads Live, our founders personally manage and optimize your ad accounts. We prioritize net contribution profit and sustainable ROAS over vanity reach, and we work on flexible month-to-month terms without locking you into predatory contracts.'
    },
    {
      question: 'Do you work with ecommerce brands outside of India?',
      answer: 'Yes. We actively manage and scale ecommerce brands across India, Australia, and New Zealand. For our Australian and Kiwi partners, all strategy sessions, reporting meetings, and Slack communications are conducted directly within local AEST/AEDT and NZST business hours, with full support for AUD and NZD ad accounts.'
    },
    {
      question: 'What is your pricing and contract model?',
      answer: 'We operate with full transparency. We charge a flat monthly retainer or a hybrid retainer plus performance bonus once agreed ROAS milestones are hit. We do not lock our clients into rigid 6 or 12-month lock-in contracts; after the initial setup sprint, we work on a 30-day rolling basis because our retention is driven by profitable results.'
    },
    {
      question: 'How quickly can we expect to see results on our ad accounts?',
      answer: 'For established stores with historical data and clean tracking, structural optimizations (fixing broken audiences, launching Advantage+ catalogs, and creative hook tests) often yield efficiency improvements within the first 14 to 21 days. For new collections or cross-border launches, we spend the first 30 days testing unit economics and dialling in target CPA before aggressive budget scaling.'
    },
    {
      question: 'What minimum monthly ad spend do you require?',
      answer: 'To gather statistically significant data on Meta and Google Ads, we recommend a minimum monthly media budget of ₹1.5L to ₹2L in India, or $3,500 AUD/NZD in Australia and New Zealand. This ensures sufficient conversion volume for algorithmic learning and rapid creative testing.'
    },
    {
      question: 'What happens during the free 30-minute strategy call?',
      answer: 'You will speak directly with our founder. We review your current ad manager dashboards, audit your conversion tracking and pixel setup, inspect your Shopify checkout funnel, and highlight the exact bottlenecks holding your ROAS back. There is zero high-pressure sales pitch — you leave with actionable insights whether you choose to partner with us or not.'
    }
  ];

  return (
    <section id="faqs" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading and Support */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" />
              Frequently Asked Questions
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight">
              Digital Marketing Agency &amp; Performance FAQs
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Clear answers regarding our founder-led digital marketing company model, full service digital marketing services, ad spend thresholds, cross-border operations, and how we measure bottom-line success.
            </p>

            <div className="p-6 rounded-2xl bg-[#FAF9FF] border border-purple-100 space-y-3">
              <div className="text-sm font-bold text-slate-900">Have a specific question about your brand?</div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Connect directly with our digital marketing experts to discuss your ad accounts, margins, or international scaling roadmap.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors pt-1"
              >
                <span>Book a free strategy consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`rounded-2xl transition-all duration-200 border ${
                    isOpen
                      ? 'bg-[#FAF9FF] border-purple-300 shadow-md shadow-purple-900/5'
                      : 'bg-white border-slate-200 hover:border-purple-200'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-purple-600 text-white rotate-180'
                          : 'bg-purple-50 text-purple-700'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-purple-100/60 pt-4 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
