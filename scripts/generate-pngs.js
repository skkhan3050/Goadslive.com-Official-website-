import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const dir1 = path.join(process.cwd(), 'public', 'images', 'client-logos');
const dir2 = path.join(process.cwd(), 'public', 'images');
fs.mkdirSync(dir1, { recursive: true });
fs.mkdirSync(dir2, { recursive: true });

// Standard 8x8 bitmap font
const FONT = {
  'A': [0x18,0x24,0x42,0x7E,0x42,0x42,0x42,0x00],
  'B': [0x7C,0x42,0x42,0x7C,0x42,0x42,0x7C,0x00],
  'C': [0x3C,0x42,0x40,0x40,0x40,0x42,0x3C,0x00],
  'D': [0x78,0x44,0x42,0x42,0x42,0x44,0x78,0x00],
  'E': [0x7E,0x40,0x40,0x7C,0x40,0x40,0x7E,0x00],
  'F': [0x7E,0x40,0x40,0x7C,0x40,0x40,0x40,0x00],
  'G': [0x3C,0x42,0x40,0x4E,0x42,0x42,0x3C,0x00],
  'H': [0x42,0x42,0x42,0x7E,0x42,0x42,0x42,0x00],
  'I': [0x3C,0x18,0x18,0x18,0x18,0x18,0x3C,0x00],
  'J': [0x0E,0x04,0x04,0x04,0x04,0x44,0x38,0x00],
  'K': [0x42,0x44,0x48,0x70,0x48,0x44,0x42,0x00],
  'L': [0x40,0x40,0x40,0x40,0x40,0x40,0x7E,0x00],
  'M': [0x42,0x66,0x5A,0x42,0x42,0x42,0x42,0x00],
  'N': [0x42,0x62,0x52,0x4A,0x46,0x42,0x42,0x00],
  'O': [0x3C,0x42,0x42,0x42,0x42,0x42,0x3C,0x00],
  'P': [0x7C,0x42,0x42,0x7C,0x40,0x40,0x40,0x00],
  'Q': [0x3C,0x42,0x42,0x42,0x4A,0x44,0x3A,0x00],
  'R': [0x7C,0x42,0x42,0x7C,0x48,0x44,0x42,0x00],
  'S': [0x3C,0x42,0x40,0x3C,0x02,0x42,0x3C,0x00],
  'T': [0x7E,0x18,0x18,0x18,0x18,0x18,0x18,0x00],
  'U': [0x42,0x42,0x42,0x42,0x42,0x42,0x3C,0x00],
  'V': [0x42,0x42,0x42,0x42,0x42,0x24,0x18,0x00],
  'W': [0x42,0x42,0x42,0x42,0x5A,0x66,0x42,0x00],
  'X': [0x42,0x24,0x18,0x18,0x24,0x42,0x42,0x00],
  'Y': [0x42,0x42,0x24,0x18,0x18,0x18,0x18,0x00],
  'Z': [0x7E,0x04,0x08,0x10,0x20,0x40,0x7E,0x00],
  '0': [0x3C,0x46,0x4A,0x52,0x62,0x42,0x3C,0x00],
  '1': [0x18,0x28,0x08,0x08,0x08,0x08,0x3E,0x00],
  '2': [0x3C,0x42,0x04,0x18,0x20,0x40,0x7E,0x00],
  '3': [0x3C,0x42,0x04,0x18,0x02,0x42,0x3C,0x00],
  '4': [0x08,0x18,0x28,0x48,0x7E,0x08,0x08,0x00],
  '5': [0x7E,0x40,0x7C,0x02,0x02,0x42,0x3C,0x00],
  '6': [0x3C,0x40,0x7C,0x42,0x42,0x42,0x3C,0x00],
  '7': [0x7E,0x04,0x08,0x10,0x20,0x20,0x20,0x00],
  '8': [0x3C,0x42,0x42,0x3C,0x42,0x42,0x3C,0x00],
  '9': [0x3C,0x42,0x42,0x3E,0x02,0x04,0x38,0x00],
  ' ': [0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00],
  '.': [0x00,0x00,0x00,0x00,0x00,0x18,0x18,0x00],
  '&': [0x30,0x48,0x30,0x4A,0x44,0x4A,0x31,0x00],
  '-': [0x00,0x00,0x00,0x7E,0x00,0x00,0x00,0x00],
  '(': [0x0C,0x18,0x30,0x30,0x30,0x18,0x0C,0x00],
  ')': [0x30,0x18,0x0C,0x0C,0x0C,0x18,0x30,0x00]
};

function createCrcTable() {
  const table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = ((c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1));
    }
    table[n] = c;
  }
  return table;
}
const CRC_TABLE = createCrcTable();

function crc32(buf) {
  let c = 0 ^ (-1);
  for (let i = 0; i < buf.length; i++) {
    c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xFF];
  }
  return (c ^ (-1)) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function generateLogoPng(title, hexColor) {
  const width = 240;
  const height = 64;
  const pixels = Buffer.alloc(width * height * 4); // RGBA

  // Parse color
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);

  // Helper setPixel
  function setPx(x, y, pr, pg, pb, pa = 255) {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const idx = (y * width + x) * 4;
    pixels[idx] = pr;
    pixels[idx + 1] = pg;
    pixels[idx + 2] = pb;
    pixels[idx + 3] = pa;
  }

  // Transparent / white card background
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      setPx(x, y, 255, 255, 255, 255);
    }
  }

  // Draw circular badge icon at (28, 32), radius 16
  const cx = 28;
  const cy = 32;
  const rad = 16;
  for (let y = cy - rad; y <= cy + rad; y++) {
    for (let x = cx - rad; x <= cx + rad; x++) {
      const distSq = (x - cx) * (x - cx) + (y - cy) * (y - cy);
      if (distSq <= rad * rad) {
        setPx(x, y, r, g, b, 255);
      }
    }
  }

  // Draw initial letter in icon
  const initial = (title.charAt(0) || 'A').toUpperCase();
  const initGlyph = FONT[initial] || FONT['A'];
  for (let row = 0; row < 8; row++) {
    const bits = initGlyph[row];
    for (let col = 0; col < 8; col++) {
      if ((bits >> (7 - col)) & 1) {
        // scale 2x
        const px = cx - 7 + col * 1.8;
        const py = cy - 7 + row * 1.8;
        for (let dy = 0; dy < 2; dy++) {
          for (let dx = 0; dx < 2; dx++) {
            setPx(Math.round(px + dx), Math.round(py + dy), 255, 255, 255, 255);
          }
        }
      }
    }
  }

  // Draw text
  const cleanTitle = title.toUpperCase().replace(/[^A-Z0-9 .&-]/g, '');
  const startX = 54;
  const startY = 25;
  for (let i = 0; i < Math.min(cleanTitle.length, 16); i++) {
    const char = cleanTitle[i];
    const glyph = FONT[char] || FONT[' '];
    for (let row = 0; row < 8; row++) {
      const bits = glyph[row];
      for (let col = 0; col < 8; col++) {
        if ((bits >> (7 - col)) & 1) {
          const px = startX + i * 11 + col * 1.3;
          const py = startY + row * 1.5;
          for (let dy = 0; dy < 2; dy++) {
            for (let dx = 0; dx < 2; dx++) {
              setPx(Math.round(px + dx), Math.round(py + dy), 15, 23, 42, 255);
            }
          }
        }
      }
    }
  }

  // Convert pixels to scanline buffer (with 0 byte filter per row)
  const scanlines = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const srcOffset = y * width * 4;
    const dstOffset = y * (width * 4 + 1);
    scanlines[dstOffset] = 0; // Filter None
    pixels.copy(scanlines, dstOffset + 1, srcOffset, srcOffset + width * 4);
  }

  const idat = zlib.deflateSync(scanlines);

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

const clientLogos = [
  { file: 'sv_events.png', name: 'SV Events', color: '#56aaea' },
  { file: 'shree_balaji.png', name: 'Shree Balaji', color: '#059669' },
  { file: 'the_auto_aura.png', name: 'The Auto Aura', color: '#dc2626' },
  { file: 'protein_dxb.png', name: 'Protein DXB', color: '#d97706' },
  { file: 'aastra_aesthetic.png', name: 'Aastra Aesth', color: '#9333ea' },
  { file: 'koyel logo.png', name: 'Aura By Koyel', color: '#ec4899' },
  { file: 'vibes.png', name: 'VIBES Clinic', color: '#2563eb' },
  { file: 'trade_pulse.png', name: 'Trade Pulse', color: '#0284c7' },
  { file: 'eri clinic.png', name: 'ERI Clinics', color: '#0d9488' },
  { file: 'bengal ice new (1).png', name: 'Bengal Ice', color: '#0284c7' },
  { file: 'hs logo final.png', name: 'HS Healthcare', color: '#16a34a' },
  { file: 'black logo.png', name: 'Social Night', color: '#1e293b' },
  { file: 'naat logo (1).png', name: 'NAAT Mustafa', color: '#c2410c' },
  { file: 'aura_by_pranvi.png', name: 'Aura By Pranvi', color: '#db2777' },
  { file: 'tempotraveller.webp', name: 'Tempo Travler', color: '#e11d48' }
];

clientLogos.forEach(item => {
  const pngBuf = generateLogoPng(item.name, item.color);
  fs.writeFileSync(path.join(dir1, item.file), pngBuf);
  // Also write encoded variant if name contains spaces or parentheses
  if (item.file.includes(' ') || item.file.includes('(')) {
    fs.writeFileSync(path.join(dir1, encodeURI(item.file)), pngBuf);
  }
});

// GoAds logo
const goadsPng = generateLogoPng('GoAds Live', '#56aaea');
fs.writeFileSync(path.join(dir2, 'goads-logo-trans.png'), goadsPng);

console.log('Successfully generated REAL binary PNG files for all 16 client logos!');
