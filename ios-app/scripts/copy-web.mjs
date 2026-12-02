// Copies the web app from ../notulen into www/ (Capacitor's webDir).
// The service worker and PWA manifest are skipped: the native app ships its files inside the bundle.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, '..', 'notulen');
const out = join(root, 'www');
const skip = new Set(['sw.js', 'manifest.webmanifest']);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true, filter: p => !skip.has(basename(p)) });
console.log('Web app copied to www/');
