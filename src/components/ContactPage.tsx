import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Headphones, 
  X, 
  MessageCircle,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';

export const ContactPage: React.FC = () => {
  // Main form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Meta Ads',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Quick Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Meta Ads',
    message: ''
  });

  // Services list matching GoAds Live core offerings
  const serviceOptions = [
    'Meta Ads (Facebook & Instagram Scaling)',
    'Google Ads (Search, Shopping & PMax)',
    'UGC Video Creation (High-Converting Creatives)',
    'Website Development (Speed & Conversion Focused)',
    'Social Media Marketing (Brand Building & Engagement)',
    'SEO Services (Search Engine Optimization)'
  ];

  // Handle Main Form Submission
  const handleMainSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = 
`*New Consultation Request - GoAdsLive*

 Name: ${formData.name}
 Email: ${formData.email}
 Phone: ${formData.phone}
 Service: ${formData.service}

 Project Details:
${formData.message}`;

    const whatsappURL = `https://wa.me/917439469915?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        service: 'Meta Ads',
        phone: '',
        message: ''
      });
    }, 4000);
  };

  // Handle Modal Form Submission
  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = 
`* New Consultation Request*

 Name : ${modalData.name}
 Mobile : ${modalData.phone}
 Email : ${modalData.email}
 Service : ${modalData.service}

Project Details :
${modalData.message}`;

    const url = `https://wa.me/917439469915?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
    setIsModalOpen(false);
  };

  // ESC key listener for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9FF] text-slate-900 flex flex-col font-sans selection:bg-[#FAB20A] selection:text-black">
      {/* 1. Global Navigation Header */}
      <Header />

      <main className="flex-grow bg-[#FAF9FF]">
        {/* 2. Hero Header / Breadcrumb Section */}
        <section className="relative pt-12 pb-16 overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#FAF9FF] to-[#FAF9FF] border-b border-[#ECECF1]">
          {/* Subtle Ambient Decorative Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-64 bg-purple-200/30 blur-[100px] pointer-events-none rounded-full" />
          <div className="absolute top-10 right-10 w-60 h-60 bg-[#FAB20A]/15 blur-[90px] pointer-events-none rounded-full" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-slate-500 mb-5">
              <a href="/" className="hover:text-purple-700 transition-colors">Home</a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-purple-700 font-semibold">Contact Us</span>
            </div>

            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider shadow-sm">
                <span>Let's Grow Together</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                Digital Marketing Agency Contact &amp; <br className="hidden sm:inline" />
                <span className="text-[#f5a623]">
                  Performance Growth Consultation
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Ready to hire a digital marketing agency that delivers measurable business outcomes? Connect with GoAdsLive to schedule your digital marketing consultation. We engineer tailored digital marketing services for businesses looking to scale through <a href="/services/meta-ads" className="text-amber-600 font-semibold hover:underline">Meta Ads</a>, <a href="/services/google-ads" className="text-amber-600 font-semibold hover:underline">Google Ads</a>, and <a href="/services/seo-services" className="text-amber-600 font-semibold hover:underline">SEO services</a>.
              </p>

              {/* Quick Trust Highlights */}
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs text-slate-700">
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                  <Clock className="w-4 h-4 text-[#FAB20A]" />
                  <span>Response Time: <strong className="text-slate-900">&lt; 15 Mins</strong></span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                  <Globe className="w-4 h-4 text-[#FAB20A]" />
                  <span>Serving: <strong className="text-slate-900">India • Dubai • USA • Canada</strong></span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-slate-800">100% Data-Driven &amp; Transparent</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Main 2-Column Contact Section */}
        <section className="py-14 sm:py-20 relative z-10 bg-[#FAF9FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              
              {/* LEFT COLUMN: Consultation Form (7 Cols) */}
              <div className="lg:col-span-7">
                <div className="bg-white border border-[#ECECF1] rounded-3xl p-6 sm:p-10 shadow-[0_10px_30px_-10px_rgba(114,0,251,0.05)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

                  <div className="mb-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-700 block mb-1.5">
                      Let's Grow Together
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                      Schedule a Performance Marketing Consultation
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Looking to hire a digital marketing agency with proven ROI? Tell us about your business goals and get a customized audit across your paid media, tracking funnels, and conversion assets.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-3 animate-in fade-in zoom-in-95">
                      <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                      <h3 className="text-xl font-bold text-slate-900">Thank You! Redirecting to WhatsApp...</h3>
                      <p className="text-sm text-emerald-800">
                        Our growth strategist has received your details and is connecting with you now.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleMainSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Your Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Zeeshan Aziz"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border border-[#ECECF1] text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] focus:ring-2 focus:ring-[#FAB20A]/20 transition-all text-sm font-medium"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Business Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="growth@yourbrand.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border border-[#ECECF1] text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] focus:ring-2 focus:ring-[#FAB20A]/20 transition-all text-sm font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Service Required */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Service Required <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border border-[#ECECF1] text-slate-900 focus:bg-white focus:outline-none focus:border-[#FAB20A] focus:ring-2 focus:ring-[#FAB20A]/20 transition-all text-sm font-medium"
                          >
                            {serviceOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Phone / WhatsApp Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 97482 28157"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border border-[#ECECF1] text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] focus:ring-2 focus:ring-[#FAB20A]/20 transition-all text-sm font-medium"
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Project Details &amp; Marketing Goals
                        </label>
                        <textarea
                          rows={5}
                          required
                          placeholder="Tell us about your project, current ad spend, target ROAS, or business scaling requirements..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border border-[#ECECF1] text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] focus:ring-2 focus:ring-[#FAB20A]/20 transition-all text-sm font-medium resize-none"
                        />
                      </div>

                      {/* Submit CTA */}
                      <div>
                        <button
                          type="submit"
                          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-extrabold text-base tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                        >
                          <MessageCircle className="w-5 h-5 fill-current text-white" />
                          <span>Get Free Consultation On WhatsApp</span>
                          <ArrowUpRight className="w-5 h-5" />
                        </button>
                        <p className="text-center text-xs text-slate-500 mt-3 flex items-center justify-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>Direct founder response &bull; No obligation &bull; 100% confidential</span>
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN: Contact Details & Office (5 Cols) */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-700 block mb-1.5">
                    Contact Information
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                    Let's Discuss Your Next Growth Campaign
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Connect with GoAdsLive for Meta Ads, Google Ads, SEO, Influencer Marketing, AI Content Creation, Branding, and full-funnel Performance Marketing.
                  </p>
                </div>

                {/* Info Cards Grid */}
                <div className="space-y-3.5">
                  
                  {/* Phone */}
                  <a
                    href="tel:+917439469915"
                    className="group block p-5 rounded-2xl bg-white border border-[#ECECF1] hover:border-[#FAB20A] hover:shadow-[0_15px_30px_-10px_rgba(250,178,10,0.15)] transition-all duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FAB20A] to-amber-500 flex items-center justify-center text-slate-950 shadow-sm group-hover:scale-105 transition-transform flex-shrink-0">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Call Us Anytime
                        </div>
                        <div className="text-base sm:text-lg font-bold text-slate-900 mt-0.5 tracking-tight group-hover:text-purple-700 transition-colors">
                          +91-07439469915
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Alt: +91-9748228157 (10:00 AM – 8:00 PM IST)
                        </div>
                      </div>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:GOADSLIVE002@GMAIL.COM"
                    className="group block p-5 rounded-2xl bg-white border border-[#ECECF1] hover:border-[#FAB20A] hover:shadow-[0_15px_30px_-10px_rgba(250,178,10,0.15)] transition-all duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform flex-shrink-0">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Email Address
                        </div>
                        <div className="text-base sm:text-lg font-bold text-slate-900 mt-0.5 tracking-tight group-hover:text-purple-700 transition-colors truncate">
                          GOADSLIVE002@GMAIL.COM
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Send RFP or marketing deck for review
                        </div>
                      </div>
                    </div>
                  </a>

                  {/* Office Location */}
                  <div className="p-5 rounded-2xl bg-white border border-[#ECECF1] shadow-[0_10px_30px_-10px_rgba(114,0,251,0.05)]">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shadow-sm flex-shrink-0">
                        <MapPin className="w-6 h-6 text-[#f5a623]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Office Location (HQ)
                        </div>
                        <div className="text-sm font-semibold text-slate-800 mt-1 leading-relaxed">
                          1c, Circus Market Pl, Lower Range, Beck Bagan, Ballygunge, Kolkata, West Bengal 700017, India
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Global Presence */}
                  <div className="p-5 rounded-2xl bg-white border border-[#ECECF1] shadow-[0_10px_30px_-10px_rgba(114,0,251,0.05)]">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shadow-sm flex-shrink-0">
                        <Globe className="w-6 h-6 text-[#f5a623]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Global Presence
                        </div>
                        <div className="text-sm font-bold text-slate-900 mt-1">
                          India &bull; Dubai &bull; USA &bull; Canada
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Campaign management across IST, GST, EST &amp; PST
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. Interactive Google Map Section */}
        <section className="pb-16 sm:pb-24 relative z-10 bg-[#FAF9FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-[#ECECF1] rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(114,0,251,0.05)] p-2 sm:p-3">
              <div className="px-4 py-3 flex items-center justify-between border-b border-slate-100 mb-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800">
                  <MapPin className="w-4 h-4 text-[#FAB20A]" />
                  <span>GO ADS LIVE DIGITAL MARKETING AGENCY &bull; Beck Bagan, Kolkata</span>
                </div>
                <a 
                  href="https://maps.google.com/?q=GO+ADS+LIVE+DIGITAL+MARKETING+AGENCY+Kolkata" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-xs text-purple-700 hover:text-[#FAB20A] flex items-center gap-1 font-semibold transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              
              <div className="w-full h-[400px] sm:h-[450px] rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.0412948183625!2d88.363579!3d22.5401258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8efa41d2dcaa22df%3A0x97be7e3756ef27dd!2sGO%20ADS%20LIVE%20DIGITAL%20MARKETING%20AGENCY!5e0!3m2!1sen!2sin!4v1780150707559!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="GoAds Live Location Map"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Global Footer */}
      <Footer />

      {/* 6. Floating Contact Quick Buttons (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
        {/* Floating WhatsApp */}
        <a
          href="https://wa.me/917439469915"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-xl shadow-emerald-500/40 hover:scale-110 transition-all duration-200"
        >
          <MessageCircle className="w-7 h-7 fill-current" />
        </a>

        {/* Floating Call */}
        <a
          href="tel:+917439469915"
          aria-label="Direct Phone Call"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-[#FAB20A] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/40 hover:scale-110 transition-all duration-200"
        >
          <Phone className="w-6 h-6 fill-current" />
        </a>
      </div>

      {/* 7. Sticky Consultation Pill (Bottom-Left) */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 hover:from-purple-800 hover:to-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-2xl shadow-purple-900/40 border border-white/20 hover:scale-105 transition-all duration-200 cursor-pointer"
      >
        <Headphones className="w-4 h-4 text-[#FAB20A]" />
        <span>Get Free Consultation</span>
      </button>

      {/* 8. Quick Consultation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-lg rounded-3xl bg-[#ffffff] border border-slate-200 p-6 sm:p-8 shadow-2xl shadow-slate-900/30 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2">
                <span>Free Strategy Session</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Grow Your Business With <br />
                <span className="text-purple-700">Digital Marketing</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Get a customized growth audit from our performance marketing experts.
              </p>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={modalData.name}
                    onChange={(e) => setModalData({ ...modalData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] text-sm font-medium"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="Mobile Number *"
                    value={modalData.phone}
                    onChange={(e) => setModalData({ ...modalData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] text-sm font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={modalData.email}
                    onChange={(e) => setModalData({ ...modalData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] text-sm font-medium"
                  />
                </div>
                <div>
                  <select
                    value={modalData.service}
                    onChange={(e) => setModalData({ ...modalData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-[#FAB20A] text-sm font-medium"
                  >
                    <option value="Meta Ads (Facebook & Instagram Scaling)">Meta Ads (Facebook &amp; Instagram Scaling)</option>
                    <option value="Google Ads (Search, Shopping & PMax)">Google Ads (Search, Shopping &amp; PMax)</option>
                    <option value="UGC Video Creation (High-Converting Creatives)">UGC Video Creation (High-Converting Creatives)</option>
                    <option value="Website Development (Speed & Conversion Focused)">Website Development (Speed &amp; Conversion Focused)</option>
                    <option value="Social Media Marketing (Brand Building & Engagement)">Social Media Marketing (Brand Building &amp; Engagement)</option>
                    <option value="SEO Services (Search Engine Optimization)">SEO Services (Search Engine Optimization)</option>
                  </select>
                </div>
              </div>

              <div>
                <textarea
                  rows={3}
                  placeholder="Tell Us About Your Project"
                  value={modalData.message}
                  onChange={(e) => setModalData({ ...modalData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#FAB20A] text-sm font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-extrabold text-sm tracking-wide shadow-lg shadow-amber-500/20 hover:scale-[1.01] transition-all cursor-pointer"
              >
                Get Free Consultation On WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
