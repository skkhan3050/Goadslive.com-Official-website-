import fs from 'fs';
import path from 'path';

const dir1 = path.join(process.cwd(), 'public', 'images', 'client-logos');
const dir2 = path.join(process.cwd(), 'public', 'images');
fs.mkdirSync(dir1, { recursive: true });
fs.mkdirSync(dir2, { recursive: true });

function makeSvg(name, subtitle, color1, color2) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="70" viewBox="0 0 220 70">
  <rect width="220" height="70" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <circle cx="38" cy="35" r="18" fill="${color1}"/>
  <text x="38" y="41" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="bold" fill="#ffffff" text-anchor="middle">${name.charAt(0)}</text>
  <text x="68" y="33" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">${name}</text>
  <text x="68" y="48" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="500" fill="#64748b">${subtitle}</text>
</svg>`;
}

const logos = [
  { file: 'sv_events.png', name: 'SV Events', sub: 'Hospitality & Events', c1: '#56aaea', c2: '#4f46e5' },
  { file: 'shree_balaji.png', name: 'Shree Balaji', sub: 'Real Estate', c1: '#059669', c2: '#10b981' },
  { file: 'the_auto_aura.png', name: 'The Auto Aura', sub: 'Automotive Services', c1: '#dc2626', c2: '#ef4444' },
  { file: 'protein_dxb.png', name: 'Protein DXB', sub: 'E-commerce & Fitness', c1: '#d97706', c2: '#f59e0b' },
  { file: 'aastra_aesthetic.png', name: 'Aastra Aesthetic', sub: 'Healthcare & Clinic', c1: '#9333ea', c2: '#a855f7' },
  { file: 'koyel logo.png', name: 'Aura by Koyel', sub: 'Beauty & Salon', c1: '#ec4899', c2: '#f43f5e' },
  { file: 'vibes.png', name: 'VIBES', sub: 'Beauty & Laser', c1: '#2563eb', c2: '#3b82f6' },
  { file: 'trade_pulse.png', name: 'Trade Pulse', sub: 'Education & Training', c1: '#0284c7', c2: '#0ea5e9' },
  { file: 'eri clinic.png', name: 'ERI Clinics', sub: 'Aesthetic Clinic', c1: '#0d9488', c2: '#14b8a6' },
  { file: 'bengal ice new (1).png', name: 'Bengal Ice B.I.A', sub: 'Retail & E-commerce', c1: '#0284c7', c2: '#38bdf8' },
  { file: 'hs logo final.png', name: 'HS Healthcare', sub: 'Healthcare Services', c1: '#16a34a', c2: '#22c55e' },
  { file: 'black logo.png', name: 'Social Night', sub: 'Hospitality & Events', c1: '#1e293b', c2: '#334155' },
  { file: 'naat logo (1).png', name: 'NAAT Mustafa', sub: 'Media & Production', c1: '#c2410c', c2: '#ea580c' },
  { file: 'aura_by_pranvi.png', name: 'Aura by Pranvi', sub: 'Salon Services', c1: '#db2777', c2: '#f472b6' },
  { file: 'tempotraveller.webp', name: 'Tempo Traveller', sub: 'Automotive & Travel', c1: '#e11d48', c2: '#f43f5e' }
];

logos.forEach(l => {
  const svg = makeSvg(l.name, l.sub, l.c1, l.c2);
  fs.writeFileSync(path.join(dir1, l.file), svg);
});

const goadsSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="70" viewBox="0 0 220 70">
  <rect width="220" height="70" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <circle cx="38" cy="35" r="18" fill="#56aaea"/>
  <text x="38" y="41" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="bold" fill="#ffffff" text-anchor="middle">G</text>
  <text x="68" y="33" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="800" fill="#0f172a">GoAds Live</text>
  <text x="68" y="48" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="600" fill="#56aaea">Digital &amp; Media Buying</text>
</svg>`;
fs.writeFileSync(path.join(dir2, 'goads-logo-trans.png'), goadsSvg);

console.log('Successfully created all client logos in public/images/client-logos and public/images/');
