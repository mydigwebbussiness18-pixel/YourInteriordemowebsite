import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'assets', 'optimized');
const MANIFEST_PATH = path.join(ROOT, 'src', 'config', 'imageManifest.ts');

const SOURCES = [
  { dir: path.join(ROOT, 'public', 'assets', 'aistudio'), urlPrefix: '/assets/aistudio' },
  { dir: path.join(ROOT, 'src', 'assets', 'images'), urlPrefix: '/src/assets/images' },
];

const WIDTHS = [480, 960, 1440];

async function getDimensions(filePath) {
  const { stdout } = await execFileAsync('identify', ['-format', '%w %h', filePath]);
  const [w, h] = stdout.trim().split(/\s+/).map(Number);
  return { width: w || 1200, height: h || 900 };
}

async function generateLqip(filePath) {
  const tmpFile = path.join(OUT_DIR, `tmp_${path.basename(filePath)}.webp`);
  await execFileAsync('convert', [
    filePath,
    '-strip',
    '-resize',
    '24x24>',
    '-quality',
    '42',
    tmpFile,
  ]);
  const buf = fs.readFileSync(tmpFile);
  fs.unlinkSync(tmpFile);
  return `data:image/webp;base64,${buf.toString('base64')}`;
}

async function processImage(filePath, publicKey) {
  const ext = path.extname(filePath);
  const baseName = path.basename(filePath, ext).replace(/[^a-zA-Z0-9_-]/g, '_');

  const { width, height } = await getDimensions(filePath);
  const lqip = await generateLqip(filePath);

  const webpEntries = [];
  const avifEntries = [];

  for (const targetW of WIDTHS) {
    const effectiveW = Math.min(targetW, width);
    const webpFile = `${baseName}_${targetW}w.webp`;
    const avifFile = `${baseName}_${targetW}w.avif`;
    const webpOut = path.join(OUT_DIR, webpFile);
    const avifOut = path.join(OUT_DIR, avifFile);

    if (!fs.existsSync(webpOut)) {
      await execFileAsync('convert', [
        filePath,
        '-strip',
        '-resize',
        `${targetW}x>`,
        '-quality',
        targetW <= 480 ? '78' : '82',
        webpOut,
      ]);
    }

    if (!fs.existsSync(avifOut)) {
      await execFileAsync('convert', [
        filePath,
        '-strip',
        '-resize',
        `${targetW}x>`,
        '-quality',
        targetW <= 480 ? '58' : '62',
        avifOut,
      ]);
    }

    webpEntries.push(`/assets/optimized/${webpFile} ${effectiveW}w`);
    avifEntries.push(`/assets/optimized/${avifFile} ${effectiveW}w`);

    if (effectiveW >= width) break;
  }

  return {
    key: publicKey,
    entry: {
      width,
      height,
      lqip,
      webpSrcSet: webpEntries.join(', '),
      avifSrcSet: avifEntries.join(', '),
      fallbackWebp: `/assets/optimized/${baseName}_${WIDTHS.find((w) => w >= Math.min(960, width)) || WIDTHS[1]}w.webp`,
    },
  };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const jobs = [];
  for (const src of SOURCES) {
    if (!fs.existsSync(src.dir)) continue;
    const files = fs
      .readdirSync(src.dir)
      .filter((f) => /\.(png|jpe?g)$/i.test(f))
      .sort();
    for (const file of files) {
      jobs.push({
        filePath: path.join(src.dir, file),
        publicKey: `${src.urlPrefix}/${file}`,
      });
    }
  }

  // Process with bounded concurrency of 4
  const manifest = {};
  const concurrency = 4;
  for (let i = 0; i < jobs.length; i += concurrency) {
    const batch = jobs.slice(i, i + concurrency);
    const results = await Promise.all(
      batch.map((job) => processImage(job.filePath, job.publicKey))
    );
    for (const res of results) {
      manifest[res.key] = res.entry;
    }
    console.log(`Processed ${Math.min(i + concurrency, jobs.length)} / ${jobs.length}`);
  }

  const content = `/**
 * Auto-generated responsive AVIF / WebP image manifest with dimensions & LQIP placeholders.
 * Re-run \`node scripts/optimize-images.mjs\` whenever new studio images are added.
 */

export interface OptimizedImageMeta {
  width: number;
  height: number;
  lqip: string;
  webpSrcSet: string;
  avifSrcSet: string;
  fallbackWebp: string;
}

export const IMAGE_MANIFEST: Record<string, OptimizedImageMeta> = ${JSON.stringify(manifest, null, 2)};
`;

  fs.writeFileSync(MANIFEST_PATH, content, 'utf8');
  console.log(`Wrote manifest for ${Object.keys(manifest).length} images to ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
