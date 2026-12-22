// npm run build: writes the finished site to dist/.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { renderSite } from './src/render.mjs';

const out = join(import.meta.dirname, 'dist');
try {
  const files = renderSite();
  rmSync(out, { recursive: true, force: true });
  for (const [path, data] of files) {
    mkdirSync(dirname(join(out, path)), { recursive: true });
    writeFileSync(join(out, path), data);
  }
  console.log(`Built ${files.size} files in dist/`);
} catch (error) {
  console.error(`\nThe site was not built.\n${error.message}\n`);
  process.exit(1);
}
