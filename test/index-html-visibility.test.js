'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const navTranslationsSource = fs.readFileSync(path.join(root, 'assets/nav-translations.js'), 'utf8');
const serverSource = fs.readFileSync(path.join(root, 'index.js'), 'utf8');

function normalize(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
}

function decodeHtmlEntities(html) {
  return String(html == null ? '' : html)
    .replace(/&copy;/g, '\u00a9')
    .replace(/&nbsp;/g, '\u00a0');
}

function stripTags(html) {
  return decodeHtmlEntities(html).replace(/<[^>]+>/g, '');
}

function extractInlineTranslationScript(html) {
  const start = html.indexOf('// Translation data for supported languages');
  assert.notEqual(start, -1, 'index.html should contain inline translation script');
  const scriptOpen = html.lastIndexOf('<script>', start);
  const scriptClose = html.indexOf('</script>', start);
  assert.notEqual(scriptOpen, -1);
  assert.notEqual(scriptClose, -1);
  return html.slice(scriptOpen + '<script>'.length, scriptClose);
}

function parseBodyElementMap(html) {
  const scriptStart = html.indexOf('// Translation data for supported languages');
  const bodyOnly = html.slice(0, scriptStart);
  const map = new Map();
  const openRe = /<([a-z0-9]+)\b[^>]*\bid="([^"]+)"[^>]*>/gi;
  let match;
  while ((match = openRe.exec(bodyOnly)) !== null) {
    const tag = match[1];
    const id = match[2];
    const startIdx = match.index + match[0].length;
    const closeTag = `</${tag}>`;
    const endIdx = bodyOnly.toLowerCase().indexOf(closeTag.toLowerCase(), startIdx);
    if (endIdx !== -1) {
      map.set(id, bodyOnly.slice(startIdx, endIdx));
    }
  }
  return map;
}

function createFakeElement(id, initialInnerHtml) {
  let inner = decodeHtmlEntities(initialInnerHtml);
  let mutations = 0;
  return {
    id,
    get innerHTML() {
      return inner;
    },
    set innerHTML(val) {
      mutations += 1;
      inner = decodeHtmlEntities(val);
    },
    get textContent() {
      return stripTags(inner);
    },
    set textContent(val) {
      mutations += 1;
      inner = String(val == null ? '' : val)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    },
    get mutationCount() {
      return mutations;
    }
  };
}

function runIndexTranslationScript(elementOverrides = {}, initialLang = 'en') {
  const bodyElements = parseBodyElementMap(indexHtml);
  const domElements = new Map();
  for (const [id, rawHtml] of bodyElements.entries()) {
    const htmlValue = Object.prototype.hasOwnProperty.call(elementOverrides, id)
      ? elementOverrides[id]
      : rawHtml;
    domElements.set(id, createFakeElement(id, htmlValue));
  }

  const listeners = new Map();
  const fakeSelect = {
    value: initialLang,
    addEventListener(type, fn) {
      const list = listeners.get('select:' + type) || [];
      list.push(fn);
      listeners.set('select:' + type, list);
    }
  };

  const languagePreferences = {
    CHANGE_EVENT: 'preferredLanguageChange',
    init(selectEl) {
      selectEl.value = initialLang;
      const handlers = listeners.get('doc:preferredLanguageChange') || [];
      handlers.forEach((fn) => fn({ detail: { lang: initialLang } }));
    }
  };

  const sandbox = {
    LanguagePreferences: languagePreferences,
    window: {
      LanguagePreferences: languagePreferences
    },
    document: {
      getElementById(id) {
        if (id === 'lang-select') return fakeSelect;
        return domElements.get(id) || null;
      },
      createElement() {
        let probeInner = '';
        return {
          get innerHTML() {
            return probeInner;
          },
          set innerHTML(val) {
            probeInner = decodeHtmlEntities(val);
          }
        };
      },
      addEventListener(type, fn) {
        const list = listeners.get('doc:' + type) || [];
        list.push(fn);
        listeners.set('doc:' + type, list);
      },
      querySelectorAll() {
        return [];
      }
    }
  };

  const script = extractInlineTranslationScript(indexHtml);
  vm.runInNewContext(
    script + '\nwindow.__exported = { HTML_TRANSLATION_KEYS, translations, applyTranslations };',
    sandbox
  );

  return {
    domElements,
    exported: sandbox.window.__exported,
    switchLang(lang) {
      const handlers = listeners.get('doc:preferredLanguageChange') || [];
      handlers.forEach((fn) => fn({ detail: { lang } }));
    }
  };
}

test('index.html translation dictionaries have no dead keys and match English DOM baseline', () => {
  const bodyElements = parseBodyElementMap(indexHtml);
  const script = extractInlineTranslationScript(indexHtml);
  const dictOnly = script.slice(0, script.indexOf('const initialDomHtml'));
  const { HTML_TRANSLATION_KEYS, translations } = vm.runInNewContext(
    dictOnly + '\n({ HTML_TRANSLATION_KEYS, translations });'
  );

  const enKeys = Object.keys(translations.en);
  assert.ok(enKeys.length > 100, 'expected full set of translation keys');

  for (const key of enKeys) {
    assert.ok(bodyElements.has(key), `translations.en key "${key}" should exist in index.html DOM`);
    assert.equal(
      normalize(decodeHtmlEntities(translations.en[key])),
      normalize(decodeHtmlEntities(bodyElements.get(key))),
      `translations.en["${key}"] should match index.html markup`
    );
  }

  for (const key of HTML_TRANSLATION_KEYS) {
    assert.ok(bodyElements.has(key), `HTML_TRANSLATION_KEYS entry "${key}" should exist in index.html DOM`);
  }

  for (const lang of ['ru', 'sv', 'de']) {
    const langKeys = Object.keys(translations[lang]);
    assert.deepEqual(langKeys.sort(), [...enKeys].sort(), `${lang} dictionary keys should match English keys`);
  }

  assert.equal(translations.en['boreal-heading'], 'Visit Northern Europe');
  assert.equal(translations.ru['boreal-heading'], 'Посетите Северную Европу');
  assert.equal(translations.sv['boreal-heading'], 'Besök Nordeuropa');
  assert.equal(translations.de['boreal-heading'], 'Besuchen Sie Nordeuropa');

  assert.match(translations.en['boreal-intro'], /\bSweden\b/);
  assert.match(translations.ru['boreal-intro'], /Швеция/);
  assert.match(translations.sv['boreal-intro'], /\bSverige\b/);
  assert.match(translations.de['boreal-intro'], /\bSchweden\b/);

  assert.doesNotMatch(translations.ru['hero-desc'], /\.\.\.$/);
});

test('index.html keeps initial English DOM untouched and preserves inline HTML markup', () => {
  const editedHeading = 'Visit <a href="about-ecotourism.html">Northern Europe</a> Today';
  const editedDesc = 'Accept <strong>instant</strong> crypto payments.';

  const { domElements, switchLang } = runIndexTranslationScript(
    {
      'boreal-heading': editedHeading,
      'hero-desc': editedDesc
    },
    'en'
  );

  assert.equal(domElements.get('boreal-heading').innerHTML, editedHeading);
  assert.equal(domElements.get('boreal-heading').mutationCount, 0);
  assert.equal(domElements.get('hero-desc').innerHTML, editedDesc);
  assert.equal(domElements.get('hero-desc').mutationCount, 0);

  // Switch to Russian: edited keys stay visible with their HTML intact,
  // while unedited keys (including entity-bearing #footer-text) translate.
  switchLang('ru');
  assert.equal(domElements.get('boreal-heading').innerHTML, editedHeading);
  assert.equal(domElements.get('hero-desc').innerHTML, editedDesc);
  assert.equal(domElements.get('boreal-why-title').textContent, 'Почему стоит посетить Северную Европу?');
  assert.match(domElements.get('footer-text').innerHTML, /Блокчейн-решения/);

  // Switch back to English: original HTML markup is restored verbatim.
  switchLang('en');
  assert.equal(domElements.get('boreal-heading').innerHTML, editedHeading);
  assert.equal(domElements.get('hero-desc').innerHTML, editedDesc);
  assert.equal(domElements.get('boreal-why-title').textContent, 'Why Visit Northern Europe?');
  assert.match(domElements.get('footer-text').innerHTML, /Blockchain solutions/);
});

test('index.html edits are immediately visible even when initial language cookie is non-English', () => {
  const editedTitle = 'Updated Tallinn Guide 2026';
  const { domElements } = runIndexTranslationScript(
    {
      'boreal-tallinn-title': editedTitle
    },
    'de'
  );

  assert.equal(domElements.get('boreal-tallinn-title').innerHTML, editedTitle);
  assert.equal(domElements.get('boreal-heading').textContent, 'Besuchen Sie Nordeuropa');
  assert.match(domElements.get('boreal-intro').innerHTML, /Schweden/);
});

test('assets/nav-translations.js preserves edited English navbar labels across languages', () => {
  function makeNavEl(text, attrs = {}) {
    const attrMap = new Map(Object.entries(attrs));
    let currentText = text;
    let textWrites = 0;
    return {
      get textContent() {
        return currentText;
      },
      set textContent(val) {
        textWrites += 1;
        currentText = String(val);
      },
      get textWrites() {
        return textWrites;
      },
      hasAttribute(name) {
        return attrMap.has(name);
      },
      getAttribute(name) {
        return attrMap.has(name) ? attrMap.get(name) : null;
      },
      setAttribute(name, val) {
        attrMap.set(name, String(val));
      },
      removeAttribute(name) {
        attrMap.delete(name);
      },
      closest() {
        return null;
      },
      classList: {
        contains() {
          return false;
        }
      }
    };
  }

  const editedHomeSummary = makeNavEl('Explore North', { 'aria-label': 'Explore North' });
  const uneditedBlogLink = makeNavEl('Blog', { 'aria-label': 'Blog' });
  const uneditedContactLink = makeNavEl('Contact', { 'aria-label': 'Contact us' });
  const editedEmailInput = makeNavEl('', { placeholder: 'Work Email' });
  const uneditedPasswordInput = makeNavEl('', { placeholder: 'Password' });

  const homeDropdown = {
    querySelector(sel) {
      if (sel === 'summary.nav-box-home') return editedHomeSummary;
      return null;
    }
  };
  const loginPopup = {
    querySelector(sel) {
      if (sel === '#login-popup-email') return editedEmailInput;
      if (sel === '#login-popup-password') return uneditedPasswordInput;
      return null;
    }
  };
  const navRoot = {
    querySelector(sel) {
      if (sel === '.nav-dropdown-home') return homeDropdown;
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '.nav-box-right') return [uneditedContactLink];
      if (sel === '.nav-box-blog, a[href$="culture-blog.html"]') return [uneditedBlogLink];
      return [];
    }
  };

  const sandbox = {
    window: {
      LanguagePreferences: {
        CHANGE_EVENT: 'preferredLanguageChange',
        getPreferredLanguage() {
          return 'en';
        }
      }
    },
    document: {
      readyState: 'complete',
      documentElement: { lang: 'en' },
      getElementById(id) {
        if (id === 'login-popup') return loginPopup;
        return null;
      },
      querySelector(sel) {
        if (sel === '.site-nav') return navRoot;
        return null;
      },
      querySelectorAll() {
        return [];
      },
      addEventListener() {}
    }
  };

  vm.runInNewContext(navTranslationsSource, sandbox);

  // Initial English run must not overwrite edited labels.
  assert.equal(editedHomeSummary.textContent, 'Explore North');
  assert.equal(editedHomeSummary.textWrites, 0);
  assert.equal(uneditedBlogLink.textContent, 'Blog');
  assert.equal(uneditedBlogLink.textWrites, 0);
  assert.equal(editedEmailInput.getAttribute('placeholder'), 'Work Email');

  // Switching to Swedish translates unedited items while preserving edited HTML.
  sandbox.window.NavBarTranslations.apply('sv');
  assert.equal(editedHomeSummary.textContent, 'Explore North');
  assert.equal(uneditedBlogLink.textContent, 'Blogg');
  assert.equal(uneditedContactLink.textContent, 'Kontakt');
  assert.equal(editedEmailInput.getAttribute('placeholder'), 'Work Email');
  assert.equal(uneditedPasswordInput.getAttribute('placeholder'), 'Lösenord');

  // Switching back to English restores original DOM text and attributes.
  sandbox.window.NavBarTranslations.apply('en');
  assert.equal(editedHomeSummary.textContent, 'Explore North');
  assert.equal(uneditedBlogLink.textContent, 'Blog');
  assert.equal(uneditedContactLink.textContent, 'Contact');
  assert.equal(uneditedContactLink.getAttribute('aria-label'), 'Contact us');
  assert.equal(uneditedPasswordInput.getAttribute('placeholder'), 'Password');
});

test('deployment config disables Jekyll processing and sets no-cache on static HTML', () => {
  assert.equal(fs.existsSync(path.join(root, '.nojekyll')), true, '.nojekyll should exist at repo root');
  assert.match(serverSource, /filePath\.endsWith\('\.html'\)/);
  assert.match(serverSource, /Cache-Control.*no-cache/);
  assert.match(indexHtml, /http-equiv="Cache-Control"/i);
  assert.match(indexHtml, /styles\.css\?v=/);
  assert.match(indexHtml, /assets\/nav-translations\.js\?v=/);
});

test('homepage travel section uses the full content width in styles.css', () => {
  const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
  assert.match(css, /#boreal-travel\s*\{[^}]*max-width:\s*var\(--max-width\)/s);
  assert.match(css, /#boreal-travel ul\s*\{[^}]*max-width:\s*none/s);
  assert.doesNotMatch(css, /#boreal-travel\s*\{[^}]*max-width:\s*min\(var\(--max-width\),\s*48rem\)/s);
});

test('homepage travel content no longer names the removed destinations', () => {
  const travelStart = indexHtml.indexOf('id="boreal-travel"');
  const scriptStart = indexHtml.indexOf('// Translation data for supported languages');
  assert.notEqual(travelStart, -1);
  assert.notEqual(scriptStart, -1);
  const travelHtml = indexHtml.slice(travelStart, scriptStart);
  assert.doesNotMatch(travelHtml, /\bPerth\b/i);
  assert.doesNotMatch(travelHtml, /\bPerthshire\b/i);
  assert.doesNotMatch(travelHtml, /\bForfar\b/i);
  assert.doesNotMatch(travelHtml, /\bKeswick\b/i);
  assert.doesNotMatch(travelHtml, /\bLancaster\b/i);
  assert.doesNotMatch(travelHtml, /Forest of Bowland/i);
  assert.doesNotMatch(travelHtml, /id="boreal-perth-/);
  assert.doesNotMatch(travelHtml, /id="boreal-forfar-/);
});

test('search catalog no longer lists the destinations removed from the homepage', () => {
  const source = fs.readFileSync(path.join(root, 'assets/search-catalog.js'), 'utf8');
  const context = { window: {} };
  vm.runInNewContext(source, context);
  const catalog = context.window.SEARCH_CATALOG;
  const removed = ['Perth', 'Forfar', 'Keswick', 'Lancaster', 'Forest of Bowland'];
  removed.forEach((cityName) => {
    assert.equal(catalog.cities.some((item) => item.city === cityName), false, cityName);
    assert.equal(catalog.hotels.some((item) => item.city === cityName), false, cityName + ' hotels');
  });
});
