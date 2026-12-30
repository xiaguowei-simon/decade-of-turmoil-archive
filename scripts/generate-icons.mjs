// 生成符合 PWA 标准的纯 Node 合法 PNG 图标（无外部二进制依赖）
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createArchivalPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const bg = [29, 53, 82, 255];      // #1D3552 深墨蓝
  const paper = [246, 242, 233, 255]; // #F6F2E9 宣纸米白
  const seal = [140, 45, 45, 255];    // #8C2D2D 低饱和暗红
  const border = [229, 218, 199, 110];

  const pad = Math.round(size * 0.08);
  const inner = Math.round(size * 0.16);
  const sealTop = Math.round(size * 0.22);
  const sealBottom = Math.round(size * 0.31);
  const sealLeft = Math.round(size * 0.36);
  const sealRight = Math.round(size * 0.64);
  const colLeft = Math.round(size * 0.28);
  const colRight = Math.round(size * 0.72);

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      let color = bg;
      const inFrame = x >= pad && x < size - pad && y >= pad && y < size - pad;
      const onOuterLine =
        inFrame &&
        (x === pad || x === size - pad - 1 || y === pad || y === size - pad - 1 ||
         x === pad + 1 || x === size - pad - 2 || y === pad + 1 || y === size - pad - 2);

      if (onOuterLine) {
        color = border;
      } else if (x >= sealLeft && x <= sealRight && y >= sealTop && y <= sealBottom) {
        color = seal;
      } else if (
        y >= Math.round(size * 0.40) &&
        y <= Math.round(size * 0.44) &&
        x >= colLeft &&
        x <= colRight
      ) {
        color = paper;
      } else if (
        y >= Math.round(size * 0.52) &&
        y <= Math.round(size * 0.56) &&
        x >= Math.round(size * 0.24) &&
        x <= Math.round(size * 0.76)
      ) {
        color = paper;
      } else if (
        y >= Math.round(size * 0.64) &&
        y <= Math.round(size * 0.68) &&
        x >= colLeft &&
        x <= colRight
      ) {
        color = paper;
      } else if (
        y >= Math.round(size * 0.40) &&
        y <= Math.round(size * 0.76) &&
        x >= Math.round(size * 0.48) &&
        x <= Math.round(size * 0.52)
      ) {
        color = paper;
      } else if (
        x >= inner && x <= size - inner &&
        (y === Math.round(size * 0.80) || y === Math.round(size * 0.80) + 1)
      ) {
        color = border;
      }

      const idx = rowStart + 1 + x * 4;
      raw[idx] = color[0];
      raw[idx + 1] = color[1];
      raw[idx + 2] = color[2];
      raw[idx + 3] = color[3];
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

const outDir = path.resolve(process.cwd(), 'public/icons');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon-192.png'), createArchivalPng(192));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), createArchivalPng(512));
console.log('Generated public/icons/icon-192.png and icon-512.png');
