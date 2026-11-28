// Usage: npm run seed:pages
// Usage: npm run seed:pages:force   (also OVERWRITES title/content of the default pages with the latest built-in text)
// Copies the built-in pages (About, Privacy Policy, Terms, Disclaimer, Cookie Policy, Advertise With Us)
// into MongoDB so you can edit them in Admin -> Pages. Existing pages are NOT overwritten.
import mongoose from 'mongoose';
import { readFileSync, existsSync } from 'node:fs';

for (const f of ['.env.local', '.env']) {
  if (!existsSync(f)) continue;
  for (const line of readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}
const uri = process.env.MONGODB_URI;
if (!uri) { console.error('MONGODB_URI is not set. Create .env.local first.'); process.exit(1); }

// lib/defaultPages.js is plain ESM with no imports, so load it from a data: URL (works whatever package "type" is).
const src = readFileSync(new URL('../lib/defaultPages.js', import.meta.url), 'utf8');
const { DEFAULT_PAGES } = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));

const Page = mongoose.models.Page || mongoose.model('Page', new mongoose.Schema({
  title: String, slug: { type: String, unique: true }, content: String, metaDescription: { type: String, default: '' },
  showInFooter: { type: Boolean, default: true }, status: { type: String, default: 'published' },
}, { timestamps: true }));

await mongoose.connect(uri);
const force = process.argv.includes('--force');
let added = 0;
for (const [slug, p] of Object.entries(DEFAULT_PAGES)) {
  const r = await Page.updateOne({ slug }, { $setOnInsert: { slug, title: p.title, content: p.content, metaDescription: p.metaDescription || '', showInFooter: true, status: 'published' } }, { upsert: true });
  if (r.upsertedCount) { added += 1; console.log('  added   /' + slug); }
  else if (force) { await Page.updateOne({ slug }, { $set: { title: p.title, content: p.content, metaDescription: p.metaDescription || '' } }); console.log('  updated /' + slug); }
  else console.log('  exists  /' + slug + ' (kept; use --force to overwrite)');
}
console.log(`Done. ${added} page(s) added. Edit them in Admin -> Pages.`);
await mongoose.disconnect();
