import React from 'react';
import { TrendingUp, ArrowUpRight, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  return (
    <section id="results" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            Proof of Work
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110A2E] tracking-tight leading-tight">
            Performance marketing results from real ad accounts
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Unedited numbers straight from Meta Ads Manager and Google Ads. No hypothetical models, no vanity reach — just actual bottom-line revenue and proven ROAS.
          </p>
        </div>

        {/* Case Study 1: Large Featured Result */}
        <div className="mb-14 rounded-3xl bg-[#FAF9FF] border border-purple-100 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Dashboard Visual */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-purple-200/60 p-5 shadow-lg shadow-purple-900/5">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 text-xs text-slate-500 font-semibold">
                <span className="flex items-center gap-2 text-slate-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  Meta Ads Manager • Ethnic Wear Campaign
                </span>
                <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded">Verified Campaign Export</span>
              </div>
              
              {/* Data Table Mockup */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-semibold text-[11px] uppercase">
                      <th className="pb-2">Campaign Name</th>
                      <th className="pb-2 text-right">Amount Spent</th>
                      <th className="pb-2 text-right">Purchases</th>
                      <th className="pb-2 text-right">Purchase Value</th>
                      <th className="pb-2 text-right text-emerald-600 font-bold">ROAS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-2.5 font-bold text-slate-900">ASC_Scale_Festive_Sarees</td>
                      <td className="py-2.5 text-right font-mono">₹1,84,200</td>
                      <td className="py-2.5 text-right font-mono">1,640</td>
                      <td className="py-2.5 text-right font-mono text-purple-900 font-bold">₹18,22,400</td>
                      <td className="py-2.5 text-right font-extrabold text-emerald-600">9.89X</td>
                    </tr>
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-2.5 font-bold text-slate-900">DABA_Catalog_Lehengas</td>
                      <td className="py-2.5 text-right font-mono">₹92,410</td>
                      <td className="py-2.5 text-right font-mono">780</td>
                      <td className="py-2.5 text-right font-mono text-purple-900 font-bold">₹8,44,120</td>
                      <td className="py-2.5 text-right font-extrabold text-emerald-600">9.13X</td>
                    </tr>
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-2.5 font-bold text-slate-900">Retargeting_VIP_CartAbandon</td>
                      <td className="py-2.5 text-right font-mono">₹46,300</td>
                      <td className="py-2.5 text-right font-mono">420</td>
                      <td className="py-2.5 text-right font-mono text-purple-900 font-bold">₹3,81,770</td>
                      <td className="py-2.5 text-right font-extrabold text-emerald-600">8.24X</td>
                    </tr>
                    <tr className="bg-purple-50/70 font-bold text-slate-900">
                      <td className="py-3 font-extrabold text-purple-950">Blended Total (30 Days)</td>
                      <td className="py-3 text-right font-mono">₹3,22,910</td>
                      <td className="py-3 text-right font-mono">2,840</td>
                      <td className="py-3 text-right font-mono text-purple-900 font-extrabold">₹30,48,290</td>
                      <td className="py-3 text-right text-emerald-600 font-black text-sm">9.44X</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase font-extrabold tracking-wider text-purple-700 bg-purple-100/70 px-3 py-1 rounded-full">
                Fashion & Ethnic Wear Case
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
                Scaled ethnic label from ₹2L to ₹30L/month at a sustained 9.44X ROAS
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Before partnering with Go Ads Live, this brand suffered from audience fatigue and unpredictable return rates. By restructuring the account into Meta Advantage+ shopping funnels and testing regional festive video hooks, we achieved 15x scale within 90 days while dropping CAC by 24%.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-400 font-medium">Total Spend</div>
                  <div className="text-xl font-black text-slate-900">₹3.22 Lakhs</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-400 font-medium">Total Revenue</div>
                  <div className="text-xl font-black text-purple-700">₹30.48 Lakhs</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Case Study 2: Reversed Layout */}
        <div className="mb-14 rounded-3xl bg-[#FAF9FF] border border-purple-100 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Content Side */}
            <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
              <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-700 bg-indigo-100/70 px-3 py-1 rounded-full">
                Australia & New Zealand E-commerce
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
                Scaled Australian apparel label to $185K monthly revenue at 4.82X ROAS
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Navigating the Australian and Kiwi markets requires localized currency positioning, tailored shipping assurances, and rapid seasonal hooks. We combined high-intent Google Search with dynamic catalog video creatives on Meta to capture high-AOV customers.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-400 font-medium">Ad Spend (AUD)</div>
                  <div className="text-xl font-black text-slate-900">$38,420</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-400 font-medium">Revenue (AUD)</div>
                  <div className="text-xl font-black text-emerald-600">$185,210</div>
                </div>
              </div>
            </div>

            {/* Dashboard Visual */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-purple-200/60 p-5 shadow-lg shadow-purple-900/5 order-1 lg:order-2">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 text-xs text-slate-500 font-semibold">
                <span className="flex items-center gap-2 text-slate-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                  Google & Meta Blended • AUD Account
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">Australia & NZ Traffic</span>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-center">
                  <div className="text-[11px] text-slate-400">Total Orders</div>
                  <div className="text-lg font-bold text-slate-900">1,248</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-center">
                  <div className="text-[11px] text-slate-400">Average Order Value</div>
                  <div className="text-lg font-bold text-slate-900">$148.40 AUD</div>
                </div>
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 text-center">
                  <div className="text-[11px] text-emerald-700 font-semibold">Average ROAS</div>
                  <div className="text-lg font-extrabold text-emerald-600">4.82X</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-xs space-y-2">
                <div className="flex justify-between text-slate-400">
                  <span>Google Ads PMax (AUD)</span>
                  <span className="text-emerald-400 font-bold">$94,200 Rev • 5.12X ROAS</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Meta Advantage+ (AUD)</span>
                  <span className="text-emerald-400 font-bold">$91,010 Rev • 4.54X ROAS</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3 Additional Case Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">Fine & Silver Jewellery</span>
            <h4 className="text-lg font-bold text-slate-900 mt-3 mb-2">Prepaid Conversion Lift</h4>
            <div className="space-y-1 text-sm text-slate-600 mb-4">
              <div className="flex justify-between"><span>Revenue:</span> <strong className="text-slate-900">₹18.50 Lakhs</strong></div>
              <div className="flex justify-between"><span>ROAS:</span> <strong className="text-emerald-600 font-bold">6.24X</strong></div>
              <div className="flex justify-between"><span>Prepaid %:</span> <strong className="text-purple-700">76% (+31%)</strong></div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
              Fixed RTO losses through automated WhatsApp confirmation funnels and upfront prepaid discounts.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">Contemporary Menswear</span>
            <h4 className="text-lg font-bold text-slate-900 mt-3 mb-2">Scale Across Metros</h4>
            <div className="space-y-1 text-sm text-slate-600 mb-4">
              <div className="flex justify-between"><span>Revenue:</span> <strong className="text-slate-900">₹42.10 Lakhs</strong></div>
              <div className="flex justify-between"><span>ROAS:</span> <strong className="text-emerald-600 font-bold">5.80X</strong></div>
              <div className="flex justify-between"><span>Monthly Orders:</span> <strong className="text-purple-700">3,420</strong></div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
              Deployed dynamic lookalikes and UGC aesthetic video reels targeting Delhi, Mumbai, and Bengaluru.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">Home Décor & Accents</span>
            <h4 className="text-lg font-bold text-slate-900 mt-3 mb-2">High AOV Scaling</h4>
            <div className="space-y-1 text-sm text-slate-600 mb-4">
              <div className="flex justify-between"><span>Revenue:</span> <strong className="text-slate-900">₹24.80 Lakhs</strong></div>
              <div className="flex justify-between"><span>ROAS:</span> <strong className="text-emerald-600 font-bold">4.92X</strong></div>
              <div className="flex justify-between"><span>Average Basket:</span> <strong className="text-purple-700">₹4,850</strong></div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
              Utilized Google Shopping feeds alongside Meta catalog retargeting to cross-sell bundle collections.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#110A2E] hover:bg-purple-950 text-white font-bold text-sm shadow-md transition-all duration-200"
          >
            <span>See What We Can Do For Your Account</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
