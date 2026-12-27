const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('popup shows a compact feedback email row with a live copy status', () => {
  const html = read('popup.html');
  assert.match(html, /class="popup-footer"/);
  assert.match(html, /id="contactEmail"[^>]*>trustps0912@gmail\.com<\/button>/);
  assert.match(html, /id="contactCopyStatus"[^>]*class="contact-copy-status"[^>]*aria-live="polite"/);
  assert.match(html, /<div class="popup-shell">[\s\S]*<footer class="popup-footer">/);
});

test('popup outer corners use the same 10px radius as the existing panels', () => {
  const css = read('src/popup.css');
  assert.match(css, /html\{[^}]*background:transparent[^}]*border-radius:10px[^}]*overflow:hidden/);
  assert.match(css, /body\{[^}]*overflow:hidden[^}]*background:transparent/);
  assert.match(css, /\.popup-shell\{[^}]*max-height:min\(700px,100vh\)[^}]*overflow-y:auto[^}]*overflow-x:hidden[^}]*border-radius:10px/);
  assert.equal((css.match(/overflow-y:auto/g) || []).length, 1, 'only the popup shell should scroll vertically');
  assert.match(css, /section\{[^}]*border-radius:10px/);
  assert.match(css, /\.contact-copy-status:empty\{display:none\}/);
});

test('extension declares only the clipboard-write capability needed by the contact control', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.ok(manifest.permissions.includes('clipboardWrite'));
  assert.equal(manifest.version, '2.6.2');
});

test('popup email click copies the address and has a fallback path', () => {
  const js = read('popup.js');
  assert.match(js, /navigator\.clipboard\?\.writeText\)\s*\{\s*await navigator\.clipboard\.writeText\(email\)/);
  assert.match(js, /document\.execCommand\("copy"\)/);
  assert.match(js, /setTimeout\(\(\) => \{\s*feedback\.textContent = ""/);
  assert.match(js, /\$\("contactEmail"\)\.addEventListener\("click",copyContactEmail\)/);
  assert.match(js, /applyLanguage\(preference\);\s*if \(!playlistEntries\.length\) renderPlaylistEntries\(\[\]\)/);
  assert.match(js, /applyLanguage\(changes\.uiLanguage\.newValue \|\| "auto"\);\s*if \(!playlistEntries\.length\) renderPlaylistEntries\(\[\]\)/);
  assert.match(js, /applyLanguage\(values\.uiLanguage \|\| "auto"\);\s*loadPlaylists\(\)/);
  assert.match(js, /applySettings\(\);\s*$/);
});

test('all five popup languages include feedback and copy status labels', () => {
  const i18n = read('src/i18n.js');
  for (const key of ['contactFeedback', 'contactCopyLabel', 'contactCopied', 'contactCopyFailed', 'playlistEmpty']) {
    assert.equal((i18n.match(new RegExp(`${key}:`, 'g')) || []).length, 5, key);
  }
});

test('website footer provides a subdued click-to-copy contact line in five languages', () => {
  const html = read('docs/index.html');
  assert.match(html, /class="contact-line"/);
  assert.match(html, /id="copyContactEmail"[^>]*>trustps0912@gmail\.com<\/button>/);
  assert.match(html, /id="contactCopyStatus" class="contact-copy-status"[^>]*aria-live="polite"/);
  assert.match(html, /navigator\.clipboard\?\.writeText\)\s*\{await navigator\.clipboard\.writeText\(CONTACT_EMAIL\)/);
  assert.equal((html.match(/contactCopyLabel:/g) || []).length, 5);
});

test('GitHub repository README pins the feedback email near the top', () => {
  const readme = read('README.md');
  const titleAt = readme.indexOf('</h1>');
  const contactAt = readme.indexOf('trustps0912@gmail.com');
  const releaseAt = readme.indexOf('v2.6.2 正式发行版');
  assert.ok(titleAt >= 0 && contactAt > titleAt && contactAt < releaseAt);
  assert.match(readme, /```text\ntrustps0912@gmail\.com\n```/);
  assert.doesNotMatch(readme, /mailto:trustps0912@gmail\.com/);
});
