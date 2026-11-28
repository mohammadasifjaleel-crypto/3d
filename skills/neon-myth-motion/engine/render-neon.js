// Render a neon storyboard JSON to JPEG frames (then ffmpeg -> MP4).
// usage: node engine/render-neon.js storyboards/bible-red-sea.json out/frames [--stills 0.5,2,5]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [tlPath, outDir, flag, list] = process.argv.slice(2);
  if (!tlPath || !outDir) { console.log('usage: node render-neon.js <timeline.json> <outDir> [--stills t1,t2]'); process.exit(1); }
  const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  await page.goto('file://' + path.resolve(__dirname, 'neon-engine.html') + '?render');
  await page.waitForFunction(() => window.ready === true, null, { timeout: 60000 });
  await page.evaluate(j => window.loadTimeline(j), tl);
  const fps = tl.fps || 30, dur = tl.duration || Math.max(...tl.shots.map(s => s.end));
  const times = flag === '--stills' ? list.split(',').map(Number) : [...Array(Math.round(dur * fps)).keys()].map(f => f / fps);
  for (let i = 0; i < times.length; i++) {
    const data = await page.evaluate(t => { window.renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', 0.92); }, times[i]);
    const name = flag === '--stills' ? `t${times[i].toFixed(2)}.jpg` : `f${String(i).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(outDir, name), Buffer.from(data.split(',')[1], 'base64'));
    if (i % 60 === 0) console.log('frame', i, '/', times.length);
  }
  await browser.close();
})();
