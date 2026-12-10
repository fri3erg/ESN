// Copies the ESN brand kit (fonts, esn.css, one official logo) into a game, as <folder>/esn/.
//   node scripts/add-brand.mjs <game folder> <logo>
// <logo> is a file name in assets/logos: color-on-light, color-on-dark (the usual two), or one colour for backgrounds
// that clash with the star: white, black, cyan, magenta, green, orange, darkblue.
// Then, in index.html before <style>:  <link rel="stylesheet" href="esn/esn.css">
// on the start screen:                 <img class="esnlogo" src="esn/logo.svg" width="144" height="80" alt="ESN Bologna">
// and at its bottom:                   <p class="credit">Developed by Elia Friberg</p>
import fs from 'node:fs';
import path from 'node:path';
const [folder, logo] = process.argv.slice(2);
const assets = new URL('../assets/', import.meta.url);
const svg = new URL(`logos/${logo}.svg`, assets);
if (!folder || !fs.existsSync(folder) || !fs.existsSync(svg)) {
  console.error('usage: add-brand.mjs <game folder> <logo>; logos:', fs.readdirSync(new URL('logos/', assets)).map(f => f.replace('.svg', '')).join(', '));
  process.exit(1);
}
const out = path.join(folder, 'esn');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(new URL('fonts/', assets))) if (f.endsWith('.woff2')) fs.copyFileSync(new URL(`fonts/${f}`, assets), path.join(out, f));
fs.copyFileSync(new URL('esn.css', assets), path.join(out, 'esn.css'));
fs.copyFileSync(svg, path.join(out, 'logo.svg'));
console.log(`${out}: esn.css, fonts, logo (${logo})`);
