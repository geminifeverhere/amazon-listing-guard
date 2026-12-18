// Basic sanity checks for the single-file app. Run: node tests/run-tests.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
let passed = 0;
function check(name, ok) {
  if (!ok) { console.error('FAIL:', name); process.exitCode = 1; }
  else { passed++; console.log('ok:', name); }
}

// 1. Inline script parses.
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
check('has inline script', scripts.length >= 1);
let parses = true;
try { new vm.Script(scripts.join('\n')); } catch (e) { parses = false; console.error(e.message); }
check('inline script parses', parses);

// 2. No external resources are loaded (links to trademark/GitHub sites are fine).
check('no external script src', !/<script[^>]+src=/i.test(html));
check('no external stylesheet', !/<link[^>]+rel=["']stylesheet/i.test(html));
check('no external images', !/<img[^>]+src=["']https?:/i.test(html));

// 3. No duplicate element ids.
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
check('no duplicate ids', new Set(ids).size === ids.length);

// 4. Feedback points at this repository.
check('github repo configured', html.includes('geminifeverhere/amazon-listing-guard'));
check('no placeholder repo', !html.includes('your-username/'));

// 5. All 10 marketplaces present with expected byte limits.
for (const id of ['US', 'CA', 'UK', 'DE', 'FR', 'IT', 'ES', 'AU', 'JP', 'IN']) {
  check('marketplace ' + id, html.includes(`id: '${id}'`));
}
check('JP limit 499', /id: 'JP'[^}]*limit: 499/.test(html));
check('IN limit 199', /id: 'IN'[^}]*limit: 199/.test(html));

// 6. Key rule data present.
for (const term of ['antibacterial', 'fda approved', 'best seller', 'teflon', 'velcro']) {
  check('rule term ' + term, html.toLowerCase().includes(term));
}
check('caps whitelist has LED/USB', html.includes("'LED'") && html.includes("'USB'"));

// 7. Media-category exception to the 75-char title limit.
check('media toggle present', html.includes('id="mediaCategoryToggle"'));
check('media i18n keys', (html.match(/msg_title_media_over:/g) || []).length === 4);
check('media skips Error 100476 linkage', html.includes('!isMediaCategory && tLen > 75'));

console.log(`\n${passed} checks passed`);
