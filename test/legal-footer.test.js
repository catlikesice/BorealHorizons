const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

test('privacy and terms pages exist with expected titles and cross-links', () => {
  const privacy = fs.readFileSync(path.join(root, 'privacypolicy.html'), 'utf8');
  const terms = fs.readFileSync(path.join(root, 'termsandconditions.html'), 'utf8');

  assert.match(privacy, /<title>Privacy Policy/);
  assert.match(privacy, /href="termsandconditions\.html"/);
  assert.match(privacy, /site-preferences\.js/);
  assert.match(privacy, /<main class="content legal-page"/);

  assert.match(terms, /<title>Terms and Conditions/);
  assert.match(terms, /href="privacypolicy\.html"/);
  assert.match(terms, /site-preferences\.js/);
  assert.match(terms, /<main class="content legal-page"/);
});

test('site-preferences loads the shared footer script on every page', () => {
  const source = fs.readFileSync(path.join(root, 'site-preferences.js'), 'utf8');
  assert.match(source, /function loadSiteFooter/);
  assert.match(source, /assets\/site-footer\.js/);
  assert.match(source, /loadSiteFooter\(\)/);
});

test('site-footer script targets copyright footers and legal page filenames', () => {
  const source = fs.readFileSync(path.join(root, 'assets/site-footer.js'), 'utf8');
  assert.match(source, /privacypolicy\.html/);
  assert.match(source, /termsandconditions\.html/);
  assert.match(source, /data-site-footer-links/);
  assert.match(source, /footer-privacy/);
  assert.match(source, /footer-terms/);
  assert.match(source, /\.references/);
  assert.match(source, /\.wiki-tag/);
  assert.match(source, /Privacy Policy/);
  assert.match(source, /Terms and Conditions/);
});

test('business client footer points at the privacy and terms HTML pages', () => {
  const html = fs.readFileSync(path.join(root, 'contact us business client.html'), 'utf8');
  assert.match(html, /href="privacypolicy\.html"/);
  assert.match(html, /href="termsandconditions\.html"/);
  assert.doesNotMatch(html, /href="\/privacy"/);
  assert.doesNotMatch(html, /href="\/terms"/);
});

test('styles cover footer legal links and legal page spacing', () => {
  const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
  assert.match(css, /footer \.footer-nav/);
  assert.match(css, /\.legal-page \.legal-updated/);
});
