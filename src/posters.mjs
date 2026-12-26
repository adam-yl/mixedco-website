// Lists the pictures in src/posters/ for the Gallery page, newest first.
import { readFileSync, readdirSync } from 'node:fs';

const FOLDER = new URL('posters/', import.meta.url);

// Width and height, read from the start of the file, so the page keeps the right space
// for each poster while it loads.
export function size(b) {
  if (b.toString('latin1', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString('latin1', 8, 12) === 'WEBP') {
    const kind = b.toString('latin1', 12, 16);
    if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    if (kind === 'VP8L') return [(b.readUInt32LE(21) & 0x3fff) + 1, ((b.readUInt32LE(21) >> 14) & 0x3fff) + 1];
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  }
  if (b.readUInt16BE(0) === 0xffd8) {
    for (let i = 2; i + 9 < b.length; i += 2 + b.readUInt16BE(i + 2)) {
      const mark = b[i + 1];
      if (mark >= 0xc0 && mark <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mark)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
  }
  return null;
}

export function loadPosters() {
  return readdirSync(FOLDER).filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
    .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
    .map((name) => {
      const data = readFileSync(new URL(encodeURIComponent(name), FOLDER));
      const [, year, title] = name.replace(/\.\w+$/, '').match(/^(?:(\d{4})(?:-\d\d)?(?!\d))?[\s_-]*(.*)$/);
      const [width, height] = size(data) ?? [];
      return { name, data, width, height, label: [title || 'Mixed Company', 'poster'].join(' ') + (year ? `, ${year}` : '') };
    });
}
