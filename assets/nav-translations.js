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

  function updateLinkContent(link, text, ariaText) {
    if (!link || !text) {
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

  function updateSummaryContent(summary, text, ariaText) {
    if (!summary || !text) {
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

  function applyNavTranslations(lang) {
    const mapping = NAV_TRANSLATIONS[lang] || NAV_TRANSLATIONS.en;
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
      updateSummaryContent(homeSummary, mapping.home, mapping.homeAria);

      const homeMenu = homeDropdown.querySelector('.nav-dropdown-menu');
      if (homeMenu) {
        const homeLink = homeMenu.querySelector('.nav-home-link, a[href$="index.html"]');
        updateLinkContent(homeLink, mapping.home, mapping.homeAria);

        const aboutPartnersLink = homeMenu.querySelector('.nav-about-partners, a[href$="about-us-and-partners.html"]');
        updateLinkContent(aboutPartnersLink, mapping.aboutUsPartners, mapping.aboutUsPartnersAria);
      }
    } else {
      const homeLinks = navRoot.querySelectorAll('.nav-box-home');
      homeLinks.forEach(function(link) {
        updateLinkContent(link, mapping.home, mapping.homeAria);
      });
    }

    const contactLinks = navRoot.querySelectorAll('.nav-box-right');
    contactLinks.forEach(function(link) {
      updateLinkContent(link, mapping.contact, mapping.contactAria);
    });

    const cultureBlogLinks = navRoot.querySelectorAll('.nav-box-blog, a[href$="culture-blog.html"]');
    cultureBlogLinks.forEach(function(link) {
      if (link.closest('.nav-links')) {
        return;
      }
      updateLinkContent(link, mapping.cultureBlog, mapping.cultureBlogAria);
    });

    const environmentDropdown = navRoot.querySelector('.nav-dropdown-environment');
    if (environmentDropdown) {
      const environmentSummary = environmentDropdown.querySelector('summary.nav-box-environment');
      updateSummaryContent(environmentSummary, mapping.socialMission, mapping.socialMissionAria);

      const environmentMenu = environmentDropdown.querySelector('.nav-dropdown-menu');
      if (environmentMenu) {
        const environmentLink = environmentMenu.querySelector('.nav-environment-link, a[href$="environmentalmission.html"]');
        updateLinkContent(environmentLink, mapping.environmentMission, mapping.environmentMissionAria);

        const aboutEcoTourismLink = environmentMenu.querySelector('.nav-about-ecotourism, a[href$="about-ecotourism.html"]');
        updateLinkContent(aboutEcoTourismLink, mapping.aboutEcoTourism, mapping.aboutEcoTourismAria);

        const ruralToursLink = environmentMenu.querySelector('.nav-rural-tours, a[href$="html/tours/index.html"]');
        updateLinkContent(ruralToursLink, mapping.ruralTours, mapping.ruralToursAria);
      }
    } else {
      const environmentMissionLinks = navRoot.querySelectorAll('.nav-box-environment, a[href$="environmentalmission.html"]');
      environmentMissionLinks.forEach(function(link) {
        if (link.closest('.nav-links')) {
          return;
        }
        updateLinkContent(link, mapping.environmentMission, mapping.environmentMissionAria);
      });
    }

    const reliabilityDropdown = navRoot.querySelector('.nav-dropdown-reliability');
    if (reliabilityDropdown) {
      const reliabilitySummary = reliabilityDropdown.querySelector('summary.nav-box-reliability');
      updateSummaryContent(reliabilitySummary, mapping.reliableBlockchain, mapping.reliableBlockchainAria);

      const reliabilityMenu = reliabilityDropdown.querySelector('.nav-dropdown-menu');
      if (reliabilityMenu) {
        const reliabilityLink = reliabilityMenu.querySelector('.nav-reliability-link, a[href$="crypto-reliability.html"]');
        updateLinkContent(reliabilityLink, mapping.reliableBlockchain, mapping.reliableBlockchainAria);

        const hotelChainsLink = reliabilityMenu.querySelector('.nav-hotel-chains, a[href$="hotel-chains.html"]');
        updateLinkContent(hotelChainsLink, mapping.hotelChains, mapping.hotelChainsAria);
      }
    } else {
      const reliableBlockchainLinks = navRoot.querySelectorAll('.nav-box-reliability, a[href$="crypto-reliability.html"]');
      reliableBlockchainLinks.forEach(function(link) {
        if (link.closest('.nav-links')) {
          return;
        }
        updateLinkContent(link, mapping.reliableBlockchain, mapping.reliableBlockchainAria);
      });
    }

    const signedIn = Boolean(window.AuthClient && typeof window.AuthClient.getUser === 'function' && window.AuthClient.getUser());

    const accountButtons = navRoot.querySelectorAll('.nav-account-btn');
    accountButtons.forEach(function(button) {
      if (!signedIn) {
        updateSummaryContent(button, mapping.login, mapping.loginAria);
      }
    });

    const accountDropdown = navRoot.querySelector('.nav-dropdown-account');
    if (accountDropdown) {
      const accountSummary = accountDropdown.querySelector('summary.nav-box-account');
      // Avoid overwriting the signed-in account label managed by AuthClient.
      // The navbar account pill keeps the Login label until someone signs in.
      if (!signedIn && accountSummary && !accountSummary.classList.contains('nav-account-btn')) {
        updateSummaryContent(accountSummary, mapping.account, mapping.accountAria);
      }

      const accountMenu = accountDropdown.querySelector('.nav-dropdown-menu');
      if (accountMenu) {
        const loginLink = accountMenu.querySelector('.nav-account-login');
        updateLinkContent(loginLink, mapping.login, mapping.loginAria);

        const registerLink = accountMenu.querySelector('.nav-account-register');
        updateLinkContent(registerLink, mapping.register, mapping.registerAria);

        const accountPageLink = accountMenu.querySelector('.nav-account-page');
        updateLinkContent(accountPageLink, mapping.viewAccount, mapping.viewAccount);

        const logoutBtn = accountMenu.querySelector('.nav-account-logout');
        if (logoutBtn && mapping.logOut) {
          logoutBtn.textContent = mapping.logOut;
        }

        const signedInPrefix = accountMenu.querySelector('[data-signed-in-prefix]');
        if (signedInPrefix && mapping.signedInAs) {
          signedInPrefix.textContent = mapping.signedInAs;
        }
      }
    }

    const loginPopup = document.getElementById('login-popup');
    if (loginPopup) {
      const title = loginPopup.querySelector('#login-popup-title');
      if (title && mapping.login) {
        title.textContent = mapping.login;
      }

      const closeBtn = loginPopup.querySelector('.login-popup__close');
      if (closeBtn && mapping.closeLogin) {
        closeBtn.setAttribute('aria-label', mapping.closeLogin);
      }

      const emailInput = loginPopup.querySelector('#login-popup-email');
      const emailLabel = loginPopup.querySelector('label[for="login-popup-email"]');
      if (emailInput && mapping.affiliatedEmail) {
        emailInput.setAttribute('placeholder', mapping.affiliatedEmail);
        emailInput.setAttribute('aria-label', mapping.affiliatedEmail);
      }
      if (emailLabel && mapping.affiliatedEmail) {
        emailLabel.textContent = mapping.affiliatedEmail;
      }

      const passwordInput = loginPopup.querySelector('#login-popup-password');
      const passwordLabel = loginPopup.querySelector('label[for="login-popup-password"]');
      if (passwordInput && mapping.password) {
        passwordInput.setAttribute('placeholder', mapping.password);
        passwordInput.setAttribute('aria-label', mapping.password);
      }
      if (passwordLabel && mapping.password) {
        passwordLabel.textContent = mapping.password;
      }

      const submitBtn = loginPopup.querySelector('.login-popup__submit');
      if (submitBtn && mapping.signIn && !submitBtn.disabled) {
        submitBtn.textContent = mapping.signIn;
      }

      const registerLink = loginPopup.querySelector('[data-login-register]');
      updateLinkContent(registerLink, mapping.register, mapping.registerAria);

      const logoutBtn = loginPopup.querySelector('.login-popup__logout');
      if (logoutBtn && mapping.logOut) {
        logoutBtn.textContent = mapping.logOut;
      }
    }

    document.querySelectorAll('a[data-login-forgot]').forEach(function(forgotLink) {
      updateLinkContent(forgotLink, mapping.forgotPassword, mapping.forgotPassword);
    });

    const searchInput = navRoot.querySelector('.nav-search__input, .nav-search input[type="search"]');
    if (searchInput) {
      if (mapping.searchPlaceholder) {
        searchInput.setAttribute('placeholder', mapping.searchPlaceholder);
      }
      if (mapping.searchAria) {
        searchInput.setAttribute('aria-label', mapping.searchAria);
      }
    }

    const searchLabel = navRoot.querySelector('.nav-search label');
    if (searchLabel && mapping.searchAria) {
      searchLabel.textContent = mapping.searchAria;
    }

    const menuLabel = navRoot.querySelector('.nav-toggle .sr-only');
    if (menuLabel && mapping.menu) {
      menuLabel.textContent = mapping.menu;
    }

    const hiddenNavList = navRoot.querySelector('.nav-links');
    if (hiddenNavList) {
      const listAnchors = hiddenNavList.querySelectorAll('a[href]');
      listAnchors.forEach(function(anchor) {
        const href = anchor.getAttribute('href');
        if (href === 'index.html') {
          updateLinkContent(anchor, mapping.home, mapping.homeAria);
        } else if (href === 'about-us-and-partners.html') {
          updateLinkContent(anchor, mapping.aboutUsPartners, mapping.aboutUsPartnersAria);
        } else if (href === 'hotel-chains.html') {
          updateLinkContent(anchor, mapping.hotelChains, mapping.hotelChainsAria);
        } else if (href === 'culture-blog.html') {
          updateLinkContent(anchor, mapping.cultureBlog, mapping.cultureBlogAria);
        } else if (href === 'environmentalmission.html') {
          updateLinkContent(anchor, mapping.environmentMission, mapping.environmentMissionAria);
        } else if (href === 'about-ecotourism.html') {
          updateLinkContent(anchor, mapping.aboutEcoTourism, mapping.aboutEcoTourismAria);
        } else if (href === 'html/tours/index.html') {
          updateLinkContent(anchor, mapping.ruralTours, mapping.ruralToursAria);
        } else if (href === 'crypto-reliability.html') {
          updateLinkContent(anchor, mapping.reliableBlockchain, mapping.reliableBlockchainAria);
        } else if (href === '#contact' || href === 'index.html#contact' || href === 'contact.html') {
          updateLinkContent(anchor, mapping.contact, mapping.contactAria);
        } else if (href === 'login.html') {
          updateLinkContent(anchor, mapping.login, mapping.loginAria);
        } else if (href === 'account.html') {
          updateLinkContent(anchor, mapping.account, mapping.accountAria);
        } else if (href === 'register.html' || href === 'personal-register.html' || href === 'business-register.html') {
          updateLinkContent(anchor, mapping.register, mapping.registerAria);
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
