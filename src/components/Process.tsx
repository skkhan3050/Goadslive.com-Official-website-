import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Audit & Unit Economics',
      description: 'We audit past campaigns, attribution accuracy, pixel health, and net margins to pinpoint exactly where money is bleeding.',
      points: ['Full ad account diagnostic', 'Attribution & CAPI check', 'Break-even ROAS modeling']
    },
    {
      number: '02',
      title: 'Creative Engine & Funnels',
      description: 'We produce high-hook video creatives, static variations, and optimize your Shopify checkout to ensure traffic actually converts.',
      points: ['Scripting & video production', 'Dynamic product catalog feeds', 'Frictionless checkout fixes']
    },
    {
      number: '03',
      title: 'Systematic Scaling',
      description: 'We deploy broad targeting architectures on Meta and high-intent Google PMax campaigns, testing fresh hooks continuously.',
      points: ['Advantage+ shopping rollout', 'High-intent search capture', 'Budget scale on winning ads']
    },
    {
      number: '04',
      title: 'Daily Optimization & Profit',
      description: 'Direct founder oversight every day. We scale profitable winners, kill fatigued ads, and report real net contribution margin.',
      points: ['Daily bid & budget pacing', 'RTO & COD reduction', 'Transparent live reporting']
    }
  ];

  return (
    <section id="process" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            Execution Roadmap
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight">
            How our performance marketing agency works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A repeatable, transparent 4-stage growth framework that turns uncertain ad spend into predictable revenue.
          </p>
        </div>

        {/* 4 Steps Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-2xl bg-[#FAF9FF] border border-purple-100 p-6 sm:p-7 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:shadow-purple-900/5 hover:border-purple-200 transition-all duration-300 relative group"
            >
              <div>
                {/* Step Number Badge */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl sm:text-4xl font-black text-purple-600/40 group-hover:text-purple-600 font-mono transition-colors">
                    {step.number}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-600"></div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 tracking-tight">
                  {step.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>

              {/* Sub-points */}
              <div className="space-y-2 pt-4 border-t border-purple-100/60">
                {step.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
