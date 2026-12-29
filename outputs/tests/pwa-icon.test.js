const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const base = path.join(__dirname, '..', 'nap-pwa');
const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(base, 'manifest.webmanifest'), 'utf8'));
const serviceWorker = fs.readFileSync(path.join(base, 'sw.js'), 'utf8');
const theme = fs.readFileSync(path.join(base, 'theme-lilac.css'), 'utf8');

function pngSize(filename) {
  const bytes = fs.readFileSync(path.join(base, filename));
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

test('atalho do iPhone usa PNG próprio do Soneca', () => {
  assert.match(html, /rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon\.png\?v=/);
  assert.deepEqual(pngSize('apple-touch-icon.png'), [180, 180]);
  assert.match(serviceWorker, /apple-touch-icon\.png/);
});

test('manifesto oferece ícones PNG e tela inicial usa a área segura', () => {
  for (const size of [192, 512]) {
    const icon = manifest.icons.find((item) => item.src === `icon-${size}.png`);
    assert.equal(icon?.type, 'image/png');
    assert.equal(icon?.sizes, `${size}x${size}`);
    assert.deepEqual(pngSize(icon.src), [size, size]);
  }
  assert.match(html, /apple-mobile-web-app-status-bar-style" content="black-translucent"/);
  assert.match(html, /viewport-fit=cover/);
  assert.match(theme, /html,\s*body\s*\{[^}]*min-height:\s*100dvh;[^}]*background:/s);
  assert.match(theme, /html,\s*body\s*\{[^}]*background-color:\s*#1b1830;/s);
  assert.match(theme, /linear-gradient\(180deg, transparent 82%, #1b1830 100%\)/);
  assert.match(theme, /body::after\s*\{[^}]*transparent 100%/s);
  assert.equal(manifest.background_color, '#1b1830');
  assert.match(theme, /\.app-shell > main\s*\{\s*padding-bottom:\s*calc\(106px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(theme, /\.bottom-nav\s*\{[^}]*position:\s*absolute;[^}]*background:\s*rgba\(57, 43, 77, \.48\)/s);
  assert.match(theme, /@media \(max-width: 560px\)\s*\{\s*\.app-shell\s*\{[^}]*position:\s*fixed;[^}]*inset:\s*0;[^}]*padding-bottom:\s*0;/s);
});
