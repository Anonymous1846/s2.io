// Fetch the current resume from the public GitHub release at build time so
// /resume is served inline from this site. GitHub release assets force
// "attachment" downloads, so they cannot be shown directly.
// Fails the build if the download is not a real PDF.
import { writeFileSync } from 'node:fs';

const SOURCE =
  'https://github.com/Anonymous1846/s2.io/releases/download/resume-latest/Sharath_Sunil_Resume.pdf';
const OUT = new URL('../public/resume.pdf', import.meta.url);

const res = await fetch(SOURCE);
if (!res.ok) throw new Error(`resume fetch failed: HTTP ${res.status}`);

const buf = Buffer.from(await res.arrayBuffer());
if (buf.length < 1000 || buf.subarray(0, 5).toString('latin1') !== '%PDF-') {
  throw new Error('resume fetch did not return a PDF');
}

writeFileSync(OUT, buf);
console.log(`resume.pdf fetched (${buf.length} bytes)`);
