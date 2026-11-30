import fs from 'fs';
import path from 'path';

function createFaceAnimatedGif(width = 120, height = 50) {
  // 8 colors palette
  const gct = [
    255, 255, 255, // 0: White background
    254, 240, 138, // 1: Warm yellow
    251, 146, 60,  // 2: Orange
    124, 58, 237,  // 3: Purple
    16, 185, 129,  // 4: Emerald
    15, 23, 42,    // 5: Dark slate (eyes/mouth)
    239, 68, 68,   // 6: Red / blush
    243, 232, 255  // 7: Soft lavender
  ];

  const header = Buffer.from('GIF89a');
  const lsd = Buffer.alloc(7);
  lsd.writeUInt16LE(width, 0);
  lsd.writeUInt16LE(height, 2);
  lsd[4] = 0x82; // GCT present, 8 colors (2^(2+1) = 8)
  lsd[5] = 0;    // Background color
  lsd[6] = 0;

  const gctBuf = Buffer.from(gct);

  // Netscape loop extension for infinite loop
  const loopExt = Buffer.from([
    0x21, 0xFF, 0x0B,
    0x4E, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2E, 0x30,
    0x03, 0x01, 0x00, 0x00, 0x00
  ]);

  function makeFrame(drawFn, delay) {
    const gce = Buffer.from([
      0x21, 0xF9, 0x04,
      0x04, // Discard to background
      delay & 0xFF, (delay >> 8) & 0xFF,
      0x00, // Transparent color index
      0x00
    ]);

    const id = Buffer.alloc(10);
    id[0] = 0x2C;
    id.writeUInt16LE(0, 1);
    id.writeUInt16LE(0, 3);
    id.writeUInt16LE(width, 5);
    id.writeUInt16LE(height, 7);
    id[9] = 0x00;

    const pixels = new Uint8Array(width * height);
    // Fill with soft background (7: soft lavender)
    pixels.fill(7);

    // Call custom draw function for this frame
    drawFn(pixels, width, height);

    // LZW encoder for 3-bit minimum code size
    const minCodeSize = 3;
    const clearCode = 8;
    const endCode = 9;

    let curBit = 0;
    let curByte = 0;
    const bytes = [];

    function writeBits(val, numBits) {
      for (let i = 0; i < numBits; i++) {
        if ((val >> i) & 1) curByte |= (1 << curBit);
        curBit++;
        if (curBit === 8) {
          bytes.push(curByte);
          curByte = 0;
          curBit = 0;
        }
      }
    }

    writeBits(clearCode, 4);
    for (let i = 0; i < pixels.length; i++) {
      writeBits(pixels[i], 4);
    }
    writeBits(endCode, 4);
    if (curBit > 0) bytes.push(curByte);

    const blocks = [];
    blocks.push(Buffer.from([minCodeSize]));
    let offset = 0;
    while (offset < bytes.length) {
      const chunkSize = Math.min(bytes.length - offset, 254);
      blocks.push(Buffer.from([chunkSize]));
      blocks.push(Buffer.from(bytes.slice(offset, offset + chunkSize)));
      offset += chunkSize;
    }
    blocks.push(Buffer.from([0x00]));

    return Buffer.concat([gce, id, Buffer.concat(blocks)]);
  }

  // Helper circle
  function drawCircle(pixels, cx, cy, r, color) {
    for (let y = cy - r; y <= cy + r; y++) {
      for (let x = cx - r; x <= cx + r; x++) {
        if (x >= 0 && x < width && y >= 0 && y < height) {
          if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r) {
            pixels[y * width + x] = color;
          }
        }
      }
    }
  }

  // Frame 1: 3 smiling faces
  const frame1 = makeFrame((p) => {
    // Face 1 (left)
    drawCircle(p, 30, 25, 14, 1); // Yellow
    drawCircle(p, 25, 22, 2, 5);  // Eye
    drawCircle(p, 35, 22, 2, 5);  // Eye
    drawCircle(p, 30, 30, 3, 5);  // Smile

    // Face 2 (center)
    drawCircle(p, 60, 25, 15, 2); // Orange
    drawCircle(p, 55, 22, 2, 5);
    drawCircle(p, 65, 22, 2, 5);
    drawCircle(p, 60, 30, 4, 5);

    // Face 3 (right)
    drawCircle(p, 90, 25, 14, 4); // Emerald
    drawCircle(p, 85, 22, 2, 5);
    drawCircle(p, 95, 22, 2, 5);
    drawCircle(p, 90, 30, 3, 5);
  }, 45);

  // Frame 2: Faces wink & blush with stars
  const frame2 = makeFrame((p) => {
    // Face 1 (winking)
    drawCircle(p, 30, 25, 14, 1);
    drawCircle(p, 25, 22, 2, 5);
    // Wink line
    for (let wx = 33; wx <= 37; wx++) p[22 * width + wx] = 5;
    drawCircle(p, 30, 30, 4, 6); // Happy open mouth
    drawCircle(p, 23, 27, 2, 6); // Blush
    drawCircle(p, 37, 27, 2, 6); // Blush

    // Face 2 (star eye)
    drawCircle(p, 60, 24, 16, 2);
    drawCircle(p, 55, 21, 3, 3); // Purple spark
    drawCircle(p, 65, 21, 3, 3);
    drawCircle(p, 60, 30, 4, 5);

    // Face 3 (big smile)
    drawCircle(p, 90, 25, 14, 4);
    for (let wx = 83; wx <= 87; wx++) p[21 * width + wx] = 5;
    drawCircle(p, 95, 22, 2, 5);
    drawCircle(p, 90, 30, 4, 6);
  }, 45);

  const trailer = Buffer.from([0x3B]);
  return Buffer.concat([header, lsd, gctBuf, loopExt, frame1, frame2, trailer]);
}

const gifBuffer = createFaceAnimatedGif(120, 50);

const dirs = [
  path.join(process.cwd(), 'public', 'images'),
  path.join(process.cwd(), 'dist', 'images')
];

dirs.forEach(d => {
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'face-animated.webp'), gifBuffer);
  fs.writeFileSync(path.join(d, 'face-animated.gif'), gifBuffer);
});

console.log('Successfully generated animated face badge at /images/face-animated.webp!');
