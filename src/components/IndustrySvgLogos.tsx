import React from 'react';

export const SaasSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="saasGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6366f1" />
        <stop offset="100%" stopColor="#4f46e5" />
      </linearGradient>
      <filter id="saasGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#6366f1" floodOpacity="0.25" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#e0e7ff" fillOpacity="0.7" />
    <g filter="url(#saasGlow)">
      <rect x="20" y="26" width="80" height="58" rx="10" fill="#ffffff" stroke="#6366f1" strokeWidth="2.5" />
      <rect x="20" y="26" width="80" height="16" rx="10" fill="url(#saasGrad1)" />
      <circle cx="28" cy="34" r="2.5" fill="#f87171" />
      <circle cx="35" cy="34" r="2.5" fill="#fbbf24" />
      <circle cx="42" cy="34" r="2.5" fill="#34d399" />
      <path d="M34 52L26 60L34 68" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M86 52L94 60L86 68" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="63" y1="50" x2="57" y2="70" stroke="#a5b4fc" strokeWidth="2" strokeLinecap="round" />
      <path d="M42 66L52 56L62 60L76 48" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="76" cy="48" r="3.5" fill="#fde428" stroke="#10b981" strokeWidth="1.5" />
    </g>
    <g transform="translate(68, 64)">
      <rect width="38" height="22" rx="11" fill="#6366f1" filter="drop-shadow(0 3px 6px rgba(99,102,241,0.4))" />
      <path d="M12 11L15 8M15 8L18 11M15 8V14" stroke="#fde428" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="26" y="14" fontFamily="'Poppins', sans-serif" fontSize="8" fontWeight="700" fill="#ffffff">API</text>
    </g>
  </svg>
);

export const EcomSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ecomGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
      <filter id="ecomGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#10b981" floodOpacity="0.25" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#d1fae5" fillOpacity="0.7" />
    <g filter="url(#ecomGlow)">
      <circle cx="60" cy="60" r="40" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
      <path d="M30 38H38L46 68H84L92 46H42" stroke="url(#ecomGrad1)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="48" cy="78" r="6" fill="#0b1638" stroke="#fde428" strokeWidth="2" />
      <circle cx="80" cy="78" r="6" fill="#0b1638" stroke="#fde428" strokeWidth="2" />
      <rect x="52" y="32" width="22" height="20" rx="4" fill="#fde428" stroke="#b45309" strokeWidth="1.5" />
      <path d="M52 40H74M63 32V52" stroke="#b45309" strokeWidth="1.5" />
    </g>
    <g transform="translate(74, 18)">
      <circle cx="15" cy="15" r="15" fill="#fde428" filter="drop-shadow(0 3px 6px rgba(253,228,40,0.5))" />
      <path d="M15 7L17.5 12.5L23.5 13.2L19 17.2L20.2 23L15 20L9.8 23L11 17.2L6.5 13.2L12.5 12.5L15 7Z" fill="#0b1638" />
    </g>
  </svg>
);

export const HealthSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="healthGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ef4444" />
        <stop offset="100%" stopColor="#dc2626" />
      </linearGradient>
      <filter id="healthGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#ef4444" floodOpacity="0.25" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#fee2e2" fillOpacity="0.7" />
    <g filter="url(#healthGlow)">
      <path d="M60 20C78 20 94 28 94 44C94 72 60 96 60 96C60 96 26 72 26 44C26 28 42 20 60 20Z" fill="#ffffff" stroke="#ef4444" strokeWidth="2.5" />
      <rect x="52" y="34" width="16" height="34" rx="4" fill="url(#healthGrad1)" />
      <rect x="43" y="43" width="34" height="16" rx="4" fill="url(#healthGrad1)" />
      <path d="M30 68L44 68L50 54L58 78L66 60L72 68L90 68" stroke="#fde428" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g transform="translate(74, 20)">
      <circle cx="14" cy="14" r="14" fill="#10b981" filter="drop-shadow(0 3px 6px rgba(16,185,129,0.4))" />
      <path d="M9 14L13 18L19 10" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

export const FinanceSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="finGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <filter id="finGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#f59e0b" floodOpacity="0.3" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#fef3c7" fillOpacity="0.7" />
    <g filter="url(#finGlow)">
      <circle cx="60" cy="60" r="38" fill="#ffffff" stroke="url(#finGrad1)" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="28" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="5 3" />
      <path d="M42 66L52 52L64 58L78 40" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="68 40 78 40 78 50" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="74" r="13" fill="#fde428" stroke="#b45309" strokeWidth="1.5" />
      <text x="60" y="79" fontFamily="'Poppins', sans-serif" fontSize="12" fontWeight="bold" fill="#0b1638" textAnchor="middle">₹</text>
    </g>
    <g transform="translate(18, 22)">
      <rect width="24" height="24" rx="7" fill="#0b1638" filter="drop-shadow(0 3px 5px rgba(11,22,56,0.3))" />
      <path d="M8 12V10C8 8.34 9.34 7 11 7C12.66 7 14 8.34 14 10V12M6 12H16C16.55 12 17 12.45 17 13V18C17 18.55 16.55 19 16 19H6C5.45 19 5 18.55 5 18V13C5 12.45 5.45 12 6 12Z" stroke="#fde428" strokeWidth="1.5" />
    </g>
  </svg>
);

export const RealEstateSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="reGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
      <filter id="reGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#3b82f6" floodOpacity="0.25" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#dbeafe" fillOpacity="0.7" />
    <g filter="url(#reGlow)">
      <rect x="36" y="32" width="34" height="60" rx="4" fill="url(#reGrad1)" stroke="#1e40af" strokeWidth="2" />
      <rect x="68" y="46" width="24" height="46" rx="4" fill="#60a5fa" stroke="#1e40af" strokeWidth="2" />
      <rect x="42" y="38" width="8" height="8" rx="2" fill="#fde428" />
      <rect x="56" y="38" width="8" height="8" rx="2" fill="#ffffff" fillOpacity="0.9" />
      <rect x="42" y="52" width="8" height="8" rx="2" fill="#ffffff" fillOpacity="0.9" />
      <rect x="56" y="52" width="8" height="8" rx="2" fill="#fde428" />
      <rect x="42" y="66" width="8" height="8" rx="2" fill="#ffffff" fillOpacity="0.9" />
      <rect x="56" y="66" width="8" height="8" rx="2" fill="#ffffff" fillOpacity="0.9" />
      <rect x="74" y="54" width="6" height="6" rx="1.5" fill="#fde428" />
      <rect x="83" y="54" width="6" height="6" rx="1.5" fill="#ffffff" />
      <rect x="74" y="66" width="6" height="6" rx="1.5" fill="#ffffff" />
      <rect x="83" y="66" width="6" height="6" rx="1.5" fill="#fde428" />
    </g>
    <g transform="translate(16, 20)">
      <path d="M16 2C8.268 2 2 8.268 2 16C2 26 16 38 16 38C16 38 30 26 30 16C30 8.268 23.732 2 16 2Z" fill="#ef4444" filter="drop-shadow(0 3px 5px rgba(239,68,68,0.4))" />
      <circle cx="16" cy="16" r="6" fill="#ffffff" />
      <circle cx="16" cy="16" r="3" fill="#fde428" />
    </g>
  </svg>
);

export const LogisticsSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#7e22ce" />
      </linearGradient>
      <filter id="logGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#a855f7" floodOpacity="0.25" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#f3e8ff" fillOpacity="0.7" />
    <g filter="url(#logGlow)">
      <rect x="24" y="40" width="50" height="38" rx="6" fill="url(#logGrad1)" stroke="#6b21a8" strokeWidth="2" />
      <path d="M74 50H86L96 62V78H74V50Z" fill="#c084fc" stroke="#6b21a8" strokeWidth="2" />
      <rect x="78" y="54" width="12" height="10" rx="2" fill="#ffffff" />
      <circle cx="40" cy="80" r="9" fill="#0b1638" stroke="#fde428" strokeWidth="3" />
      <circle cx="84" cy="80" r="9" fill="#0b1638" stroke="#fde428" strokeWidth="3" />
      <line x1="14" y1="48" x2="20" y2="48" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="10" y1="56" x2="20" y2="56" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="14" y1="64" x2="20" y2="64" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
    </g>
    <g transform="translate(42, 14)">
      <rect width="36" height="20" rx="10" fill="#fde428" filter="drop-shadow(0 3px 5px rgba(253,228,40,0.5))" />
      <text x="18" y="14" fontFamily="'Poppins', sans-serif" fontSize="10" fontWeight="bold" fill="#0b1638" textAnchor="middle">HUBS</text>
    </g>
  </svg>
);

export const EducationSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eduGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>
      <filter id="eduGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#0284c7" floodOpacity="0.25" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#e0f2fe" fillOpacity="0.7" />
    <g filter="url(#eduGlow)">
      <rect x="28" y="74" width="64" height="12" rx="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
      <rect x="32" y="64" width="56" height="10" rx="3" fill="#fde428" stroke="#b45309" strokeWidth="1.5" />
      <polygon points="60,26 100,44 60,62 20,44" fill="url(#eduGrad1)" stroke="#0b1638" strokeWidth="2.5" />
      <path d="M36 52V70C36 78 60 84 60 84C60 84 84 78 84 70V52" fill="url(#eduGrad1)" stroke="#0b1638" strokeWidth="2" />
      <path d="M96 46V68" stroke="#fde428" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="96" cy="70" r="3.5" fill="#fde428" />
    </g>
  </svg>
);

export const ManufacturingSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="manGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#ea580c" />
      </linearGradient>
      <filter id="manGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#f97316" floodOpacity="0.3" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#ffedd5" fillOpacity="0.7" />
    <g filter="url(#manGlow)">
      <circle cx="52" cy="54" r="28" fill="url(#manGrad1)" stroke="#c2410c" strokeWidth="2" />
      <circle cx="52" cy="54" r="11" fill="#ffffff" stroke="#0b1638" strokeWidth="2" />
      <path d="M52 20V27M52 81V88M18 54H25M79 54H86M28 30L33 35M71 73L76 78M76 30L71 35M28 78L33 73" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="82" cy="74" r="16" fill="#fde428" stroke="#b45309" strokeWidth="2" />
      <circle cx="82" cy="74" r="6" fill="#0b1638" />
    </g>
  </svg>
);

export const TravelSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="travGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#14b8a6" />
        <stop offset="100%" stopColor="#0d9488" />
      </linearGradient>
      <filter id="travGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#14b8a6" floodOpacity="0.3" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#ccfbf1" fillOpacity="0.7" />
    <g filter="url(#travGlow)">
      <circle cx="60" cy="60" r="36" fill="url(#travGrad1)" stroke="#0f766e" strokeWidth="2" />
      <ellipse cx="60" cy="60" rx="36" ry="15" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.6" />
      <line x1="60" y1="24" x2="60" y2="96" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.6" />
      <ellipse cx="60" cy="60" rx="18" ry="36" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.6" />
      <path d="M22 68C22 38 78 22 100 38" stroke="#fde428" strokeWidth="2.5" strokeDasharray="5 3" />
    </g>
    <g transform="translate(84, 26)">
      <polygon points="16,4 20,20 14,16 6,18" fill="#fde428" stroke="#0b1638" strokeWidth="1.5" filter="drop-shadow(0 3px 5px rgba(0,0,0,0.2))" />
    </g>
  </svg>
);

export const LegalSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="legalHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#818cf8" stopOpacity="0.35" />
        <stop offset="70%" stopColor="#6366f1" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="goldGradMain" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fffbeb" />
        <stop offset="25%" stopColor="#fde428" />
        <stop offset="70%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
      <linearGradient id="goldGradBeam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="50%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="crestGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0b1638" />
      </linearGradient>
      <filter id="legal3DShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#1e1b4b" floodOpacity="0.25" />
      </filter>
      <filter id="goldShine" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#fde428" floodOpacity="0.4" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="48" fill="url(#legalHalo)" />
    <circle cx="60" cy="60" r="42" fill="#e0e7ff" fillOpacity="0.7" />
    <g filter="url(#legal3DShadow)">
      <path d="M60 18 C78 18, 92 23, 94 36 C94 62, 79 84, 60 92 C41 84, 26 62, 26 36 C28 23, 42 18, 60 18 Z" fill="url(#crestGrad)" stroke="url(#goldGradMain)" strokeWidth="2.5" />
      <path d="M60 23 C74 23, 86 27, 88 38 C88 59, 75 78, 60 85 C45 78, 32 59, 32 38 C34 27, 46 23, 60 23 Z" fill="#0f172a" fillOpacity="0.4" stroke="rgba(253, 228, 40, 0.25)" strokeWidth="1" />
      <path d="M57 32 H63 V76 H57 Z" fill="url(#goldGradMain)" />
      <rect x="52" y="74" width="16" height="5" rx="2" fill="url(#goldGradMain)" />
      <rect x="48" y="78" width="24" height="6" rx="3" fill="url(#goldGradMain)" />
      <circle cx="60" cy="30" r="4" fill="#ffffff" stroke="url(#goldGradMain)" strokeWidth="1.5" />
      <path d="M36 38 C44 35, 76 35, 84 38" stroke="url(#goldGradBeam)" strokeWidth="3" strokeLinecap="round" filter="url(#goldShine)" />
      <circle cx="60" cy="36.5" r="3.5" fill="url(#goldGradMain)" />
      <line x1="38" y1="39" x2="33" y2="54" stroke="url(#goldGradMain)" strokeWidth="1.2" strokeDasharray="2 1.5" />
      <line x1="42" y1="39" x2="47" y2="54" stroke="url(#goldGradMain)" strokeWidth="1.2" strokeDasharray="2 1.5" />
      <path d="M30 54 C30 54, 40 64, 50 54 Z" fill="url(#goldGradMain)" stroke="#b45309" strokeWidth="1" />
      <ellipse cx="40" cy="54" rx="10" ry="2.5" fill="#fef08a" stroke="url(#goldGradMain)" strokeWidth="1" />
      <line x1="78" y1="39" x2="73" y2="54" stroke="url(#goldGradMain)" strokeWidth="1.2" strokeDasharray="2 1.5" />
      <line x1="82" y1="39" x2="87" y2="54" stroke="url(#goldGradMain)" strokeWidth="1.2" strokeDasharray="2 1.5" />
      <path d="M70 54 C70 54, 80 64, 90 54 Z" fill="url(#goldGradMain)" stroke="#b45309" strokeWidth="1" />
      <ellipse cx="80" cy="54" rx="10" ry="2.5" fill="#fef08a" stroke="url(#goldGradMain)" strokeWidth="1" />
      <path d="M46 80 C40 76, 36 68, 38 60" stroke="#fde428" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M74 80 C80 76, 84 68, 82 60" stroke="#fde428" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.8" />
    </g>
    <g transform="translate(80, 14)" filter="url(#goldShine)">
      <circle cx="12" cy="12" r="11" fill="#fde428" stroke="#ffffff" strokeWidth="1.5" />
      <path d="M12 5.5L13.8 9.2L17.8 9.8L14.9 12.6L15.6 16.6L12 14.7L8.4 16.6L9.1 12.6L6.2 9.8L10.2 9.2L12 5.5Z" fill="#0b1638" />
    </g>
  </svg>
);

export const AutomotiveSvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="autoGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="carBodyGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0b1638" />
      </linearGradient>
      <filter id="autoGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#10b981" floodOpacity="0.3" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#ecfccb" fillOpacity="0.7" />
    <g filter="url(#autoGlow)">
      <polygon points="94,56 116,46 116,66 94,60" fill="#fde428" fillOpacity="0.4" />
      <path d="M22 64 C22 64 26 52 36 46 C44 41 54 34 68 34 C80 34 88 42 94 48 L102 54 C105 56 106 60 104 64 C102 68 98 70 94 70 H26 C23 70 22 67 22 64 Z" fill="url(#carBodyGrad)" stroke="#0b1638" strokeWidth="2" />
      <path d="M42 46 C48 38 56 36 68 36 C76 36 82 42 86 46 Z" fill="#67e8f9" stroke="#0b1638" strokeWidth="1.5" />
      <circle cx="38" cy="70" r="10" fill="#0b1638" stroke="#fde428" strokeWidth="2.5" />
      <circle cx="38" cy="70" r="4" fill="#ffffff" />
      <circle cx="84" cy="70" r="10" fill="#0b1638" stroke="#fde428" strokeWidth="2.5" />
      <circle cx="84" cy="70" r="4" fill="#ffffff" />
      <line x1="14" y1="80" x2="106" y2="80" stroke="#84cc16" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 4" />
    </g>
    <g transform="translate(72, 14)">
      <circle cx="13" cy="13" r="13" fill="#84cc16" filter="drop-shadow(0 3px 5px rgba(132,204,22,0.4))" />
      <path d="M13 6L15.2 10.8L20.4 11.5L16.6 15L17.6 20.2L13 17.6L8.4 20.2L9.4 15L5.6 11.5L10.8 10.8L13 6Z" fill="#0b1638" />
    </g>
  </svg>
);

export const HospitalitySvg: React.FC = () => (
  <svg className="usq-svg-anim" viewBox="0 0 120 120" width="130" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="foodGrad1" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#7c3aed" />
      </linearGradient>
      <filter id="foodGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#a855f7" floodOpacity="0.3" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="46" fill="#f5d0fe" fillOpacity="0.7" />
    <g filter="url(#foodGlow)">
      <ellipse cx="60" cy="76" rx="42" ry="7" fill="#0b1638" stroke="#fde428" strokeWidth="2" />
      <ellipse cx="60" cy="74" rx="36" ry="4" fill="#e2e8f0" />
      <path d="M28 72 C28 42 42 34 60 34 C78 34 92 42 92 72 Z" fill="url(#foodGrad1)" stroke="#581c87" strokeWidth="2.5" />
      <circle cx="60" cy="29" r="5" fill="#fde428" stroke="#b45309" strokeWidth="1.5" />
      <line x1="60" y1="29" x2="60" y2="34" stroke="#fde428" strokeWidth="3" />
      <path d="M48 24 C44 18 52 14 48 8" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M60 22 C56 16 64 12 60 6" stroke="#fde428" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M72 24 C68 18 76 14 72 8" stroke="#c084fc" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </g>
    <g transform="translate(16, 44)">
      <rect width="32" height="20" rx="6" fill="#fde428" filter="drop-shadow(0 3px 5px rgba(0,0,0,0.18))" />
      <text x="16" y="14" fontFamily="'Poppins', sans-serif" fontSize="9.5" fontWeight="700" fill="#0b1638" textAnchor="middle">★ 4.9</text>
    </g>
  </svg>
);
