import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join, dirname, resolve, normalize } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ── 1. Collect all HTML files ──
function walk(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      walk(full, acc);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

const htmlFiles = walk(ROOT);
console.log(`📂 Found ${htmlFiles.length} HTML files\n`);

// ── 2. Parse vercel.json rewrites ──
const vercelJson = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
const rewrites = vercelJson.rewrites || [];
const redirects = vercelJson.redirects || [];

// Build a map: source pattern → destination
function matchesRewrite(pathname) {
  for (const r of [...redirects, ...rewrites]) {
    const src = r.source.replace(/\*$/, ''); // strip trailing *
    if (pathname === src || pathname.startsWith(src + '/') || pathname.startsWith(src)) {
      return r.destination;
    }
  }
  return null;
}

// ── 3. Extract internal links from HTML ──
const internalLinkRegex = /<a\s[^>]*href=["']([^"']+)["'][^>]*>/gi;

const allLinks = new Map(); // url → Set of source files

for (const file of htmlFiles) {
  const content = readFileSync(file, 'utf8');
  const relPath = normalize(join(file.replace(ROOT, '').replace(/^\//, ''), '')).replace(/\\/g, '/');
  let match;
  while ((match = internalLinkRegex.exec(content)) !== null) {
    let href = match[1].trim();
    // Skip external links, anchors, mailto, tel, javascript
    if (/^(https?:|mailto:|tel:|javascript:|#)/i.test(href)) continue;
    // Skip pure anchors
    if (href.startsWith('#')) continue;
    
    // Normalize: remove leading ./ and resolve
    href = href.replace(/^\.\//, '');
    
    // Store: key = href, value = source file
    if (!allLinks.has(href)) allLinks.set(href, new Set());
    allLinks.get(href).add(relPath);
  }
}

console.log(`🔗 Found ${allLinks.size} unique internal links\n`);

// ── 4. Check local file existence ──
function localFileExists(urlPath) {
  // Try direct file
  const candidates = [
    urlPath,                           // e.g. /privacy → /privacy.html or /privacy/index.html
    urlPath + '.html',
    join(urlPath, 'index.html'),
  ];
  for (const c of candidates) {
    const full = join(ROOT, c);
    if (existsSync(full) && statSync(full).isFile()) return true;
  }
  // Check rewrite rules
  const dest = matchesRewrite(urlPath);
  if (dest) {
    const destCandidates = [dest, dest + '.html', join(dest, 'index.html')];
    for (const c of destCandidates) {
      const full = join(ROOT, c);
      if (existsSync(full) && statSync(full).isFile()) return true;
    }
  }
  return false;
}

const localMissing = [];
for (const [href, sources] of allLinks) {
  // Normalize href for local check
  let checkPath = href.startsWith('/') ? href : '/' + href;
  if (!localFileExists(checkPath)) {
    localMissing.push({ href, sources: [...sources] });
  }
}

console.log(`❌ ${localMissing.length} local file(s) missing:\n`);
for (const m of localMissing) {
  console.log(`  ${m.href}`);
  console.log(`    ← referenced by: ${m.sources.join(', ')}`);
}

// ── 5. Live check ──
const liveUrls = new Set();
for (const href of allLinks.keys()) {
  let path = href.startsWith('/') ? href : '/' + href;
  // Only check canonical-looking paths (skip query strings, fragments)
  path = path.split('?')[0].split('#')[0];
  liveUrls.add('https://glq-api.asia' + path);
}
// Also add known key pages
const keyPages = ['/', '/privacy', '/blog', '/refund', '/terms', '/charge-decode', '/charge-decode/about', '/charge-decode/privacy', '/charge-decode/pages/spotify-usa', '/charge-decode/pages/amzn-mktp', '/charge-decode/pages/netflix-explained', '/charge-decode/pages/adobe-explained', '/netflix-explained', '/adobe-explained'];
for (const p of keyPages) liveUrls.add('https://glq-api.asia' + p);

console.log(`\n🌐 Checking ${liveUrls.size} live URLs...\n`);

async function checkLive(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'manual' });
    return { url, status: res.status };
  } catch (e) {
    return { url, status: 'ERROR: ' + e.message };
  }
}

const liveResults = [];
const batchSize = 10;
const urls = [...liveUrls];
for (let i = 0; i < urls.length; i += batchSize) {
  const batch = urls.slice(i, i + batchSize);
  const results = await Promise.all(batch.map(checkLive));
  liveResults.push(...results);
}

const liveBad = liveResults.filter(r => r.status !== 200 && r.status !== 301 && r.status !== 308 && r.status !== 302 && r.status !== 307);
console.log(`❌ ${liveBad.length} live URL(s) returning non-200/redirect:\n`);
for (const r of liveBad) {
  console.log(`  ${r.url} → ${r.status}`);
}

// ── 6. Final summary ──
console.log('\n' + '═'.repeat(60));
console.log('📊 FINAL REPORT');
console.log('═'.repeat(60));
console.log(`HTML files scanned:    ${htmlFiles.length}`);
console.log(`Internal links found:  ${allLinks.size}`);
console.log(`Local file missing:    ${localMissing.length}`);
console.log(`Live URL checked:      ${liveUrls.size}`);
console.log(`Live URL bad:          ${liveBad.length}`);
