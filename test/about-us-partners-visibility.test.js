'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const aboutHtml = fs.readFileSync(path.join(root, 'about-us-and-partners.html'), 'utf8');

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
  const start = html.indexOf('const HTML_TRANSLATION_KEYS = new Set([');
  assert.notEqual(start, -1, 'about-us-and-partners.html should contain inline translation script');
  const scriptOpen = html.lastIndexOf('<script>', start);
  const scriptClose = html.indexOf('</script>', start);
  assert.notEqual(scriptOpen, -1);
  assert.notEqual(scriptClose, -1);
  return html.slice(scriptOpen + '<script>'.length, scriptClose);
}

function parseBodyElementMap(html) {
  const scriptStart = html.indexOf('const HTML_TRANSLATION_KEYS = new Set([');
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
    },
    setAttribute() {},
    getAttribute() {
      return null;
    },
    hasAttribute() {
      return false;
    }
  };
}

function runAboutTranslationScript(elementOverrides = {}, initialLang = 'en') {
  const bodyElements = parseBodyElementMap(aboutHtml);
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
    options: [{ value: 'en' }, { value: 'ru' }, { value: 'sv' }, { value: 'de' }],
    addEventListener(type, fn) {
      const list = listeners.get('select:' + type) || [];
      list.push(fn);
      listeners.set('select:' + type, list);
    }
  };

  const languagePreferences = {
    CHANGE_EVENT: 'preferredLanguageChange',
    getPreferredLanguage() {
      return initialLang;
    },
    init(selectEl) {
      if (selectEl) {
        selectEl.value = initialLang;
      }
      const handlers = listeners.get('doc:preferredLanguageChange') || [];
      handlers.forEach((fn) => fn({ detail: { lang: initialLang } }));
    }
  };

  const documentElement = {
    lang: 'en',
    setAttribute(name, value) {
      this[name] = value;
    }
  };
  const sandbox = {
    LanguagePreferences: languagePreferences,
    window: {
      LanguagePreferences: languagePreferences
    },
    document: {
      documentElement,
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

  const script = extractInlineTranslationScript(aboutHtml);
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

test('about-us-and-partners dictionaries match live DOM and have no dead keys', () => {
  const bodyElements = parseBodyElementMap(aboutHtml);
  const script = extractInlineTranslationScript(aboutHtml);
  const dictOnly = script.slice(0, script.indexOf('const initialDomHtml'));
  const { HTML_TRANSLATION_KEYS, translations } = vm.runInNewContext(
    dictOnly + '\n({ HTML_TRANSLATION_KEYS, translations });'
  );

  const enKeys = Object.keys(translations.en);
  assert.ok(enKeys.length > 10);

  for (const key of enKeys) {
    assert.ok(bodyElements.has(key), `translations.en key "${key}" should exist in about page DOM`);
    assert.equal(
      normalize(decodeHtmlEntities(translations.en[key])),
      normalize(decodeHtmlEntities(bodyElements.get(key))),
      `translations.en["${key}"] should match about-us-and-partners.html markup`
    );
  }

  for (const key of HTML_TRANSLATION_KEYS) {
    assert.ok(bodyElements.has(key), `HTML_TRANSLATION_KEYS entry "${key}" should exist in about page DOM`);
  }

  for (const lang of ['ru', 'sv', 'de']) {
    assert.deepEqual(
      Object.keys(translations[lang]).sort(),
      [...enKeys].sort(),
      `${lang} dictionary keys should match English keys`
    );
  }

  assert.match(translations.en['about-us-desc'], /booking platform/i);
  assert.match(translations.en['about-us-desc'], /tour operators/i);
  assert.match(translations.en['about-us-desc'], /Greenland/);
  assert.doesNotMatch(translations.en['about-us-desc'], /Boreal Horizons Ltd builds payment/);
  assert.match(translations.ru['about-us-desc'], /платформа бронирования/);
  assert.match(translations.sv['about-us-desc'], /bokningsplattform/);
  assert.match(translations.de['about-us-desc'], /Buchungsplattform/);
});

test('about-us-and-partners keeps English DOM edits and restores them after language switches', () => {
  const edited = 'Boreal Horizons books <strong>tours</strong> across Northern Europe.';
  const { domElements, switchLang } = runAboutTranslationScript(
    {
      'about-us-desc': edited
    },
    'en'
  );

  assert.equal(domElements.get('about-us-desc').innerHTML, edited);
  assert.equal(domElements.get('about-us-desc').mutationCount, 0);

  switchLang('ru');
  assert.equal(domElements.get('about-us-desc').innerHTML, edited);
  assert.equal(domElements.get('about-hero-title').textContent, 'О нас и партнёрах');

  switchLang('en');
  assert.equal(domElements.get('about-us-desc').innerHTML, edited);
  assert.equal(domElements.get('about-hero-title').textContent, 'About Us and Partners');
});

test('about-us-and-partners edits stay visible when the preferred language cookie is non-English', () => {
  const edited = 'Updated About Copy 2026';
  const { domElements } = runAboutTranslationScript(
    {
      'about-us-title': edited
    },
    'de'
  );

  assert.equal(domElements.get('about-us-title').innerHTML, edited);
  assert.equal(domElements.get('about-hero-title').textContent, 'Über uns und Partner');
});

test('about-us-and-partners cache-busts assets and disables HTML caching', () => {
  assert.match(aboutHtml, /http-equiv="Cache-Control"/i);
  assert.match(aboutHtml, /styles\.css\?v=/);
  assert.match(aboutHtml, /assets\/nav-translations\.js\?v=/);
  assert.match(aboutHtml, /site-preferences\.js\?v=/);
});
