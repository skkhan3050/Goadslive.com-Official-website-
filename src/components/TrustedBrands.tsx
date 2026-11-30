import React, { useState } from 'react';

interface LogoCardProps {
  title?: string;
  src: string;
  alt: string;
  ariaHidden?: boolean;
}

const LogoCard: React.FC<LogoCardProps> = ({ title, src, alt, ariaHidden }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="brand-logo-card" title={title} aria-hidden={ariaHidden}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="max-h-12 max-w-[160px] object-contain"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex items-center gap-2.5 px-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
            {alt.charAt(0)}
          </div>
          <span className="text-sm font-bold text-slate-800 tracking-tight whitespace-nowrap">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
};

export const TrustedBrands: React.FC = () => {
  const row1Logos = [
    { title: 'Shree Balaji Realtors - Real Estate', src: '/images/client-logos/shree_balaji.png', alt: 'Shree Balaji Realtors' },
    { title: 'Proteien DXB - E-commerce & Fitness', src: '/images/client-logos/protein_dxb.png', alt: 'Proteien DXB' },
    { title: 'Aastra Aesthetic - Healthcare & Aesthetic Clinics', src: '/images/client-logos/aastra_aesthetic.png', alt: 'Aastra Aesthetic' },
    { title: 'Aura by Koyel - Beauty & Salon Services', src: '/images/client-logos/koyel_logo.png', alt: 'Aura by Koyel' },
    { title: 'VIBES Slimming | Beauty | Laser - Beauty & Wellness', src: '/images/client-logos/vibes.png', alt: 'VIBES Slimming | Beauty | Laser' },
    { title: 'Trade Pulse - Education & Training', src: '/images/client-logos/trade_pulse.png', alt: 'Trade Pulse' },
    { title: 'Aura by Pranvi - Bridal Studio & Salon', src: '/images/client-logos/aura_by_pranvi.png', alt: 'Aura by Pranvi' },
  ];

  const row2Logos = [
    { title: 'ERI Clinics - Healthcare & Aesthetic Clinics', src: '/images/client-logos/eri_clinic.png', alt: 'ERI Clinics' },
    { title: 'Bengal Ice (B.I.A) - Retail & E-commerce', src: '/images/client-logos/bengal_ice.png', alt: 'Bengal Ice B.I.A' },
    { title: 'HS Healthcare - Healthcare Services', src: '/images/client-logos/hs_logo.png', alt: 'HS Healthcare' },
    { title: 'Social Night - Hospitality & Events', src: '/images/client-logos/social_night.png', alt: 'Social Night' },
    { title: 'NAAT Mustafa - Professional Services & Media', src: '/images/client-logos/naat_mustafa.png', alt: 'NAAT Mustafa' },
    { title: 'Tempo Traveller Rent Kolkata - Automotive & Travel', src: '/images/client-logos/tempotraveller.png', alt: 'Tempo Traveller Rent Kolkata' },
    { title: 'GoAds Live - Digital Marketing & Media Buying', src: '/images/goads-logo-trans.png', alt: 'GoAds Live' },
  ];

  return (
    <section className="bg-[#0F0B26] pt-14 pb-16 border-b border-purple-950/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Showcase Box */}
        <div className="rounded-3xl bg-white/95 backdrop-blur-sm p-6 sm:p-10 shadow-2xl shadow-purple-950/20 border border-purple-100">
          
          <div className="trusted-brands-showcase-box" data-aos="fade-up" data-aos-duration="800">
            <div className="trusted-brands-header mb-8 text-center">
              <h3 className="trusted-brands-title text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Trusted by{' '}
                <span className="highlight-text relative inline-block text-purple-700">
                  Businesses We've Worked With
                  <svg
                    className="title-underline-svg absolute left-0 -bottom-2 w-full h-3 overflow-visible pointer-events-none"
                    viewBox="0 0 160 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 14C45 5 115 4 157 12C110 16 55 17 4 17"
                      stroke="#ff1d48"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    ></path>
                  </svg>
                </span>
              </h3>
            </div>

            <div className="brands-marquee-wrapper">
              {/* Row 1: Smooth scrolling left */}
              <div className="brands-marquee-row marquee-row-1" aria-label="Trusted client logos row 1">
                <div className="brands-marquee-track">
                  {/* Primary Set */}
                  {row1Logos.map((logo, idx) => (
                    <LogoCard
                      key={`r1-${idx}`}
                      title={logo.title}
                      src={logo.src}
                      alt={logo.alt}
                    />
                  ))}
                  {/* Seamless Duplicate Set */}
                  {row1Logos.map((logo, idx) => (
                    <LogoCard
                      key={`r1-dup-${idx}`}
                      src={logo.src}
                      alt={logo.alt}
                      ariaHidden={true}
                    />
                  ))}
                </div>
              </div>

              {/* Row 2: Smooth scrolling right */}
              <div className="brands-marquee-row marquee-row-2" aria-label="Trusted client logos row 2">
                <div className="brands-marquee-track">
                  {/* Primary Set */}
                  {row2Logos.map((logo, idx) => (
                    <LogoCard
                      key={`r2-${idx}`}
                      title={logo.title}
                      src={logo.src}
                      alt={logo.alt}
                    />
                  ))}
                  {/* Seamless Duplicate Set */}
                  {row2Logos.map((logo, idx) => (
                    <LogoCard
                      key={`r2-dup-${idx}`}
                      src={logo.src}
                      alt={logo.alt}
                      ariaHidden={true}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom trust points */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Average client relationship: 14+ months
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                100% founder-led campaign execution
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Active across Meta & Google Ads
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
