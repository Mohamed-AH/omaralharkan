// Draw the home-screen, install and tab icons from icons/icon.svg (the master: the site's eight-point star with a Ruqaa ع).
// Needs Node and Playwright with Chromium. Run after changing icons/icon.svg:  node tools/make_icons.js
//   apple-touch-icon.png       180×180, square and opaque: iOS rounds the corners itself
//   icons/icon-192/512.png     rounded square for browsers and desktop installs (manifest purpose "any")
//   icons/maskable-192/512.png full-bleed, art inside the 80% safe circle (manifest purpose "maskable", Android)
//   favicon.svg + favicon.ico  rounded tab icon (ico holds 16, 32 and 48)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MASTER = fs.readFileSync(path.join(ROOT, 'icons', 'icon.svg'), 'utf8');

// Scale the art around the centre; optionally round the background's corners (transparent outside).
const variant = (scale, radius) => {
  let s = MASTER.replace(/<!--[\s\S]*?-->\n?/, '');
  if (scale !== 1) s = s.replace('<g id="art"', `<g id="art" transform="translate(512 512) scale(${scale}) translate(-512 -512)"`);
  if (radius) s = s.replace('<rect id="bg" width="1024" height="1024"', `<rect id="bg" width="1024" height="1024" rx="${radius}"`);
  return s;
};
const SQUARE = variant(1, 0), ROUND = variant(1.08, 230), MASK = variant(0.86, 0);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const png = async (svg, size) => {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
    return p.screenshot({ type: 'png', omitBackground: true });
  };
  const out = (f, buf) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), buf); };

  out('apple-touch-icon.png', await png(SQUARE, 180));
  for (const n of [192, 512]) {
    out(`icons/icon-${n}.png`, await png(ROUND, n));
    out(`icons/maskable-${n}.png`, await png(MASK, n));
  }
  out('favicon.svg', ROUND.replace(/\s*\n\s*/g, '\n'));

  // .ico = 6-byte header, a 16-byte entry per image, then the PNGs themselves.
  const imgs = [];
  for (const n of [16, 32, 48]) imgs.push([n, await png(ROUND, n)]);
  const head = Buffer.alloc(6 + 16 * imgs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
  let off = head.length;
  imgs.forEach(([n, buf], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(n, e); head.writeUInt8(n, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(buf.length, e + 8); head.writeUInt32LE(off, e + 12); off += buf.length;
  });
  out('favicon.ico', Buffer.concat([head, ...imgs.map(x => x[1])]));
  await b.close();
  console.log('icons written');
})();
