// Joins src/ into one file. One file, because Home Assistant only refreshes the
// main file after an update; separately imported files could stay out of date.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('./', import.meta.url);
const read = (path, as = 'utf8') => readFileSync(new URL(path, root), as);
const { version } = JSON.parse(read('package.json'));

const parts = ['util.js', 'data.js', 'actions.js', 'history.js', 'advice.js', 'tiles.js', 'sky.js', 'scene.js', 'plan.js', 'home.js', 'attention.js', 'lights.js', 'calendar.js', 'timeline.js', 'energy-data.js', 'energy.js', 'weather.js', 'station.js', 'aircon.js', 'thinking.js', 'handback.js', 'nightoff.js', 'motion.js', 'cameras.js', 'music.js', 'devices.js', 'pages.js', 'app.js', 'phone.js', 'card.js'];
const weights = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
const fonts = Object.entries(weights).map(([w, name]) =>
  `@font-face{font-family:"TD Barlow";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${read(`assets/Barlow-${name}.woff2`, 'base64')}) format("woff2")}`).join('');

const out = `/* Tablet Dashboard ${version}. Built from src/ by build.mjs: do not edit.
   Includes the Barlow font, SIL Open Font License 1.1, see assets/Barlow-OFL.txt */
(() => {
'use strict';
const VERSION = ${JSON.stringify(version)};
const STYLE = ${JSON.stringify(read('src/style.css'))};
const FONTS = ${JSON.stringify(fonts)};
${parts.map((p) => `// ---- ${p}\n${read(`src/${p}`)}`).join('\n')}
})();
`;
mkdirSync(new URL('dist/', root), { recursive: true });
writeFileSync(new URL('dist/tablet-dashboard.js', root), out);
console.log(`dist/tablet-dashboard.js ${version}, ${Math.round(out.length / 1024)} KB`);
