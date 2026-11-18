const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 table
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    if (c & 1) c = 0xEDB88320 ^ (c >>> 1);
    else c = c >>> 1;
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type);
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const toCrc = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(toCrc), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgbaBuffer) {
  const signature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  
  // IHDR
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;  // bit depth
  ihdrData[9] = 6;  // RGBA
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace
  const ihdrChunk = makeChunk('IHDR', ihdrData);

  // Scanlines with filter byte 0 (None)
  const scanlineLength = 1 + width * 4;
  const filtered = Buffer.alloc(height * scanlineLength);
  for (let y = 0; y < height; y++) {
    filtered[y * scanlineLength] = 0; // filter None
    rgbaBuffer.copy(
      filtered,
      y * scanlineLength + 1,
      y * width * 4,
      (y + 1) * width * 4
    );
  }

  const compressed = zlib.deflateSync(filtered, { level: 9 });
  const idatChunk = makeChunk('IDAT', compressed);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function decodePNG(filePath) {
  const buf = fs.readFileSync(filePath);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  let offset = 8;
  const idatChunks = [];
  while (offset < buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.slice(offset + 4, offset + 8).toString();
    if (type === 'IDAT') idatChunks.push(buf.slice(offset + 8, offset + 8 + len));
    offset += 12 + len;
  }
  const decompressed = zlib.inflateSync(Buffer.concat(idatChunks));
  const bytesPerPixel = 4;
  const stride = width * bytesPerPixel;
  const raw = Buffer.alloc(width * height * bytesPerPixel);
  let srcPos = 0;
  for (let y = 0; y < height; y++) {
    const filter = decompressed[srcPos++];
    const rowStart = y * stride;
    const prevRowStart = (y - 1) * stride;
    for (let x = 0; x < stride; x++) {
      const byte = decompressed[srcPos++];
      const left = x >= bytesPerPixel ? raw[rowStart + x - bytesPerPixel] : 0;
      const up = y > 0 ? raw[prevRowStart + x] : 0;
      const upLeft = (y > 0 && x >= bytesPerPixel) ? raw[prevRowStart + x - bytesPerPixel] : 0;
      let val = 0;
      if (filter === 0) val = byte;
      else if (filter === 1) val = (byte + left) & 0xFF;
      else if (filter === 2) val = (byte + up) & 0xFF;
      else if (filter === 3) val = (byte + Math.floor((left + up) / 2)) & 0xFF;
      else if (filter === 4) {
        const p = left + up - upLeft;
        const pa = Math.abs(p - left), pb = Math.abs(p - up), pc = Math.abs(p - upLeft);
        let pr = (pa <= pb && pa <= pc) ? left : (pb <= pc ? up : upLeft);
        val = (byte + pr) & 0xFF;
      }
      raw[rowStart + x] = val;
    }
  }
  return { width, height, raw };
}

// Resample / scale image with bilinear interpolation
function resizeRGBA(src, sw, sh, dw, dh) {
  const dst = Buffer.alloc(dw * dh * 4);
  const xRatio = sw / dw;
  const yRatio = sh / dh;

  for (let y = 0; y < dh; y++) {
    const sy = y * yRatio;
    const y0 = Math.floor(sy);
    const y1 = Math.min(y0 + 1, sh - 1);
    const yLerp = sy - y0;

    for (let x = 0; x < dw; x++) {
      const sx = x * xRatio;
      const x0 = Math.floor(sx);
      const x1 = Math.min(x0 + 1, sw - 1);
      const xLerp = sx - x0;

      const idx00 = (y0 * sw + x0) * 4;
      const idx10 = (y0 * sw + x1) * 4;
      const idx01 = (y1 * sw + x0) * 4;
      const idx11 = (y1 * sw + x1) * 4;
      const dstIdx = (y * dw + x) * 4;

      for (let c = 0; c < 4; c++) {
        const top = src[idx00 + c] * (1 - xLerp) + src[idx10 + c] * xLerp;
        const btm = src[idx01 + c] * (1 - xLerp) + src[idx11 + c] * xLerp;
        dst[dstIdx + c] = Math.round(top * (1 - yLerp) + btm * yLerp);
      }
    }
  }
  return dst;
}

// 1. Load user's uploaded 3D cursor image
const inputPath = 'C:/Users/Pozomind/.gemini/antigravity/brain/b5f99d01-55f6-4ec4-a452-c8e47ad4e244/.user_uploaded/media_1794992740427_7d477b77.png';
const { width: srcW, height: srcH, raw: srcRaw } = decodePNG(inputPath);

// Bounding box from earlier analysis: minX: 55, maxX: 304, minY: 59, maxY: 296
// Tip is at (60, 63)
// We want to crop from (cropX, cropY) = (57, 57) so tip is at exactly (3, 6)
// or (cropX, cropY) = (59, 61) so tip is at (1, 2)
const cropX0 = 56;
const cropY0 = 58;
const cropW = 304 - cropX0 + 4; // ~252
const cropH = 296 - cropY0 + 4; // ~242

console.log('Cropping to:', { cropW, cropH });

const croppedRaw = Buffer.alloc(cropW * cropH * 4);
for (let y = 0; y < cropH; y++) {
  for (let x = 0; x < cropW; x++) {
    const sx = cropX0 + x;
    const sy = cropY0 + y;
    const dstIdx = (y * cropW + x) * 4;
    if (sx < srcW && sy < srcH) {
      const srcIdx = (sy * srcW + sx) * 4;
      srcRaw.copy(croppedRaw, dstIdx, srcIdx, srcIdx + 4);
    }
  }
}

// Save High-Res Cropped 3D Cursor (252x242) for ultra-crisp display in React component
const hiResPNG = encodePNG(cropW, cropH, croppedRaw);
const outPublic = path.resolve(__dirname, '../public/cursor-3d.png');
fs.writeFileSync(outPublic, hiResPNG);
console.log('Saved high-res 3D cursor:', outPublic, hiResPNG.length, 'bytes');

// Also save native 32x32 and 48x48 versions for CSS cursor fallback
const native32 = resizeRGBA(croppedRaw, cropW, cropH, 32, 32);
const png32 = encodePNG(32, 32, native32);
const outNative32 = path.resolve(__dirname, '../public/cursor-3d-32.png');
fs.writeFileSync(outNative32, png32);

const native48 = resizeRGBA(croppedRaw, cropW, cropH, 48, 48);
const png48 = encodePNG(48, 48, native48);
const outNative48 = path.resolve(__dirname, '../public/cursor-3d-48.png');
fs.writeFileSync(outNative48, png48);

console.log('Successfully created all 3D cursor assets!');
