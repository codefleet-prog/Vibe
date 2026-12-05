// Pre-compress the static export so nginx can serve it with `gzip_static` /
// `brotli_static`.
//
// Why: the export is served by plain nginx with no Node process. On-the-fly
// gzip costs CPU per request and has to use a low compression level, so the
// site was shipping ~760 KB of uncompressed JS/CSS/font bytes to every mobile
// visitor. Compressing once at build time lets us use the maximum level for
// free at request time.
//
// Writes `<file>.gz` and `<file>.br` next to each compressible asset. nginx
// picks them up automatically and falls back to the original for clients that
// do not send the matching Accept-Encoding.
//
// Run by `npm run build` (see package.json).

import { constants, brotliCompressSync, gzipSync } from "node:zlib";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, extname, relative } from "node:path";

const OUT_DIR = new URL("../out/", import.meta.url).pathname;

// Text formats only. woff2, webp, png and ico are already compressed — running
// them through gzip makes them bigger and wastes build time.
const COMPRESSIBLE = new Set([
  ".html", ".css", ".js", ".mjs", ".json", ".svg", ".txt", ".xml", ".map", ".webmanifest",
]);

// Below this, the ~200 bytes of framing outweigh anything we save.
const MIN_BYTES = 512;

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.isFile()) yield full;
  }
}

let files = 0;
let rawTotal = 0;
let gzTotal = 0;
let brTotal = 0;

for (const file of walk(OUT_DIR)) {
  const ext = extname(file).toLowerCase();
  if (!COMPRESSIBLE.has(ext)) continue;
  if (file.endsWith(".gz") || file.endsWith(".br")) continue;

  const raw = readFileSync(file);
  if (raw.length < MIN_BYTES) continue;

  const gz = gzipSync(raw, { level: 9 });
  const br = brotliCompressSync(raw, {
    params: {
      [constants.BROTLI_PARAM_QUALITY]: 11,
      [constants.BROTLI_PARAM_SIZE_HINT]: raw.length,
    },
  });

  // Keep only the variants that actually win — nginx falls back to the
  // original when a precompressed sibling is absent.
  if (gz.length < raw.length) {
    writeFileSync(`${file}.gz`, gz);
    gzTotal += gz.length;
  } else {
    gzTotal += raw.length;
  }
  if (br.length < raw.length) {
    writeFileSync(`${file}.br`, br);
    brTotal += br.length;
  } else {
    brTotal += raw.length;
  }

  files += 1;
  rawTotal += raw.length;
}

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
const pct = (n) => `${((1 - n / rawTotal) * 100).toFixed(0)}%`;

console.log(
  `precompress: ${files} files, ${kb(rawTotal)} raw → ` +
    `${kb(gzTotal)} gzip (-${pct(gzTotal)}), ${kb(brTotal)} brotli (-${pct(brTotal)})`,
);

if (files === 0) {
  console.error(`precompress: no compressible files under ${relative(process.cwd(), OUT_DIR)} — did the build run?`);
  process.exit(1);
}
