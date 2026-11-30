import React, { useState, useEffect, useRef } from 'react';

export const Hero: React.FC = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Meta Ads (Facebook & Instagram Scaling)'
  ]);
  const [submitted, setSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => { });
    }
  }, []);

  const servicesList = [
    'Meta Ads (Facebook & Instagram Scaling)',
    'Google Ads (Search, Shopping & PMax)',
    'UGC Video Creation (High-Converting Creatives)',
    'Website Development (Speed & Conversion Focused)',
    'Social Media Marketing (Brand Building & Engagement)',
    'SEO Services (Search Engine Optimization)'
  ];

  const [formData, setFormData] = useState({
    name: '',
    country_code: '+91',
    phone_number: '',
    email: '',
    city: '',
    marketing_budget: '',
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== service));
      }
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const getDropdownLabel = () => {
    if (selectedServices.length === 0) {
      return 'Select Service';
    }
    if (selectedServices.length === 1) {
      return selectedServices[0];
    }
    if (selectedServices.length === 2) {
      return `${selectedServices[0]} & ${selectedServices[1]}`;
    }
    return `${selectedServices[0]} (+${selectedServices.length - 1} more)`;
  };

  return (
    <>
      {/* =========================================================
          HERO SECTION (Full Background Video Across Entire Section)
          ========================================================= */}
      <section
        id="home"
        className="hero-section relative pt-24 pb-12 sm:pt-28 sm:pb-14 md:pt-32 md:pb-16 overflow-hidden bg-[#ffffff]"
        style={{ backgroundColor: '#ffffff' }}
      >
        {/* Full-Section Background Video Layer: 100% visible across entire Hero section */}
        <div className="hero-bg-video-wrapper absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            ref={videoRef}
            className="hero-bg-video w-full h-full object-cover object-[center_30%]"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          >
            <source src="/Videos/go-ads-1-optimized.mp4" type="video/mp4" />
            <source src="/Videos/go-ads-1.mp4" type="video/mp4" />
          </video>
          {/* Subtle light overlay so video remains vividly visible across the whole hero */}
          <div className="hero-bg-overlay absolute inset-0 bg-white/20 md:bg-white/10 z-[1]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">

            {/* Left Column (7 cols) */}
            <div className="lg:col-span-7 w-full text-left">

              {/* Horizontal Shake Badge */}
              <div className="horizontal-shake">
                <span className="w-2 h-2 rounded-full bg-[#ffc110] animate-pulse shadow-[0_0_8px_#ffc110]"></span>
                ROI-Focused Digital Marketing Agency &amp; Performance Marketing
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0F172A] leading-[1.18] tracking-tight">
                  Turn Clicks Into
                  <br />
                  Qualified Leads &amp; Measurable Sales
                  <br />
                </h1>

                {/* Tags */}
                <div className="style_tag__N0rXy">
                  <span>Google Ads Management</span>
                  <span>Meta Ads (Facebook &amp; Instagram)</span>
                  <span>Full Service Digital Marketing Agency</span>
                </div>

                {/* 3 Stats Items (100% Identical to Screenshot) */}
                <div className="hero-stats-grid style_stats__lMQzd">
                  <div className="hero-stat-card style_statItem__PewO3">
                    <h3 className="hero-stat-title">Google Ads</h3>
                    <p className="hero-stat-desc">High-Intent Search &amp; Display Traffic</p>
                  </div>
                  <div className="hero-stat-card style_statItem__PewO3">
                    <h3 className="hero-stat-title">Meta Ads</h3>
                    <p className="hero-stat-desc">Targeted Facebook &amp; Instagram Funnels</p>
                  </div>
                  <div className="hero-stat-card style_statItem__PewO3">
                    <h3 className="hero-stat-title">End-to-End</h3>
                    <p className="hero-stat-desc">GA4, CAPI Tracking &amp; CPL Optimization</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="style_btnAction__nHhvv">
                  <button
                    type="button"
                    className="style_btnRed__K7reg btnRed bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200"
                    onClick={() => {
                      const el = document.getElementById('dmc_form');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Get Free Audit
                  </button>
                  <button
                    type="button"
                    className="style_btnWhite__W2vpQ btnWhite"
                    onClick={() => {
                      const el = document.getElementById('services');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Explore Services
                  </button>
                </div>

                {/* Accreditation Logos (100% Identical to Screenshot) */}
                <section className="hero-certified-section style_accreditation__hDbM3 mt-8" id="dmc_logo">
                  <div className="hero-certified-container style_accredited__GrNI3">
                    <h6 className="hero-certified-heading">
                      Certified <br /> In
                    </h6>
                    <div className="hero-certified-logos style_accreditedImg__yM9R1">
                      <img
                        alt="Skill India"
                        loading="lazy"
                        width="60"
                        height="44"
                        decoding="async"
                        src="/images/Skill-India-logo.svg"
                        className="hero-certified-logo-img"
                      />
                      <img
                        alt="MESC"
                        loading="lazy"
                        width="80"
                        height="44"
                        decoding="async"
                        src="/images/MESC-logo.svg"
                        className="hero-certified-logo-img"
                      />
                      <img
                        alt="NSDC"
                        loading="lazy"
                        width="75"
                        height="44"
                        decoding="async"
                        src="/images/NSDC-logo.svg"
                        className="hero-certified-logo-img"
                      />
                    </div>
                  </div>
                </section>

              </div>
            </div>

            {/* Right Column (5 cols: Original Lead Form Card) */}
            <div className="lg:col-span-5 w-full flex justify-center lg:justify-end items-start">
              <div className="hero-form-card style_formBox__vNKws" id="dmc_form">
                <h3>Fill The Form Below To Request A Callback</h3>

                {submitted && (
                  <div className="p-3 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold text-center animate-in fade-in">
                    ✓ Thank you! Our growth specialist will contact you shortly.
                  </div>
                )}

                <form id="dmc_lead_form" onSubmit={handleSubmit} style={{ pointerEvents: 'auto', opacity: 1 }}>

                  {/* 1. Name */}
                  <div className="form-field">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name*"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  {/* 2. Phone Number with Country Code */}
                  <div className="form-field">
                    <div className="style_phoneCodefield__kP8bf">
                      <span className="style_phoneCode__rsvrE">
                        <select
                          name="country_code"
                          className="form-select"
                          value={formData.country_code}
                          onChange={(e) => setFormData({ ...formData, country_code: e.target.value })}
                        >
                          <option value="+91">+91 IN</option>
                          <option value="+1">+1 US</option>
                          <option value="+92">+92 PK</option>
                          <option value="+1">+1 CA</option>
                          <option value="+44">+44 UK</option>
                          <option value="+86">+86 CN</option>
                          <option value="+81">+81 JP</option>
                          <option value="+49">+49 DE</option>
                          <option value="+33">+33 FR</option>
                          <option value="+61">+61 AU</option>
                          <option value="+971">+971 AE</option>
                          <option value="+65">+65 SG</option>
                          <option value="+60">+60 MY</option>
                          <option value="+66">+66 TH</option>
                          <option value="+82">+82 KR</option>
                          <option value="+880">+880 BD</option>
                          <option value="+94">+94 LK</option>
                          <option value="+977">+977 NP</option>
                        </select>
                      </span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        className="form-control"
                        placeholder="Mobile Number*"
                        name="phone_number"
                        required
                        value={formData.phone_number}
                        onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                      />
                    </div>
                  </div>
                  {/* 3. Email */}
                  <div className="form-field">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email*"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  {/* 4. Which service do you need? Dropdown */}
                  <div className="form-field service-dropdown-wrapper" ref={dropdownRef}>
                    <div
                      className="service-dropdown-box"
                      id="serviceDropdownToggle"
                      role="button"
                      tabIndex={0}
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setDropdownOpen(!dropdownOpen);
                        }
                      }}
                    >
                      <span className="service-dropdown-label">{getDropdownLabel()}</span>
                      <svg
                        className={`service-dropdown-arrow transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                        width="12"
                        height="8"
                        viewBox="0 0 12 8"
                        fill="none"
                      >
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>

                    {dropdownOpen && (
                      <div className="service-dropdown-content show" id="serviceDropdownContent" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                        <div className="service-selection-heading">Which service do you need?</div>
                        <div className="service-selection-subheading">Select one or more services.</div>

                        {servicesList.map((service) => (
                          <label key={service} className="service-checkbox-item">
                            <input
                              type="checkbox"
                              name="services"
                              value={service}
                              checked={selectedServices.includes(service)}
                              onChange={() => toggleService(service)}
                            />
                            <span className="service-check-circle">
                              {selectedServices.includes(service) && (
                                <svg className="service-check-icon" width="13" height="10" viewBox="0 0 13 10" fill="none">
                                  <path d="M1.5 5L4.8 8.3L11.5 1.5" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </span>
                            <span className="service-check-text">{service}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 5. City */}
                  <div className="form-field">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="City*"
                      name="city"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>

                  {/* 6. Marketing Budget */}
                  <div className="form-field">
                    <select
                      name="marketing_budget"
                      className="form-select"
                      required
                      value={formData.marketing_budget}
                      onChange={(e) => setFormData({ ...formData, marketing_budget: e.target.value })}
                    >
                      <option value="" disabled>--Select Budget--</option>
                      <option value="₹10,000 to ₹25,000">₹10,000 to ₹25,000</option>
                      <option value="₹25,000 to ₹50,000">₹25,000 to ₹50,000</option>
                      <option value="₹50,000 to ₹1,00,000">₹50,000 to ₹1,00,000</option>
                      <option value="₹1,00,000 to ₹2,00,000">₹1,00,000 to ₹2,00,000</option>
                      <option value="₹2,00,000 to ₹3,00,000">₹2,00,000 to ₹3,00,000</option>
                      <option value="₹3,00,000 and above">₹3,00,000 and above</option>
                    </select>
                  </div>

                  {/* Authorization / Disclaimer */}
                  <div className="form-field">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="updates"
                        name="termsCondition"
                        defaultChecked
                        required
                      />
                      <label className="form-check-label small" htmlFor="updates">
                        I authorize GO Ads Live and its associates to contact me via Call, Email, WhatsApp &amp; SMS. I accept the <a target="_blank" rel="noreferrer" className="font-bold underline" href="/da360-privacy-policy">Privacy Policy</a> &amp; <a className="font-bold underline" target="_blank" rel="noreferrer" href="/terms-conditions">Terms of Use</a>.
                      </label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="dmc_submit_btn"
                    className="btn w-full rounded-full mt-2 bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white font-bold shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200 py-3.5 border-0"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          GLOBAL INDUSTRY AWARDS & RECOGNITION (CRISP LOGO FORMAT)
          ========================================================= */}
      <section className="w-full bg-[#001726] border-y border-[#072d4a] py-3.5 sm:py-4.5 overflow-hidden relative z-10 shadow-lg">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="w-full overflow-x-auto no-scrollbar flex items-center justify-between gap-4 sm:gap-6 lg:gap-8 min-w-[960px] xl:min-w-0">
            
            {/* 1. Forbes Advisor */}
            <div className="flex items-center gap-3 sm:gap-3.5 flex-1 justify-center xl:justify-start shrink-0">
              <img
                src="/images/awards/badge-forbes.png"
                alt="Forbes Advisor SEO Services Best Of 2024-2026"
                className="h-11 sm:h-12 w-auto object-contain shrink-0 shadow-sm"
              />
              <div className="text-left leading-tight whitespace-nowrap">
                <span className="block font-black text-white text-sm sm:text-[15px] tracking-tight">
                  Forbes Advisor
                </span>
                <span className="block text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  #1 Best SEO Services{' '}
                  <span className="text-[#38bdf8] font-bold">2026</span>
                </span>
              </div>
            </div>

            <div className="hidden xl:block w-px h-10 bg-gradient-to-b from-transparent via-sky-500/25 to-transparent shrink-0" />

            {/* 2. G2 */}
            <div className="flex items-center gap-3 sm:gap-3.5 flex-1 justify-center xl:justify-start shrink-0">
              <img
                src="/images/awards/badge-g2.png"
                alt="G2 Best Digital Marketing 2026"
                className="h-11 sm:h-12 w-auto object-contain shrink-0 shadow-sm"
              />
              <div className="text-left leading-tight whitespace-nowrap">
                <span className="block font-black text-white text-sm sm:text-[15px] tracking-tight">
                  G2
                </span>
                <span className="block text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  Best Digital Marketing{' '}
                  <span className="text-[#38bdf8] font-bold">2026</span>
                </span>
              </div>
            </div>

            <div className="hidden xl:block w-px h-10 bg-gradient-to-b from-transparent via-sky-500/25 to-transparent shrink-0" />

            {/* 3. Clutch */}
            <div className="flex items-center gap-3 sm:gap-3.5 flex-1 justify-center xl:justify-start shrink-0">
              <img
                src="/images/awards/badge-clutch.png"
                alt="Clutch Top SEM Company United States 2026"
                className="h-11 sm:h-12 w-auto object-contain shrink-0 shadow-sm"
              />
              <div className="text-left leading-tight whitespace-nowrap">
                <span className="block font-black text-white text-sm sm:text-[15px] tracking-tight">
                  Clutch
                </span>
                <span className="block text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  #1 of the Top SEM Agencies in the US
                </span>
              </div>
            </div>

            <div className="hidden xl:block w-px h-10 bg-gradient-to-b from-transparent via-sky-500/25 to-transparent shrink-0" />

            {/* 4. GoodFirms */}
            <div className="flex items-center gap-3 sm:gap-3.5 flex-1 justify-center xl:justify-start shrink-0">
              <img
                src="/images/awards/badge-goodfirms.png"
                alt="GoodFirms Social Media Top Firm"
                className="h-11 sm:h-12 w-auto object-contain shrink-0 shadow-sm"
              />
              <div className="text-left leading-tight whitespace-nowrap">
                <span className="block font-black text-white text-sm sm:text-[15px] tracking-tight">
                  GoodFirms
                </span>
                <span className="block text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  #1 of the Top Social Media Marketing Agencies
                </span>
              </div>
            </div>

            <div className="hidden xl:block w-px h-10 bg-gradient-to-b from-transparent via-sky-500/25 to-transparent shrink-0" />

            {/* 5. DesignRush */}
            <div className="flex items-center gap-3 sm:gap-3.5 flex-1 justify-center xl:justify-start shrink-0">
              <img
                src="/images/awards/badge-designrush.png"
                alt="DesignRush Email Top Agency"
                className="h-11 sm:h-12 w-auto object-contain shrink-0 shadow-sm"
              />
              <div className="text-left leading-tight whitespace-nowrap">
                <span className="block font-black text-white text-sm sm:text-[15px] tracking-tight">
                  DesignRush
                </span>
                <span className="block text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  #1 of the Top Email Marketing Agencies
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
        ABOUT US & REVIEWS BAR (Independent Section Below Hero)
        ========================================================= */}
      <section id="about-us" className="elementor-element elementor-element-3c812ef about-us-section bg-white py-12 md:py-16 border-t border-b border-slate-200/70 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="e-con-inner flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

            {/* Left Content Column */}
            <div className="elementor-element elementor-element-1a83485 e-con-full e-flex e-con e-child flex-1 text-left" data-id="1a83485" data-element_type="container">
              <div className="elementor-element elementor-element-28aba08 dl-align-left elementor-widget elementor-widget-redias-section-heading">
                <div className="elementor-widget-container">
                  <div className="dl-section-heading mb-3">

                    {/* Eyebrow: ⊣ About Us */}
                    <div className="flex items-center gap-1.5 font-bold text-[15px] sm:text-base tracking-wide mb-3">
                      <span className="text-[#00A389] font-bold text-lg leading-none">&#8867;</span>
                      <span className="text-[#00A389]">About</span>
                      <span className="text-[#E06A3B]">Us</span>
                    </div>

                    {/* Heading: Digital Marketing Company In India */}
                    <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0C0A1A] leading-[1.15] tracking-tight mb-5">
                      Digital Marketing Company<br />In India
                    </h2>
                  </div>
                </div>
              </div>
              <div className="elementor-element elementor-element-0e40239 elementor-widget elementor-widget-text-editor text-slate-600 text-[15px] sm:text-[15.5px] leading-[1.7] space-y-3.5">
                <div className="elementor-widget-container">
                  <p className="m-0 text-slate-600">
                    Started in 2019, Go Ads Live has grown into a leading digital marketing agency and trusted performance marketing agency in India. Backed by our clear, ROI-driven mindset, we have scaled over 500+ brands with full service digital marketing services, including high-intent <a href="/services/google-ads" className="text-amber-600 font-semibold hover:underline">Google Ads</a>, profitable <a href="/services/meta-ads" className="text-amber-600 font-semibold hover:underline">Meta advertising</a>, conversion-first <a href="/services/website-development" className="text-amber-600 font-semibold hover:underline">website development</a>, and organic <a href="/services/seo-services" className="text-amber-600 font-semibold hover:underline">SEO services</a>. For us, success is measured by ROAS, revenue, impact, and sustainable growth.
                  </p>
                  <p className="m-0 text-slate-700 font-medium pt-1">
                    As a premier digital advertising agency and online marketing services partner, our objective is simple: help Indian and global businesses scale while turning their investments into predictable, profitable results.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Cross-Grid Reviews Column (Clean 2x2 with cross dividers) */}
            <div className="elementor-element elementor-element-a5d0c7b e-con-full e-flex e-con e-child w-full lg:w-auto flex-shrink-0 flex justify-center" data-id="a5d0c7b" data-element_type="container">
              <div className="elementor-element elementor-element-e8a1bff e-grid e-con-full e-con e-child grid grid-cols-2 max-w-[460px] w-full" data-id="e8a1bff" data-element_type="container">

                {/* 1. Google Review (Top-Left: border right & bottom) */}
                <div className="elementor-element elementor-element-46df195 elementor-widget elementor-widget-image p-6 sm:p-8 flex items-center justify-center border-r border-b border-slate-300">
                  <div className="elementor-widget-container">
                    <img
                      width={140}
                      height={72}
                      alt="Customer review for Digital Quester on Google"
                      className="max-h-[56px] w-auto object-contain"
                      src="https://cdn-ilafaif.nitrocdn.com/iPtlHoAaErelWNpkTYxBvkWZokmwLEhY/assets/images/optimized/rev-fb9c66e/digitalquester.com/wp-content/uploads/2025/03/Customer-review-for-Digital-Quester-on-Google.png"
                    />
                  </div>
                </div>

                {/* 2. Trustpilot Review (Top-Right: border bottom) */}
                <div className="elementor-element elementor-element-73040fb elementor-widget elementor-widget-image p-6 sm:p-8 flex items-center justify-center border-b border-slate-300">
                  <div className="elementor-widget-container">
                    <img
                      width={140}
                      height={72}
                      alt="Trustpilot review for Digital Quester"
                      className="max-h-[56px] w-auto object-contain"
                      src="https://cdn-ilafaif.nitrocdn.com/iPtlHoAaErelWNpkTYxBvkWZokmwLEhY/assets/images/optimized/rev-fb9c66e/digitalquester.com/wp-content/uploads/2025/03/positive-Trustpilot-review-for-Digital-Quester.png"
                    />
                  </div>
                </div>

                {/* 3. Clutch Reviews (Bottom-Left: border right) */}
                <div className="elementor-element elementor-element-3680da0 elementor-widget elementor-widget-image p-6 sm:p-8 flex items-center justify-center border-r border-slate-300">
                  <div className="elementor-widget-container">
                    <img
                      width={140}
                      height={72}
                      alt="Clutch Reviews for Digital Quester"
                      className="max-h-[56px] w-auto object-contain"
                      src="https://cdn-ilafaif.nitrocdn.com/iPtlHoAaErelWNpkTYxBvkWZokmwLEhY/assets/images/optimized/rev-fb9c66e/digitalquester.com/wp-content/uploads/2023/12/Group-162585.png"
                    />
                  </div>
                </div>

                {/* 4. Facebook Reviews (Bottom-Right: no border) */}
                <div className="elementor-element elementor-element-3c0558f elementor-widget elementor-widget-image p-6 sm:p-8 flex items-center justify-center">
                  <div className="elementor-widget-container">
                    <img
                      width={140}
                      height={72}
                      alt="Facebook Reviews for Digital Quester"
                      className="max-h-[56px] w-auto object-contain"
                      src="https://cdn-ilafaif.nitrocdn.com/iPtlHoAaErelWNpkTYxBvkWZokmwLEhY/assets/images/optimized/rev-fb9c66e/digitalquester.com/wp-content/uploads/2023/12/Group-162584.png"
                    />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};