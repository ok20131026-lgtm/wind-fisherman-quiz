import fs from 'fs';
import path from 'path';

const root = process.cwd();
const src = path.join(root, 'index.html');
const distDir = path.join(root, 'dist');
const out = path.join(distDir, 'index.html');

function normalizeUrl(value) {
  if (!value) return '';
  const v = String(value).trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v.replace(/\/$/, '');
  return `https://${v.replace(/\/$/, '')}`;
}

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '';
const publicUrl = normalizeUrl(process.env.PUBLIC_URL || vercelUrl);
const kakaoKey = (process.env.KAKAO_JS_KEY || process.env.VITE_KAKAO_JS_KEY || '').trim() || 'YOUR_KAKAO_JAVASCRIPT_KEY';

fs.mkdirSync(distDir, { recursive: true });
let html = fs.readFileSync(src, 'utf8');
html = html.replaceAll('__PUBLIC_URL__', publicUrl);
html = html.replaceAll('__KAKAO_JS_KEY__', kakaoKey);
fs.writeFileSync(out, html, 'utf8');

console.log('Build complete');
console.log(`publicUrl=${publicUrl || '(not set; runtime URL will be used)'}`);
console.log(`kakaoJsKey=${kakaoKey === 'YOUR_KAKAO_JAVASCRIPT_KEY' ? '(not set)' : '(set)'}`);
