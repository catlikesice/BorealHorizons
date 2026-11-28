const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

const navPages = [
  'index.html',
  'about-ecotourism.html',
  'about-us-and-partners.html',
  'account.html',
  'business-register.html',
  'contact.html',
  'environmentalmission.html',
  'crypto-reliability.html',
  'forgot-password.html',
  'hotel-chains.html',
  'login.html',
  'logout.html',
  'personal-register.html',
  'register.html',
  'search.html'
];

test('primary nav pages expose a Social Mission dropdown with About EcoTourism', () => {
  navPages.forEach((fileName) => {
    const html = fs.readFileSync(path.join(root, fileName), 'utf8');
    assert.match(html, /nav-dropdown-environment/, `${fileName} should include the social mission dropdown`);
    assert.match(html, /Social Mission/, `${fileName} should use the Social Mission label`);
    assert.match(html, /about-ecotourism\.html/, `${fileName} should link to About EcoTourism`);
    assert.match(html, /hotel-chains\.html/, `${fileName} should link to Tailored for Hotel Chains`);
    assert.equal(html.includes('Environment Mission'), false, `${fileName} should not keep the old label`);

    const envStart = html.indexOf('nav-dropdown-environment');
    const envEnd = html.indexOf('</details>', envStart);
    const envBlock = html.slice(envStart, envEnd);
    assert.equal(envBlock.includes('nav-hotel-chains'), false, `${fileName} should not keep hotel chains under Social Mission`);

    const reliabilityStart = html.indexOf('nav-dropdown-reliability');
    const reliabilityEnd = html.indexOf('</details>', reliabilityStart);
    const reliabilityBlock = html.slice(reliabilityStart, reliabilityEnd);
    assert.match(reliabilityBlock, /nav-hotel-chains/, `${fileName} should nest hotel chains under Reliable Blockchain`);
    assert.match(reliabilityBlock, /nav-reliability-link/, `${fileName} should keep Reliable Blockchain in its dropdown`);

    const homeStart = html.indexOf('nav-dropdown-home');
    const homeEnd = html.indexOf('</details>', homeStart);
    const homeBlock = html.slice(homeStart, homeEnd);
    assert.equal(homeBlock.includes('nav-hotel-chains'), false, `${fileName} should not keep hotel chains under Home`);
  });
});

test('About EcoTourism page explains the EcoTourism commitment', () => {
  const html = fs.readFileSync(path.join(root, 'about-ecotourism.html'), 'utf8');
  assert.match(html, /committed to promoting EcoTourism/i);
  assert.match(html, /nav-about-ecotourism" aria-current="page"/);
  assert.doesNotMatch(html, /Cuillin_Hills/);
  assert.match(html, /eco-header-banner/);
  assert.match(html, /images\/EstonianLake\.png/);
});

test('Hotel Chains page uses Copenhagenbysea as the hero banner', () => {
  const html = fs.readFileSync(path.join(root, 'hotel-chains.html'), 'utf8');
  assert.match(html, /hotel-chains-header-banner/);
  assert.match(html, /images\/Copenhagenbysea\.jpeg/);
  assert.match(html, /hotel-chains-hero-title/);
});

test('Environmental Mission page uses unsustainability as the hero banner', () => {
  const html = fs.readFileSync(path.join(root, 'environmentalmission.html'), 'utf8');
  assert.match(html, /environment-header-banner/);
  assert.match(html, /images\/unsustainability\.png/);
  assert.match(html, /environment-hero-title/);
});

test('navbar account control has a dropdown under the accounts portal', () => {
  navPages.concat(['checkout.html']).forEach((fileName) => {
    const html = fs.readFileSync(path.join(root, fileName), 'utf8');
    assert.match(html, /nav-dropdown-account/, `${fileName} should include the account dropdown`);
    assert.match(html, /nav-account-login/, `${fileName} should link to login`);
    assert.match(html, /nav-account-register/, `${fileName} should link to register`);
    assert.match(html, /class="nav-account-btn nav-box-account"/, `${fileName} should keep the account control`);
  });
  const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
  assert.match(css, /\.nav-dropdown-account:hover\s*>\s*\.nav-dropdown-menu/);
  const rail = fs.readFileSync(path.join(root, 'assets/nav-rail.js'), 'utf8');
  assert.match(rail, /mouseenter/);
  assert.doesNotMatch(rail, /hover: hover/);
});

test('reference footers sit outside the centered article column', () => {
  ['environmentalmission.html', 'hotel-chains.html'].forEach((fileName) => {
    const html = fs.readFileSync(path.join(root, fileName), 'utf8');
    const mainStart = html.indexOf('<main');
    const mainEnd = html.indexOf('</main>');
    assert.ok(mainStart !== -1 && mainEnd > mainStart, `${fileName} should have a main element`);
    const main = html.slice(mainStart, mainEnd);
    assert.equal(main.includes('<footer'), false, `${fileName} should keep the green footer outside the article column`);
    assert.match(html.slice(mainEnd), /<footer>/, `${fileName} should still render a footer`);
  });
  const contact = fs.readFileSync(path.join(root, 'contact us business client.html'), 'utf8');
  assert.doesNotMatch(contact, /<footer[^>]*\bcontainer\b/);
});

test('nav translations include Social Mission, Environmental Mission, and About EcoTourism', () => {
  const source = fs.readFileSync(path.join(root, 'assets/nav-translations.js'), 'utf8');
  assert.match(source, /socialMission: 'Social Mission'/);
  assert.match(source, /environmentMission: 'Environmental Mission'/);
  assert.match(source, /aboutEcoTourism: 'About EcoTourism'/);
  assert.match(source, /hotelChains: 'Tailored for Hotel Chains'/);
  assert.match(source, /nav-dropdown-environment/);
  assert.match(source, /nav-dropdown-reliability/);
  assert.match(source, /mapping\.socialMission/);
});
