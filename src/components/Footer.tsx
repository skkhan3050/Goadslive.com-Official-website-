import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="style_footerSection__Ze8w8 font-inter">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="style_footerTop__R0GOM">
          <div className="style_row__ETah6 row gy-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Certifications and Contact */}
            <div className="col-lg-3 col-md-3 lg:col-span-3 space-y-8">
              <div className="style_accredited__8tx4K">
                <h6 className="text-white font-medium text-base mb-3">Official Partner Certifications</h6>
                <div className="style_accreditedImg__wK1G9 flex items-center gap-4">
                  <div>
                    <img
                      alt="Google Partner Certified Agency"
                      loading="lazy"
                      width="60"
                      height="60"
                      decoding="async"
                      className="mb-lg-3 rounded-xl"
                      src="/images/badges/google-partner.svg"
                    />
                  </div>
                  <div>
                    <img
                      alt="Meta Business Partner Agency"
                      loading="lazy"
                      width="60"
                      height="60"
                      decoding="async"
                      className="mb-lg-3 rounded-xl"
                      src="/images/badges/meta-partner.svg"
                    />
                  </div>
                  <div>
                    <img
                      alt="Google Analytics GA4 Certified"
                      loading="lazy"
                      width="60"
                      height="60"
                      decoding="async"
                      className="mb-lg-3 rounded-xl"
                      src="/images/badges/ga4-certified.svg"
                    />
                  </div>
                </div>
              </div>

              <div className="style_footerContact__L2Fqx">
                <h6 className="text-white font-medium text-base mb-3">Contact Us for any query</h6>
                <div className="style_footerContactLink__qBC8M flex flex-col gap-1.5 text-sm">
                  <a className="text-decoration-none text-slate-300 hover:text-[#FAB20A] transition-colors" href="tel:+917353515515">
                    +91 7353 515 515
                  </a>
                  <a className="text-decoration-none text-slate-300 hover:text-[#FAB20A] transition-colors" href="mailto:GOADSLIVE002@GMAIL.COM">
                    GOADSLIVE002@GMAIL.COM
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links Columns */}
            <div className="col-lg-9 col-md-9 lg:col-span-9">
              <div className="style_quickrow__Was5l row grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
                
                {/* Performance Ad Services */}
                <div className="style_quickLinkRow__hNqY_ col-lg-6 col-md-6 lg:col-span-6">
                  <div className="style_quickLink__K7yl2">
                    <h6 className="text-white font-medium text-base mb-4">Core Performance Services</h6>
                    <ul className="space-y-2.5 list-none p-0 m-0">
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm flex items-center gap-2" href="/services/meta-ads">
                          <i className="fa-brands fa-meta text-[#0081FB] text-xs"></i>
                          <span>Meta Ads (Facebook &amp; Instagram Scaling)</span>
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm flex items-center gap-2" href="/services/google-ads">
                          <i className="fa-brands fa-google text-[#4285F4] text-xs"></i>
                          <span>Google Ads (Search, Shopping &amp; PMax)</span>
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm flex items-center gap-2" href="/services">
                          <i className="fa-solid fa-video text-purple-400 text-xs"></i>
                          <span>UGC Video Creation (High-Converting Creatives)</span>
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm flex items-center gap-2" href="/services/website-development">
                          <i className="fa-solid fa-code text-emerald-400 text-xs"></i>
                          <span>Website Development (Speed &amp; Conversion Focused)</span>
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm flex items-center gap-2" href="/services/social-media-marketing">
                          <i className="fa-solid fa-share-nodes text-pink-400 text-xs"></i>
                          <span>Social Media Marketing (Brand Building &amp; Engagement)</span>
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm flex items-center gap-2" href="/services/seo-services">
                          <i className="fa-solid fa-magnifying-glass text-[#FAB20A] text-xs"></i>
                          <span>SEO Services (Search Engine Optimization)</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Company */}
                <div className="col-lg-2 col-md-3 lg:col-span-2">
                  <div className="style_quickLink__K7yl2">
                    <h6 className="text-white font-medium text-base mb-4">Company</h6>
                    <ul className="space-y-2 list-none p-0 m-0">
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/about">
                          About Us
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/portfolio">
                          Our Portfolio
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/contact">
                          Contact Us
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/services">
                          UGC Video Services
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/#services">
                          Ad Solutions
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/#services">
                          Global Reach
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Resources */}
                <div className="col-lg-2 col-md-3 lg:col-span-2">
                  <div className="style_quickLink__K7yl2">
                    <h6 className="text-white font-medium text-base mb-4">Resources</h6>
                    <ul className="space-y-2 list-none p-0 m-0">
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/#dmc_form">
                          Ad Spend Calculator
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Solutions */}
                <div className="col-lg-2 col-md-3 lg:col-span-2">
                  <div className="style_quickLink__K7yl2">
                    <h6 className="text-white font-medium text-base mb-4">Solutions</h6>
                    <ul className="space-y-2 list-none p-0 m-0">
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/#dmc_form">
                          Lead Generation
                        </a>
                      </li>
                      <li>
                        <a className="text-white text-decoration-none hover:text-[#FAB20A] transition-colors text-sm" href="/#dmc_form">
                          Performance Audit
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Services by Region */}
        <div className="style_footerMarketingCourses__Zh7gO border-t border-slate-700/60 py-8 my-6">
          <div className="style_row__ETah6 row">
            <div className="col-lg-12">
              <h6 className="text-white font-medium text-base mb-3">Google &amp; Meta Ads Services by Region</h6>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed m-0">
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Bangalore</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Mumbai</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Delhi NCR</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Hyderabad</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Chennai</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Pune</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Kolkata</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Ahmedabad</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Kochi</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Dubai &amp; UAE</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In United States</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Canada</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In United Kingdom</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Singapore</a> | </span>
                <span><a className="hover:text-[#FAB20A] transition-colors" href="/#services">Google &amp; Meta Ads In Australia</a></span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="style_footerBottom__QJgiY border-t border-slate-700/60 pt-6 pb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="style_footerCopyright__zvJTu flex flex-col sm:flex-row items-center gap-4 text-xs text-slate-400">
            <p className="m-0">Copyright © 2025 GO Ads Live. All rights reserved.</p>
            <div className="style_footerCopyrightLink__O3gs4 flex items-center gap-4">
              <a className="hover:text-white transition-colors" href="/da360-privacy-policy">Privacy Policy</a>
              <a className="hover:text-white transition-colors" href="/terms-conditions">Term of Use</a>
              <a className="hover:text-white transition-colors" href="/disclaimer">Disclaimer</a>
              <a className="hover:text-white transition-colors" href="/refund-policy">Refund Policy</a>
            </div>
          </div>

          <div className="style_footerLink__zqhSn flex items-center gap-3">
            <a className="text-decoration-none hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/share/1EHtcyXN84/" aria-label="Facebook">
              <img alt="Facebook" loading="lazy" width="28" height="28" decoding="async" src="/images/fb.svg" />
            </a>
            <a className="text-decoration-none hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer" href="#" aria-label="Twitter">
              <img alt="Twitter" loading="lazy" width="28" height="28" decoding="async" src="/images/social/twitter.svg" />
            </a>
            <a className="text-decoration-none hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/goadslive.digital?" aria-label="Instagram">
              <img alt="Instagram" loading="lazy" width="28" height="28" decoding="async" src="/images/social/instagram.svg" />
            </a>
            <a className="text-decoration-none hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer" href="#" aria-label="LinkedIn">
              <img alt="LinkedIn" loading="lazy" width="28" height="28" decoding="async" src="/images/social/linkedin.svg" />
            </a>
            <a className="text-decoration-none hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer" href="https://youtube.com/@goadsliveyt?si=BKWyjNprn8q7L9QE" aria-label="YouTube">
              <img alt="YouTube" loading="lazy" width="28" height="28" decoding="async" src="/images/social/youtube-icon.svg" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
export default Footer;
