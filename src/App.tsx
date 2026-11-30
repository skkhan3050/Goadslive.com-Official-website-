import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Statistics } from './components/Statistics';
import { TrustedBrands } from './components/TrustedBrands';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { FounderTestimonials } from './components/FounderTestimonials';
import { AdAccounts } from './components/AdAccounts';
import { WorkShowcase } from './components/WorkShowcase';
import { AboutAgencySection } from './components/AboutAgencySection';
import { Process } from './components/Process';
import { Locations } from './components/Locations';
import { Review } from './components/Review';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#FAF9FF] text-slate-900 flex flex-col font-sans">
      {/* 1. Navigation Header */}
      <Header />

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Performance Statistics */}
        <Statistics />

        {/* 4. Trusted Brands */}
        <TrustedBrands />

        {/* 5. Performance Marketing Services */}
        <Services />

        {/* 6. Performance Marketing Results */}
        <CaseStudies />

        {/* 7. Founder Testimonials */}
        <FounderTestimonials />

        {/* 8. Big Budget Ad Accounts */}
        <AdAccounts />

        {/* 9. Omnichannel Work Showcase: UGC Videos, SEO Dashboards & Web Projects */}
        <WorkShowcase />

        {/* 10. The Go Ads Live Standard: Founder Mission, 4 Pillars & Code of Ethics */}
        <AboutAgencySection />

        {/* 11. How Our Performance Marketing Agency Works */}
        <Process />

        {/* 11. Performance Marketing Agency for India, Australia and New Zealand */}
        <Locations />

        {/* 12. Founder Testimonial / Review */}
        <Review />

        {/* 13. Performance Marketing Agency FAQs */}
        <FAQ />

        {/* 14. Final CTA */}
        <FinalCTA />
      </main>

      {/* 15. Footer */}
      <Footer />
    </div>
  );
}

export default App;
