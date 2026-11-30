import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { CustomCursor } from './CustomCursor';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
    }
  }, []);

  const isAbout = currentPath.includes('/about');
  const isContact = currentPath.includes('/contact');
  const isPortfolio = currentPath.includes('/portfolio');
  const isServices =
    currentPath.includes('/services') ||
    currentPath.includes('/meta-ads') ||
    currentPath.includes('/google-ads') ||
    currentPath.includes('/website-development') ||
    currentPath.includes('/social-media-marketing') ||
    currentPath.includes('/seo-services');
  const isHome = !isAbout && !isContact && !isPortfolio && !isServices;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const servicesList = [
    { label: 'Meta Ads', href: '/services/meta-ads', desc: 'Facebook & Instagram Scaling' },
    { label: 'Google Ads', href: '/services/google-ads', desc: 'Search, Shopping & PMax' },
    { label: 'UGC Video Creation', href: '/services', desc: 'High-Converting Creatives' },
    { label: 'Website Development', href: '/services/website-development', desc: 'Speed & Conversion Focused' },
    { label: 'Social Media Marketing', href: '/services/social-media-marketing', desc: 'Brand Building & Engagement' },
    { label: 'SEO Services', href: '/services/seo-services', desc: 'Search Engine Optimization' },
  ];

  return (
    <>
      <CustomCursor />
      <header
      className={`w-full z-50 transition-all duration-300 ${
        isHome
          ? isScrolled
            ? 'fixed top-0 left-0 right-0 bg-white/85 backdrop-blur-md shadow-sm border-b border-slate-200/50'
            : 'absolute top-0 left-0 right-0 bg-transparent border-b border-transparent'
          : 'sticky top-0 bg-[#0B081E] border-b border-amber-500/20 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <img
              src="/images/goads-logo.png"
              alt="GO Ads Live"
              className="h-10 sm:h-12 w-auto object-contain group-hover:scale-105 transition-transform"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-7">
            <a
              href="/"
              className={`text-sm transition-colors py-1 ${
                isHome
                  ? 'text-[#d97706] font-bold'
                  : 'text-slate-300 hover:text-white font-medium'
              }`}
            >
              Home
            </a>
            <a
              href="/about"
              className={`text-sm transition-colors py-1 ${
                isAbout
                  ? 'text-[#f5a623] font-bold'
                  : isHome
                  ? 'text-slate-800 hover:text-[#d97706] font-semibold'
                  : 'text-slate-300 hover:text-white font-medium'
              }`}
            >
              About Us
            </a>

            {/* Services Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
            >
              <button
                type="button"
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                className={`flex items-center gap-1 text-sm transition-colors py-1 focus:outline-none ${
                  isServices
                    ? 'text-[#f5a623] font-bold'
                    : isHome
                    ? 'text-slate-800 hover:text-[#d97706] font-semibold'
                    : 'text-slate-300 hover:text-white font-medium'
                }`}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                  servicesDropdownOpen
                    ? 'rotate-180 text-[#f5a623]'
                    : isHome ? 'text-slate-700' : 'text-slate-400'
                }`} />
              </button>

              {/* Submenu Popover */}
              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 rounded-2xl bg-[#0F0B26] border border-amber-500/20 p-4 shadow-2xl shadow-black/80 backdrop-blur-xl animate-in fade-in-50 zoom-in-95 duration-150 z-50">
                  <div className="text-xs font-extrabold text-[#f5a623] uppercase tracking-wider px-2 pt-1 pb-2.5 border-b border-white/10 mb-2">
                    PERFORMANCE SERVICES
                  </div>
                  <div className="space-y-1">
                    {servicesList.map((service) => (
                      <a
                        key={service.label}
                        href={service.href}
                        onClick={() => setServicesDropdownOpen(false)}
                        className="group flex flex-col px-2.5 py-2 rounded-xl hover:bg-[#f5a623]/10 transition-all duration-150"
                      >
                        <span className="text-sm font-bold text-slate-100 group-hover:text-[#f5a623] transition-colors">
                          {service.label}
                        </span>
                        <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors mt-0.5">
                          {service.desc}
                        </span>
                      </a>
                    ))}
                  </div>
                  <div className="pt-2.5 mt-2 border-t border-white/10">
                    <a
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#f5a623]/15 hover:bg-[#f5a623]/25 text-xs font-semibold text-[#f5a623] transition-colors"
                    >
                      <span>Explore UGC Services Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/portfolio"
              className={`text-sm transition-colors py-1 ${
                isPortfolio
                  ? 'text-[#f5a623] font-bold'
                  : isHome
                  ? 'text-slate-800 hover:text-[#d97706] font-semibold'
                  : 'text-slate-300 hover:text-white font-medium'
              }`}
            >
              Our Portfolio
            </a>
            <a
              href="/contact"
              className={`text-sm transition-colors py-1 ${
                isContact
                  ? 'text-[#f5a623] font-bold'
                  : isHome
                  ? 'text-slate-800 hover:text-[#d97706] font-semibold'
                  : 'text-slate-300 hover:text-white font-medium'
              }`}
            >
              Contact Us
            </a>
          </nav>

          {/* Header CTA Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="#dmc_form"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d97706] to-[#f5a623] hover:from-[#b45309] hover:to-[#d97706] text-white text-sm font-bold shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all duration-200"
            >
              <span>Get a Free Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg focus:outline-none ${
                isHome
                  ? 'text-slate-900 hover:text-black hover:bg-black/5'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className={`lg:hidden px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200 ${
          isHome
            ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 text-slate-900 shadow-xl'
            : 'bg-[#0F0A2A] border-b border-white/10'
        }`}>
          <a
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${isHome
              ? 'text-[#d97706] font-bold bg-amber-50'
              : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
          >
            Home
          </a>
          <a
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${isAbout
              ? 'text-[#f5a623] font-bold bg-[#f5a623]/10'
              : isHome
              ? 'text-slate-800 hover:text-[#d97706] hover:bg-slate-100 font-medium'
              : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
          >
            About Us
          </a>

          {/* Mobile Services Accordion */}
          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-semibold focus:outline-none ${
                isHome
                  ? 'text-slate-800 hover:text-[#d97706] hover:bg-slate-100'
                  : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#f5a623]' : isHome ? 'text-slate-600' : 'text-slate-400'}`} />
            </button>
            {mobileServicesOpen && (
              <div className="px-4 py-3 space-y-4 rounded-xl mt-1.5 bg-[#08051a] border border-amber-500/20 shadow-inner">
                <div className="text-[11px] font-extrabold text-[#f5a623] uppercase tracking-wider pb-1.5 border-b border-white/10">
                  PERFORMANCE SERVICES
                </div>
                <div className="space-y-4 pt-1">
                  {servicesList.map((service) => (
                    <a
                      key={service.label}
                      href={service.href}
                      onClick={() => {
                        setMobileServicesOpen(false);
                        setMobileMenuOpen(false);
                      }}
                      className="block group"
                    >
                      <div className="text-base font-bold text-white group-hover:text-[#f5a623] transition-colors leading-tight">
                        {service.label}
                      </div>
                      <div className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors mt-0.5 font-normal">
                        {service.desc}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${isPortfolio
                ? 'text-[#f5a623] bg-[#f5a623]/10 font-bold'
                : isHome
                ? 'text-slate-800 hover:text-[#d97706] hover:bg-slate-100 font-medium'
                : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
          >
            Our Portfolio
          </a>
          <a
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${isContact
                ? 'text-[#f5a623] bg-[#f5a623]/10 font-bold'
                : isHome
                ? 'text-slate-800 hover:text-[#d97706] hover:bg-slate-100 font-medium'
                : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
          >
            Contact Us
          </a>

          <div className="pt-3">
            <a
              href="#dmc_form"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#d97706] to-[#f5a623] text-white text-base font-bold shadow-md shadow-amber-500/20"
            >
              <span>Get a Free Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
    </>
  );
};
