;(function () {
  const PRIVACY_FILE = 'privacypolicy.html';
  const TERMS_FILE = 'termsandconditions.html';
  const PRIVACY_HREF_RE = /(?:^|\/)(?:privacy(?:policy)?|privacypolicy)(?:\.html)?\/?$/i;
  const TERMS_HREF_RE = /(?:^|\/)(?:terms(?:andconditions)?|terms-and-conditions)(?:\.html)?\/?$/i;

  const LABELS = {
    en: {
      nav: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms and Conditions'
    },
    ru: {
      nav: 'Правовая информация',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования'
    },
    sv: {
      nav: 'Juridik',
      privacy: 'Integritetspolicy',
      terms: 'Villkor'
    },
    de: {
      nav: 'Rechtliches',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen'
    }
  };

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  function currentLang() {
    if (window.LanguagePreferences && typeof window.LanguagePreferences.getPreferredLanguage === 'function') {
      const preferred = window.LanguagePreferences.getPreferredLanguage();
      if (preferred && LABELS[preferred]) {
        return preferred;
      }
    }
    const select = document.getElementById('lang-select');
    if (select && LABELS[select.value]) {
      return select.value;
    }
    const htmlLang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
    return LABELS[htmlLang] ? htmlLang : 'en';
  }

  function labelsFor(lang) {
    return LABELS[lang] || LABELS.en;
  }

  function isReferenceFooter(footer) {
    return Boolean(footer.querySelector('.references, .wiki-tag, .tagline'));
  }

  function looksLikeSiteFooter(footer) {
    if (!footer || footer.tagName !== 'FOOTER' || isReferenceFooter(footer)) {
      return false;
    }
    if (footer.classList.contains('site-footer') || footer.querySelector('.footer-inner, #footer-text, .footer-nav')) {
      return true;
    }
    const text = (footer.textContent || '').replace(/\s+/g, ' ').trim();
    return /Boreal Horizons|©|copyright/i.test(text);
  }

  function ensureLink(nav, className, href, text) {
    let link = nav.querySelector('a.' + className);
    if (!link) {
      link = document.createElement('a');
      link.className = className;
      nav.appendChild(link);
    }
    link.href = href;
    link.textContent = text;
    return link;
  }

  function ensureSeparator(nav) {
    let sep = nav.querySelector('[data-footer-sep]');
    if (!sep) {
      sep = document.createElement('span');
      sep.setAttribute('data-footer-sep', '');
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = ' · ';
      const privacy = nav.querySelector('a.footer-privacy');
      if (privacy && privacy.nextSibling) {
        nav.insertBefore(sep, privacy.nextSibling);
      } else {
        nav.appendChild(sep);
      }
    }
    return sep;
  }

  function enhanceFooter(footer, lang) {
    const copy = labelsFor(lang);
    let nav = footer.querySelector('.footer-nav, [data-site-footer-links]');

    if (!nav) {
      nav = document.createElement('nav');
      nav.className = 'footer-nav';
      nav.setAttribute('aria-label', copy.nav);
      nav.setAttribute('data-site-footer-links', '');
      footer.appendChild(nav);
    } else {
      nav.classList.add('footer-nav');
      nav.setAttribute('data-site-footer-links', '');
      nav.setAttribute('aria-label', copy.nav);
    }

    // Rewrite legacy /privacy and /terms stubs to the real HTML pages.
    Array.prototype.forEach.call(nav.querySelectorAll('a[href]'), function (anchor) {
      const href = anchor.getAttribute('href') || '';
      if (PRIVACY_HREF_RE.test(href) || /privacy/i.test(anchor.textContent || '')) {
        anchor.classList.add('footer-privacy');
        anchor.setAttribute('href', PRIVACY_FILE);
      } else if (TERMS_HREF_RE.test(href) || /terms/i.test(anchor.textContent || '')) {
        anchor.classList.add('footer-terms');
        anchor.setAttribute('href', TERMS_FILE);
      }
    });

    const privacy = ensureLink(nav, 'footer-privacy', PRIVACY_FILE, copy.privacy);
    ensureSeparator(nav);
    const terms = ensureLink(nav, 'footer-terms', TERMS_FILE, copy.terms);

    // Keep Privacy · Terms order.
    const sep = nav.querySelector('[data-footer-sep]');
    if (privacy && sep && terms) {
      nav.appendChild(privacy);
      nav.appendChild(sep);
      nav.appendChild(terms);
    }
  }

  function enhanceAll(lang) {
    const footers = document.querySelectorAll('footer');
    Array.prototype.forEach.call(footers, function (footer) {
      if (looksLikeSiteFooter(footer)) {
        enhanceFooter(footer, lang);
      }
    });
  }

  function init() {
    enhanceAll(currentLang());

    const languageEventName = (window.LanguagePreferences && window.LanguagePreferences.CHANGE_EVENT) || 'preferredLanguageChange';
    document.addEventListener(languageEventName, function (event) {
      const lang = (event.detail && event.detail.lang) || currentLang();
      enhanceAll(lang);
    });
  }

  window.SiteFooter = {
    init: init,
    enhance: enhanceAll
  };

  onReady(init);
})();
