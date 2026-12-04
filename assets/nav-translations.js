;(function() {
  const NAV_TRANSLATIONS = {
    en: {
      home: 'Home',
      homeAria: 'Home',
      aboutUsPartners: 'About Us and Partners',
      aboutUsPartnersAria: 'About Us and Partners',
      hotelChains: 'Tailored for Hotel Chains',
      hotelChainsAria: 'Tailored for Hotel Chains',
      contact: 'Contact',
      contactAria: 'Contact us',
      cultureBlog: 'Blog',
      cultureBlogAria: 'Blog',
      socialMission: 'Social Mission',
      socialMissionAria: 'Social Mission',
      environmentMission: 'Environmental Mission',
      environmentMissionAria: 'Environmental Mission',
      aboutEcoTourism: 'About EcoTourism',
      aboutEcoTourismAria: 'About EcoTourism',
      ruralTours: 'Rural tours',
      ruralToursAria: 'Rural tours',
      reliableBlockchain: 'Reliable Blockchain',
      reliableBlockchainAria: 'Reliable Blockchain',
      account: 'Account',
      accountAria: 'Account',
      login: 'Login',
      loginAria: 'Login',
      register: 'Register',
      registerAria: 'Register',
      affiliatedEmail: 'Email',
      password: 'Password',
      forgotPassword: 'Forgot Password',
      signIn: 'Sign in',
      closeLogin: 'Close',
      signedInAs: 'Signed in as',
      logOut: 'Log out',
      viewAccount: 'View account',
      searchPlaceholder: 'Search...',
      searchAria: 'Search hotels and cities',
      menu: 'Menu'
    },
    ru: {
      home: 'Главная',
      homeAria: 'Главная',
      aboutUsPartners: 'О нас и партнёрах',
      aboutUsPartnersAria: 'О нас и партнёрах',
      hotelChains: 'Индивидуальные решения для сетей отелей',
      hotelChainsAria: 'Индивидуальные решения для сетей отелей',
      contact: 'Контакты',
      contactAria: 'Связаться с нами',
      cultureBlog: 'Блог',
      cultureBlogAria: 'Блог',
      socialMission: 'Социальная миссия',
      socialMissionAria: 'Социальная миссия',
      environmentMission: 'Экологическая миссия',
      environmentMissionAria: 'Экологическая миссия',
      aboutEcoTourism: 'Об экотуризме',
      aboutEcoTourismAria: 'Об экотуризме',
      ruralTours: 'Сельские туры',
      ruralToursAria: 'Сельские туры',
      reliableBlockchain: 'Надёжный блокчейн',
      reliableBlockchainAria: 'Надёжный блокчейн',
      account: 'Аккаунт',
      accountAria: 'Аккаунт',
      login: 'Вход',
      loginAria: 'Вход',
      register: 'Регистрация',
      registerAria: 'Регистрация',
      affiliatedEmail: 'Эл. почта',
      password: 'Пароль',
      forgotPassword: 'Забыли пароль',
      signIn: 'Войти',
      closeLogin: 'Закрыть',
      signedInAs: 'Вы вошли как',
      logOut: 'Выйти',
      viewAccount: 'Аккаунт',
      searchPlaceholder: 'Поиск...',
      searchAria: 'Поиск отелей и городов',
      menu: 'Меню'
    },
    sv: {
      home: 'Hem',
      homeAria: 'Hem',
      aboutUsPartners: 'Om oss och partners',
      aboutUsPartnersAria: 'Om oss och partners',
      hotelChains: 'Anpassat för hotellkedjor',
      hotelChainsAria: 'Anpassat för hotellkedjor',
      contact: 'Kontakt',
      contactAria: 'Kontakta oss',
      cultureBlog: 'Blogg',
      cultureBlogAria: 'Blogg',
      socialMission: 'Socialt uppdrag',
      socialMissionAria: 'Socialt uppdrag',
      environmentMission: 'Miljöuppdrag',
      environmentMissionAria: 'Miljöuppdrag',
      aboutEcoTourism: 'Om ekoturism',
      aboutEcoTourismAria: 'Om ekoturism',
      ruralTours: 'Landsbygdsturer',
      ruralToursAria: 'Landsbygdsturer',
      reliableBlockchain: 'Tillförlitlig blockkedja',
      reliableBlockchainAria: 'Tillförlitlig blockkedja',
      account: 'Konto',
      accountAria: 'Konto',
      login: 'Logga in',
      loginAria: 'Logga in',
      register: 'Registrera',
      registerAria: 'Registrera',
      affiliatedEmail: 'E-post',
      password: 'Lösenord',
      forgotPassword: 'Glömt lösenord',
      signIn: 'Logga in',
      closeLogin: 'Stäng',
      signedInAs: 'Inloggad som',
      logOut: 'Logga ut',
      viewAccount: 'Visa konto',
      searchPlaceholder: 'Sök...',
      searchAria: 'Sök hotell och städer',
      menu: 'Meny'
    },
    de: {
      home: 'Startseite',
      homeAria: 'Startseite',
      aboutUsPartners: 'Über uns und Partner',
      aboutUsPartnersAria: 'Über uns und Partner',
      hotelChains: 'Maßgeschneidert für Hotelketten',
      hotelChainsAria: 'Maßgeschneidert für Hotelketten',
      contact: 'Kontakt',
      contactAria: 'Kontaktieren Sie uns',
      cultureBlog: 'Blog',
      cultureBlogAria: 'Blog',
      socialMission: 'Soziale Mission',
      socialMissionAria: 'Soziale Mission',
      environmentMission: 'Umweltmission',
      environmentMissionAria: 'Umweltmission',
      aboutEcoTourism: 'Über Ökotourismus',
      aboutEcoTourismAria: 'Über Ökotourismus',
      ruralTours: 'Ländliche Touren',
      ruralToursAria: 'Ländliche Touren',
      reliableBlockchain: 'Zuverlässige Blockchain',
      reliableBlockchainAria: 'Zuverlässige Blockchain',
      account: 'Konto',
      accountAria: 'Konto',
      login: 'Anmelden',
      loginAria: 'Anmelden',
      register: 'Registrieren',
      registerAria: 'Registrieren',
      affiliatedEmail: 'E-Mail',
      password: 'Passwort',
      forgotPassword: 'Passwort vergessen',
      signIn: 'Anmelden',
      closeLogin: 'Schließen',
      signedInAs: 'Angemeldet als',
      logOut: 'Abmelden',
      viewAccount: 'Konto ansehen',
      searchPlaceholder: 'Suchen...',
      searchAria: 'Hotels und Städte suchen',
      menu: 'Menü'
    }
  };

  function getFallbackLanguage() {
    if (window.LanguagePreferences && typeof window.LanguagePreferences.getPreferredLanguage === 'function') {
      const preferred = window.LanguagePreferences.getPreferredLanguage();
      if (preferred) {
        return preferred;
      }
    }

    const select = document.getElementById('lang-select');
    if (select && select.value) {
      return select.value;
    }

    if (document.documentElement && document.documentElement.lang) {
      return document.documentElement.lang;
    }

    return 'en';
  }

  const originalElementState = typeof WeakMap === 'function' ? new WeakMap() : null;

  function normalizeText(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function getOriginalState(el) {
    if (!el || !originalElementState) {
      return null;
    }
    if (!originalElementState.has(el)) {
      originalElementState.set(el, {
        text: el.textContent,
        ariaLabel: el.hasAttribute('aria-label') ? el.getAttribute('aria-label') : null,
        title: el.hasAttribute('title') ? el.getAttribute('title') : null,
        placeholder: el.hasAttribute('placeholder') ? el.getAttribute('placeholder') : null
      });
    }
    return originalElementState.get(el);
  }

  function isDomEdited(originalValue, englishBaseline) {
    const normalizedOriginal = normalizeText(originalValue);
    const normalizedBaseline = normalizeText(englishBaseline);
    return Boolean(normalizedOriginal && normalizedBaseline && normalizedOriginal !== normalizedBaseline);
  }

  function restoreAttribute(el, attr, originalValue) {
    if (originalValue === null) {
      if (el.hasAttribute(attr)) {
        el.removeAttribute(attr);
      }
    } else if (el.getAttribute(attr) !== originalValue) {
      el.setAttribute(attr, originalValue);
    }
  }

  function updateLinkContent(link, text, ariaText, englishText, isEnglish) {
    if (!link || !text) {
      return;
    }

    const orig = getOriginalState(link);
    if (orig && (isEnglish || isDomEdited(orig.text, englishText))) {
      if (link.textContent !== orig.text) {
        link.textContent = orig.text;
      }
      restoreAttribute(link, 'aria-label', orig.ariaLabel);
      restoreAttribute(link, 'title', orig.title);
      return;
    }

    link.textContent = text;

    if (link.hasAttribute('aria-label')) {
      link.setAttribute('aria-label', ariaText || text);
    }

    if (link.hasAttribute('title')) {
      link.setAttribute('title', text);
    }
  }

  function updateSummaryContent(summary, text, ariaText, englishText, isEnglish) {
    if (!summary || !text) {
      return;
    }

    const orig = getOriginalState(summary);
    if (orig && (isEnglish || isDomEdited(orig.text, englishText))) {
      if (summary.textContent !== orig.text) {
        summary.textContent = orig.text;
      }
      restoreAttribute(summary, 'aria-label', orig.ariaLabel);
      restoreAttribute(summary, 'title', orig.title);
      return;
    }

    summary.textContent = text;

    if (ariaText || summary.hasAttribute('aria-label')) {
      summary.setAttribute('aria-label', ariaText || text);
    }

    if (summary.hasAttribute('title')) {
      summary.setAttribute('title', text);
    }
  }

  function updateTextContent(el, text, englishText, isEnglish) {
    if (!el || !text) {
      return;
    }

    const orig = getOriginalState(el);
    if (orig && (isEnglish || isDomEdited(orig.text, englishText))) {
      if (el.textContent !== orig.text) {
        el.textContent = orig.text;
      }
      return;
    }

    el.textContent = text;
  }

  function updateAttributeValue(el, attr, value, englishValue, isEnglish) {
    if (!el || !value) {
      return;
    }

    const orig = getOriginalState(el);
    const origValue = attr === 'aria-label'
      ? (orig ? orig.ariaLabel : null)
      : attr === 'placeholder'
        ? (orig ? orig.placeholder : null)
        : (orig ? orig.title : null);

    if (orig && (isEnglish || isDomEdited(origValue, englishValue))) {
      restoreAttribute(el, attr, origValue);
      return;
    }

    el.setAttribute(attr, value);
  }

  function applyNavTranslations(lang) {
    const english = NAV_TRANSLATIONS.en;
    const isEnglish = !lang || lang === 'en' || !NAV_TRANSLATIONS[lang];
    const mapping = isEnglish ? english : NAV_TRANSLATIONS[lang];
    if (!mapping) {
      return;
    }

    const navRoot = document.querySelector('.site-nav');
    if (!navRoot) {
      return;
    }

    const homeDropdown = navRoot.querySelector('.nav-dropdown-home');
    if (homeDropdown) {
      const homeSummary = homeDropdown.querySelector('summary.nav-box-home');
      updateSummaryContent(homeSummary, mapping.home, mapping.homeAria, english.home, isEnglish);

      const homeMenu = homeDropdown.querySelector('.nav-dropdown-menu');
      if (homeMenu) {
        const homeLink = homeMenu.querySelector('.nav-home-link, a[href$="index.html"]');
        updateLinkContent(homeLink, mapping.home, mapping.homeAria, english.home, isEnglish);

        const aboutPartnersLink = homeMenu.querySelector('.nav-about-partners, a[href$="about-us-and-partners.html"]');
        updateLinkContent(aboutPartnersLink, mapping.aboutUsPartners, mapping.aboutUsPartnersAria, english.aboutUsPartners, isEnglish);
      }
    } else {
      const homeLinks = navRoot.querySelectorAll('.nav-box-home');
      homeLinks.forEach(function(link) {
        updateLinkContent(link, mapping.home, mapping.homeAria, english.home, isEnglish);
      });
    }

    const contactLinks = navRoot.querySelectorAll('.nav-box-right');
    contactLinks.forEach(function(link) {
      updateLinkContent(link, mapping.contact, mapping.contactAria, english.contact, isEnglish);
    });

    const cultureBlogLinks = navRoot.querySelectorAll('.nav-box-blog, a[href$="culture-blog.html"]');
    cultureBlogLinks.forEach(function(link) {
      if (link.closest('.nav-links')) {
        return;
      }
      updateLinkContent(link, mapping.cultureBlog, mapping.cultureBlogAria, english.cultureBlog, isEnglish);
    });

    const environmentDropdown = navRoot.querySelector('.nav-dropdown-environment');
    if (environmentDropdown) {
      const environmentSummary = environmentDropdown.querySelector('summary.nav-box-environment');
      updateSummaryContent(environmentSummary, mapping.socialMission, mapping.socialMissionAria, english.socialMission, isEnglish);

      const environmentMenu = environmentDropdown.querySelector('.nav-dropdown-menu');
      if (environmentMenu) {
        const environmentLink = environmentMenu.querySelector('.nav-environment-link, a[href$="environmentalmission.html"]');
        updateLinkContent(environmentLink, mapping.environmentMission, mapping.environmentMissionAria, english.environmentMission, isEnglish);

        const aboutEcoTourismLink = environmentMenu.querySelector('.nav-about-ecotourism, a[href$="about-ecotourism.html"]');
        updateLinkContent(aboutEcoTourismLink, mapping.aboutEcoTourism, mapping.aboutEcoTourismAria, english.aboutEcoTourism, isEnglish);

        const ruralToursLink = environmentMenu.querySelector('.nav-rural-tours, a[href$="html/tours/index.html"]');
        updateLinkContent(ruralToursLink, mapping.ruralTours, mapping.ruralToursAria, english.ruralTours, isEnglish);
      }
    } else {
      const environmentMissionLinks = navRoot.querySelectorAll('.nav-box-environment, a[href$="environmentalmission.html"]');
      environmentMissionLinks.forEach(function(link) {
        if (link.closest('.nav-links')) {
          return;
        }
        updateLinkContent(link, mapping.environmentMission, mapping.environmentMissionAria, english.environmentMission, isEnglish);
      });
    }

    const reliabilityDropdown = navRoot.querySelector('.nav-dropdown-reliability');
    if (reliabilityDropdown) {
      const reliabilitySummary = reliabilityDropdown.querySelector('summary.nav-box-reliability');
      updateSummaryContent(reliabilitySummary, mapping.reliableBlockchain, mapping.reliableBlockchainAria, english.reliableBlockchain, isEnglish);

      const reliabilityMenu = reliabilityDropdown.querySelector('.nav-dropdown-menu');
      if (reliabilityMenu) {
        const reliabilityLink = reliabilityMenu.querySelector('.nav-reliability-link, a[href$="crypto-reliability.html"]');
        updateLinkContent(reliabilityLink, mapping.reliableBlockchain, mapping.reliableBlockchainAria, english.reliableBlockchain, isEnglish);

        const hotelChainsLink = reliabilityMenu.querySelector('.nav-hotel-chains, a[href$="hotel-chains.html"]');
        updateLinkContent(hotelChainsLink, mapping.hotelChains, mapping.hotelChainsAria, english.hotelChains, isEnglish);
      }
    } else {
      const reliableBlockchainLinks = navRoot.querySelectorAll('.nav-box-reliability, a[href$="crypto-reliability.html"]');
      reliableBlockchainLinks.forEach(function(link) {
        if (link.closest('.nav-links')) {
          return;
        }
        updateLinkContent(link, mapping.reliableBlockchain, mapping.reliableBlockchainAria, english.reliableBlockchain, isEnglish);
      });
    }

    const signedIn = Boolean(window.AuthClient && typeof window.AuthClient.getUser === 'function' && window.AuthClient.getUser());

    const accountButtons = navRoot.querySelectorAll('.nav-account-btn');
    accountButtons.forEach(function(button) {
      if (!signedIn) {
        updateSummaryContent(button, mapping.login, mapping.loginAria, english.login, isEnglish);
      }
    });

    const accountDropdown = navRoot.querySelector('.nav-dropdown-account');
    if (accountDropdown) {
      const accountSummary = accountDropdown.querySelector('summary.nav-box-account');
      // Avoid overwriting the signed-in account label managed by AuthClient.
      // The navbar account pill keeps the Login label until someone signs in.
      if (!signedIn && accountSummary && !accountSummary.classList.contains('nav-account-btn')) {
        updateSummaryContent(accountSummary, mapping.account, mapping.accountAria, english.account, isEnglish);
      }

      const accountMenu = accountDropdown.querySelector('.nav-dropdown-menu');
      if (accountMenu) {
        const loginLink = accountMenu.querySelector('.nav-account-login');
        updateLinkContent(loginLink, mapping.login, mapping.loginAria, english.login, isEnglish);

        const registerLink = accountMenu.querySelector('.nav-account-register');
        updateLinkContent(registerLink, mapping.register, mapping.registerAria, english.register, isEnglish);

        const accountPageLink = accountMenu.querySelector('.nav-account-page');
        updateLinkContent(accountPageLink, mapping.viewAccount, mapping.viewAccount, english.viewAccount, isEnglish);

        const logoutBtn = accountMenu.querySelector('.nav-account-logout');
        updateTextContent(logoutBtn, mapping.logOut, english.logOut, isEnglish);

        const signedInPrefix = accountMenu.querySelector('[data-signed-in-prefix]');
        updateTextContent(signedInPrefix, mapping.signedInAs, english.signedInAs, isEnglish);
      }
    }

    const loginPopup = document.getElementById('login-popup');
    if (loginPopup) {
      const title = loginPopup.querySelector('#login-popup-title');
      updateTextContent(title, mapping.login, english.login, isEnglish);

      const closeBtn = loginPopup.querySelector('.login-popup__close');
      updateAttributeValue(closeBtn, 'aria-label', mapping.closeLogin, english.closeLogin, isEnglish);

      const emailInput = loginPopup.querySelector('#login-popup-email');
      const emailLabel = loginPopup.querySelector('label[for="login-popup-email"]');
      if (emailInput && mapping.affiliatedEmail) {
        const emailOrig = getOriginalState(emailInput);
        const emailEdited = Boolean(emailOrig && isDomEdited(emailOrig.placeholder, english.affiliatedEmail));
        updateAttributeValue(emailInput, 'placeholder', mapping.affiliatedEmail, english.affiliatedEmail, isEnglish || emailEdited);
        updateAttributeValue(emailInput, 'aria-label', mapping.affiliatedEmail, english.affiliatedEmail, isEnglish || emailEdited);
      }
      updateTextContent(emailLabel, mapping.affiliatedEmail, english.affiliatedEmail, isEnglish);

      const passwordInput = loginPopup.querySelector('#login-popup-password');
      const passwordLabel = loginPopup.querySelector('label[for="login-popup-password"]');
      if (passwordInput && mapping.password) {
        const passwordOrig = getOriginalState(passwordInput);
        const passwordEdited = Boolean(passwordOrig && isDomEdited(passwordOrig.placeholder, english.password));
        updateAttributeValue(passwordInput, 'placeholder', mapping.password, english.password, isEnglish || passwordEdited);
        updateAttributeValue(passwordInput, 'aria-label', mapping.password, english.password, isEnglish || passwordEdited);
      }
      updateTextContent(passwordLabel, mapping.password, english.password, isEnglish);

      const submitBtn = loginPopup.querySelector('.login-popup__submit');
      if (submitBtn && !submitBtn.disabled) {
        updateTextContent(submitBtn, mapping.signIn, english.signIn, isEnglish);
      }

      const registerLink = loginPopup.querySelector('[data-login-register]');
      updateLinkContent(registerLink, mapping.register, mapping.registerAria, english.register, isEnglish);

      const logoutBtn = loginPopup.querySelector('.login-popup__logout');
      updateTextContent(logoutBtn, mapping.logOut, english.logOut, isEnglish);
    }

    document.querySelectorAll('a[data-login-forgot]').forEach(function(forgotLink) {
      updateLinkContent(forgotLink, mapping.forgotPassword, mapping.forgotPassword, english.forgotPassword, isEnglish);
    });

    const searchInput = navRoot.querySelector('.nav-search__input, .nav-search input[type="search"]');
    if (searchInput) {
      const searchOrig = getOriginalState(searchInput);
      const searchPlaceholderEdited = Boolean(searchOrig && isDomEdited(searchOrig.placeholder, english.searchPlaceholder));
      updateAttributeValue(searchInput, 'placeholder', mapping.searchPlaceholder, english.searchPlaceholder, isEnglish || searchPlaceholderEdited);
      updateAttributeValue(searchInput, 'aria-label', mapping.searchAria, english.searchAria, isEnglish);
    }

    const searchLabel = navRoot.querySelector('.nav-search label');
    updateTextContent(searchLabel, mapping.searchAria, english.searchAria, isEnglish);

    const menuLabel = navRoot.querySelector('.nav-toggle .sr-only');
    updateTextContent(menuLabel, mapping.menu, english.menu, isEnglish);

    const hiddenNavList = navRoot.querySelector('.nav-links');
    if (hiddenNavList) {
      const listAnchors = hiddenNavList.querySelectorAll('a[href]');
      listAnchors.forEach(function(anchor) {
        const href = anchor.getAttribute('href');
        if (href === 'index.html') {
          updateLinkContent(anchor, mapping.home, mapping.homeAria, english.home, isEnglish);
        } else if (href === 'about-us-and-partners.html') {
          updateLinkContent(anchor, mapping.aboutUsPartners, mapping.aboutUsPartnersAria, english.aboutUsPartners, isEnglish);
        } else if (href === 'hotel-chains.html') {
          updateLinkContent(anchor, mapping.hotelChains, mapping.hotelChainsAria, english.hotelChains, isEnglish);
        } else if (href === 'culture-blog.html') {
          updateLinkContent(anchor, mapping.cultureBlog, mapping.cultureBlogAria, english.cultureBlog, isEnglish);
        } else if (href === 'environmentalmission.html') {
          updateLinkContent(anchor, mapping.environmentMission, mapping.environmentMissionAria, english.environmentMission, isEnglish);
        } else if (href === 'about-ecotourism.html') {
          updateLinkContent(anchor, mapping.aboutEcoTourism, mapping.aboutEcoTourismAria, english.aboutEcoTourism, isEnglish);
        } else if (href === 'html/tours/index.html') {
          updateLinkContent(anchor, mapping.ruralTours, mapping.ruralToursAria, english.ruralTours, isEnglish);
        } else if (href === 'crypto-reliability.html') {
          updateLinkContent(anchor, mapping.reliableBlockchain, mapping.reliableBlockchainAria, english.reliableBlockchain, isEnglish);
        } else if (href === '#contact' || href === 'index.html#contact' || href === 'contact.html') {
          updateLinkContent(anchor, mapping.contact, mapping.contactAria, english.contact, isEnglish);
        } else if (href === 'login.html') {
          updateLinkContent(anchor, mapping.login, mapping.loginAria, english.login, isEnglish);
        } else if (href === 'account.html') {
          updateLinkContent(anchor, mapping.account, mapping.accountAria, english.account, isEnglish);
        } else if (href === 'register.html' || href === 'personal-register.html' || href === 'business-register.html') {
          updateLinkContent(anchor, mapping.register, mapping.registerAria, english.register, isEnglish);
        }
      });
    }
  }

  const languageEventName = (window.LanguagePreferences && window.LanguagePreferences.CHANGE_EVENT) || 'preferredLanguageChange';

  document.addEventListener(languageEventName, function(event) {
    const nextLang = event && event.detail && event.detail.lang;
    applyNavTranslations(nextLang || getFallbackLanguage());
  });

  function init() {
    applyNavTranslations(getFallbackLanguage());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  window.NavBarTranslations = {
    apply: applyNavTranslations,
    translations: NAV_TRANSLATIONS
  };
})();
