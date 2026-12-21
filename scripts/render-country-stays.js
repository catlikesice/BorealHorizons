'use strict';

/**
 * Render country-wide accommodation landings, wire them into the search
 * catalog, sync city-pages.sql, and regenerate hotel-search.sql.
 *
 * Usage: node scripts/render-country-stays.js
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const CountryStays = require('../assets/country-stays');
const placesWithoutPages = require('../lib/places-without-pages');
const { renderHotelSearchSql } = require('../lib/search-sql');
const { loadStaticCatalog } = require('../lib/search-db');

const root = path.join(__dirname, '..');
const CURRENCIES = 'ETH,BTC,USDT,LTC,BCH,DOGE,XRP,XMR,XNO,DASH,VET,UNI,SOL,ADA,TRN';

function regionSlug(country) {
  return String(country || '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sqlText(value) {
  return "'" + String(value == null ? '' : value).replace(/'/g, "''") + "'";
}

function sqlNullable(value) {
  if (value == null || value === '') {
    return 'NULL';
  }
  return sqlText(value);
}

function quotePrices(eth) {
  const amount = Number(eth);
  return {
    eth: amount,
    btc: Math.round(amount * 0.0166667 * 10000) / 10000,
    usdt: Math.round(amount * 2844.44)
  };
}

function hotelsForCountry(countryName) {
  return placesWithoutPages.hotels
    .filter((hotel) => hotel.country === countryName)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name));
}

function hotelCards(hotels) {
  if (!hotels.length) {
    return [
      '            <p id="country-stays-empty">Stays outside the main town listings will be added here.</p>'
    ].join('\n');
  }
  return hotels.map((hotel) => {
    const prices = quotePrices(hotel.priceEth);
    return [
      '            <div class="hotel-card">',
      '                <img src="' + escapeHtml(hotel.image) + '" alt="' + escapeHtml(hotel.name) + '">',
      '                <h3>' + escapeHtml(hotel.name) + '</h3>',
      '                <div class="hotel-chain">' + escapeHtml(hotel.city) + '</div>',
      '                <div class="price" data-eth="' + prices.eth + '" data-btc="' + prices.btc + '" data-usdt="' + prices.usdt + '">' + escapeHtml(hotel.price) + '</div>',
      '                <p>' + escapeHtml(hotel.description) + '</p>',
      '                <a href="' + escapeHtml(hotel.url) + '" class="book-link">View &amp; Book</a>',
      '            </div>'
    ].join('\n');
  }).join('\n\n');
}

function renderPage(country, hotels) {
  const title = 'Hotels across ' + country.name;
  const heading = 'Available Hotels across ' + country.name;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <base href="../../../">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(country.summary)}">
    <link rel="stylesheet" href="styles.css">
    <style>
        .booking-header {
            background: #ffeec0;
            padding: 2rem 1rem;
            text-align: center;
        }
        .booking-header h1 {
            font-weight: bold;
            color: #2e7d32;
            margin: 0 0 0.5rem 0;
            font-size: 2.2rem;
        }
        .booking-header p {
            font-weight: bold;
            color: #2e7d32;
            margin: 0;
            font-size: 1.1rem;
        }
        .booking-container {
            margin: 2rem auto;
            max-width: 1200px;
            padding: 0 1rem;
        }
        .booking-container h2 {
            text-align: center;
            color: #2e4d25;
            margin-bottom: 0.5rem;
        }
        .booking-container .country-stays-intro {
            text-align: center;
            color: #2e4d25;
            max-width: 40rem;
            margin: 0 auto 1.5rem auto;
            line-height: 1.5;
        }
        .currency-selector {
            text-align: center;
            margin: 1.5rem 0;
        }
        .currency-selector label {
            font-weight: bold;
            color: #2e4d25;
            margin-right: 0.5rem;
        }
        .currency-selector select {
            padding: 0.5rem 1rem;
            border: 2px solid #2e7d32;
            border-radius: 0.5rem;
            background: #fff;
            color: #2e4d25;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
        }
        .hotel-list {
            display: flex;
            flex-wrap: wrap;
            gap: 2rem;
            justify-content: center;
        }
        .hotel-card {
            background: #fff;
            border-radius: 1rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.07);
            width: 300px;
            padding: 1rem;
            text-align: center;
        }
        .hotel-card img {
            width: 100%;
            height: 160px;
            object-fit: cover;
            border-radius: 0.7rem;
        }
        .hotel-card h3 {
            color: #2e4d25;
            margin: 0.5rem 0;
        }
        .hotel-card .hotel-chain {
            font-size: 0.9em;
            color: #2e4d25;
            margin-bottom: 0.3rem;
        }
        .hotel-card .price {
            font-weight: bold;
            color: #2e7d32;
            margin: 0.5rem 0;
            font-size: 1.1rem;
        }
        .hotel-card p {
            color: #2e4d25;
            line-height: 1.5;
            margin: 0.5rem 0;
        }
        .hotel-card .book-link {
            display: block;
            margin: 1rem auto 0 auto;
            background: #2e7d32;
            color: #fff;
            border: none;
            border-radius: 0.5rem;
            padding: 0.7rem 1.2rem;
            text-decoration: none;
            font-weight: bold;
            transition: background 0.2s;
        }
        .hotel-card .book-link:hover {
            background: #156d17;
        }
        #country-stays-empty {
            text-align: center;
            color: #2e4d25;
            max-width: 36rem;
            margin: 1rem auto;
            line-height: 1.5;
        }
        .back-link {
            text-align: center;
            margin: 2rem 0;
        }
        .back-link a {
            color: #2e7d32;
            text-decoration: none;
            font-weight: bold;
        }
        .back-link a:hover {
            text-decoration: underline;
        }
        footer {
            text-align: center;
            padding: 1rem 2rem;
            font-size: 0.9rem;
            background: #b2e3b2;
            color: #2e4d25;
            border-top: 1px solid #2e4d25;
            margin-top: 3rem;
        }
    </style>
</head>
<body style="background:#e6f0e6;min-height:100vh;">
    <div class="booking-header">
        <h1 id="booking-header-title">Boreal Horizons</h1>
        <p id="booking-header-desc">Book your stay with secure crypto payments, and pay in fiat too.</p>
    </div>
    <div class="language-switcher" aria-label="Language selector">
        <label for="lang-select">Language</label>
        <div class="language-switcher__select">
            <select id="lang-select" aria-label="Select language">
                <option value="en">English</option>
                <option value="ru">Русский</option>
                <option value="sv">Svenska</option>
                <option value="de">Deutsch</option>
            </select>
        </div>
    </div>

    <div class="booking-container">
        <h2 id="available-hotels" data-city="${escapeHtml(country.name)}">${escapeHtml(heading)}</h2>
        <p class="country-stays-intro" id="country-stays-intro">${escapeHtml(country.summary)}</p>
        <div class="currency-selector">
            <label for="currency" id="currency-label">Select Currency:</label>
                        <select id="currency" onchange="updatePrices()">
                <option value="ETH">ETH (Ethereum)</option>
                <option value="BTC">BTC (Bitcoin)</option>
                <option value="USDT">USDT (Tether)</option>
                <option value="LTC">LTC (Litecoin)</option>
                <option value="BCH">BCH (Bitcoin Cash)</option>
                <option value="DOGE">DOGE (Dogecoin)</option>
                <option value="XRP">XRP</option>
                <option value="XMR">XMR (Monero)</option>
                <option value="XNO">XNO (Nano)</option>
                <option value="DASH">DASH</option>
                <option value="VET">VET (Vechain)</option>
                <option value="UNI">UNI (Uniswap)</option>
                <option value="SOL">SOL (Solana)</option>
                <option value="ADA">ADA (Cardano)</option>
                <option value="TRN">TRN (Tron)</option>
            </select>
        </div>
        <div class="hotel-list">
${hotelCards(hotels)}
        </div>
    </div>
    <div class="back-link">
        <p><a href="index.html"><span id="back-link-text">Back to Booking</span></a></p>
    </div>
      <footer>
          <p id="footer-text">&copy; 2026 Boreal Horizons. Blockchain solutions for the hospitality industry.</p>
      </footer>
      <script src="assets/payment-currencies.js"></script>
      <script src="assets/stay-pricing.js"></script>
      <script src="assets/price-range-sidebar.js"></script>
      <script src="site-preferences.js"></script>
<script>
// Translation data for supported languages
const translations = {
      en: {
        "booking-header-title": "Boreal Horizons",
        "booking-header-desc": "Book your stay with secure crypto payments, and pay in fiat too.",
        "available-hotels": "Available Hotels across {city}",
        "country-stays-intro": ${JSON.stringify(country.summary)},
        "country-stays-empty": "Stays outside the main town listings will be added here.",
        "currency-label": "Select Currency:",
        "back-link-text": "Back to Booking",
        "footer-text": "&copy; 2026 Boreal Horizons. Blockchain solutions for the hospitality industry."
      },
      ru: {
        "booking-header-title": "Boreal Horizons",
        "booking-header-desc": "Забронируйте проживание с безопасными криптоплатежами и дополнительной оплатой в фиате",
        "available-hotels": "Доступные отели по стране: {city}",
        "country-stays-intro": ${JSON.stringify(country.summary)},
        "country-stays-empty": "Проживание вне основных городских списков будет добавлено здесь.",
        "currency-label": "Выберите валюту:",
        "back-link-text": "Назад к бронированию",
        "footer-text": "&copy; 2026 Boreal Horizons. Блокчейн-решения для гостиничной индустрии."
      },
      sv: {
        "booking-header-title": "Boreal Horizons",
        "booking-header-desc": "Boka din vistelse med säkra kryptobetalningar, och betala i fiat också",
        "available-hotels": "Tillgängliga hotell i hela {city}",
        "country-stays-intro": ${JSON.stringify(country.summary)},
        "country-stays-empty": "Boenden utanför huvudstädernas listor läggs till här.",
        "currency-label": "Välj valuta:",
        "back-link-text": "Tillbaka till bokningen",
        "footer-text": "&copy; 2026 Boreal Horizons. Blockkedjelösningar för hotellbranschen."
      },
      de: {
        "booking-header-title": "Boreal Horizons",
        "booking-header-desc": "Buchen Sie Ihren Aufenthalt mit sicheren Krypto-Zahlungen und zusätzlich in Fiat",
        "available-hotels": "Verfügbare Hotels in ganz {city}",
        "country-stays-intro": ${JSON.stringify(country.summary)},
        "country-stays-empty": "Unterkünfte außerhalb der städtischen Listen werden hier ergänzt.",
        "currency-label": "Währung auswählen:",
        "back-link-text": "Zurück zur Buchung",
        "footer-text": "&copy; 2026 Boreal Horizons. Blockchain-Lösungen für die Hotellerie."
      },
    };

function applyTranslations(lang) {
  const mapping = translations[lang] || translations['en'];
  Object.keys(mapping).forEach(function(key) {
    const el = document.getElementById(key);
    if (!el) {
      return;
    }
    if (key === 'footer-text') {
      el.innerHTML = mapping[key];
    } else if (key === 'available-hotels' && el.hasAttribute('data-city')) {
      const cityName = el.getAttribute('data-city') || '';
      el.textContent = mapping[key].replace('{city}', cityName);
    } else {
      el.textContent = mapping[key];
    }
  });
}

const languageEventName = (window.LanguagePreferences && window.LanguagePreferences.CHANGE_EVENT) || 'preferredLanguageChange';
document.addEventListener(languageEventName, function(event) {
  applyTranslations((event.detail && event.detail.lang) || 'en');
});

const langSelect = document.getElementById('lang-select');
const availableLanguages = langSelect ? Array.prototype.map.call(langSelect.options, function(option) { return option.value; }) : [];
const preferredLanguage = (window.LanguagePreferences && typeof window.LanguagePreferences.getPreferredLanguage === 'function')
  ? window.LanguagePreferences.getPreferredLanguage()
  : null;
const initialLang = (preferredLanguage && availableLanguages.indexOf(preferredLanguage) !== -1)
  ? preferredLanguage
  : (langSelect ? (langSelect.value || availableLanguages[0] || 'en') : 'en');

if (langSelect && initialLang && langSelect.value !== initialLang) {
  langSelect.value = initialLang;
}

applyTranslations(initialLang);

if (langSelect) {
  if (window.LanguagePreferences && typeof window.LanguagePreferences.init === 'function') {
    window.LanguagePreferences.init(langSelect);
  } else {
    document.documentElement.setAttribute('lang', initialLang);
    langSelect.addEventListener('change', function() {
      const lang = this.value;
      applyTranslations(lang);
      document.documentElement.setAttribute('lang', lang);
      const expires = new Date();
      expires.setTime(expires.getTime() + 365 * 24 * 60 * 60 * 1000);
      document.cookie = 'preferredLanguage=' + encodeURIComponent(lang) + ';expires=' + expires.toUTCString() + ';path=/;SameSite=Lax';
    });
  }
}
</script>
</body>
</html>
`;
}

function pageInsert(country, hotels, html) {
  const title = 'Hotels across ' + country.name;
  const heading = 'Available Hotels across ' + country.name;
  return 'INSERT INTO city_pages (page_url, title, city_name, country, heading, header_title, header_description, back_href, placeholder_text, expected_path, currencies, html) VALUES ('
    + [
      sqlText(country.page),
      sqlText(title),
      sqlText(country.name),
      sqlText(country.name),
      sqlText(heading),
      sqlText('Boreal Horizons'),
      sqlText('Book your stay with secure crypto payments, and pay in fiat too.'),
      sqlText('index.html'),
      'NULL',
      'NULL',
      sqlText(CURRENCIES),
      sqlText(html)
    ].join(', ')
    + ');\n';
}

function hotelInserts(country, hotels) {
  return hotels.map((hotel, index) => {
    const prices = quotePrices(hotel.priceEth);
    return 'INSERT INTO city_page_hotels (page_url, position, name, image_url, image_alt, chain_name, price_label, price_eth, price_btc, price_usdt, description, book_url, book_label) VALUES ('
      + [
        sqlText(country.page),
        index + 1,
        sqlText(hotel.name),
        sqlText(hotel.image),
        sqlText(hotel.name),
        sqlText(hotel.city),
        sqlText(hotel.price),
        prices.eth,
        prices.btc,
        prices.usdt,
        sqlText(hotel.description),
        sqlText(hotel.url),
        sqlText('View & Book')
      ].join(', ')
      + ');';
  }).join('\n') + (hotels.length ? '\n' : '');
}

function stringInserts(country) {
  const rows = [
    ['en', 'booking-header-title', 'Boreal Horizons'],
    ['en', 'booking-header-desc', 'Book your stay with secure crypto payments, and pay in fiat too.'],
    ['en', 'available-hotels', 'Available Hotels across {city}'],
    ['en', 'country-stays-intro', country.summary],
    ['en', 'country-stays-empty', 'Stays outside the main town listings will be added here.'],
    ['en', 'currency-label', 'Select Currency:'],
    ['en', 'back-link-text', 'Back to Booking'],
    ['en', 'footer-text', '&copy; 2026 Boreal Horizons. Blockchain solutions for the hospitality industry.'],
    ['ru', 'booking-header-title', 'Boreal Horizons'],
    ['ru', 'booking-header-desc', 'Забронируйте проживание с безопасными криптоплатежами и дополнительной оплатой в фиате'],
    ['ru', 'available-hotels', 'Доступные отели по стране: {city}'],
    ['ru', 'country-stays-intro', country.summary],
    ['ru', 'country-stays-empty', 'Проживание вне основных городских списков будет добавлено здесь.'],
    ['ru', 'currency-label', 'Выберите валюту:'],
    ['ru', 'back-link-text', 'Назад к бронированию'],
    ['ru', 'footer-text', '&copy; 2026 Boreal Horizons. Блокчейн-решения для гостиничной индустрии.'],
    ['sv', 'booking-header-title', 'Boreal Horizons'],
    ['sv', 'booking-header-desc', 'Boka din vistelse med säkra kryptobetalningar, och betala i fiat också'],
    ['sv', 'available-hotels', 'Tillgängliga hotell i hela {city}'],
    ['sv', 'country-stays-intro', country.summary],
    ['sv', 'country-stays-empty', 'Boenden utanför huvudstädernas listor läggs till här.'],
    ['sv', 'currency-label', 'Välj valuta:'],
    ['sv', 'back-link-text', 'Tillbaka till bokningen'],
    ['sv', 'footer-text', '&copy; 2026 Boreal Horizons. Blockkedjelösningar för hotellbranschen.'],
    ['de', 'booking-header-title', 'Boreal Horizons'],
    ['de', 'booking-header-desc', 'Buchen Sie Ihren Aufenthalt mit sicheren Krypto-Zahlungen und zusätzlich in Fiat'],
    ['de', 'available-hotels', 'Verfügbare Hotels in ganz {city}'],
    ['de', 'country-stays-intro', country.summary],
    ['de', 'country-stays-empty', 'Unterkünfte außerhalb der städtischen Listen werden hier ergänzt.'],
    ['de', 'currency-label', 'Währung auswählen:'],
    ['de', 'back-link-text', 'Zurück zur Buchung'],
    ['de', 'footer-text', '&copy; 2026 Boreal Horizons. Blockchain-Lösungen für die Hotellerie.']
  ];
  return rows.map(([lang, key, value]) => (
    'INSERT INTO city_page_strings (page_url, lang, string_key, value) VALUES ('
    + [sqlText(country.page), sqlText(lang), sqlText(key), sqlText(value)].join(', ')
    + ');'
  )).join('\n') + '\n';
}

function statementEnd(sql, start) {
  let index = start;
  let inString = false;
  while (index < sql.length) {
    const character = sql[index];
    if (inString) {
      if (character === "'") {
        if (sql[index + 1] === "'") {
          index += 2;
          continue;
        }
        inString = false;
      }
      index += 1;
      continue;
    }
    if (character === "'") {
      inString = true;
      index += 1;
      continue;
    }
    if (character === ';') {
      return index + 1;
    }
    index += 1;
  }
  return -1;
}

function removeSqlBlock(sql, startNeedle, endAfterHtml) {
  const start = sql.indexOf(startNeedle);
  if (start < 0) {
    return sql;
  }
  let end;
  if (endAfterHtml) {
    const htmlEnd = sql.indexOf('</html>', start);
    if (htmlEnd < 0) {
      throw new Error('Missing </html> after ' + startNeedle);
    }
    end = sql.indexOf("');", htmlEnd);
    if (end < 0) {
      throw new Error('Missing SQL close after ' + startNeedle);
    }
    end += 3;
  } else {
    // Footer strings contain "&copy;", so the first semicolon is not the
    // end of the INSERT.
    end = statementEnd(sql, start);
    if (end < 0) {
      throw new Error('Missing SQL statement end after ' + startNeedle);
    }
  }
  while (sql[end] === '\n') {
    end += 1;
  }
  return sql.slice(0, start) + sql.slice(end);
}

function stripExistingCountrySql(sql, pages) {
  let next = sql;
  pages.forEach((pageUrl) => {
    next = removeSqlBlock(
      next,
      "INSERT INTO city_pages (page_url, title, city_name, country, heading, header_title, header_description, back_href, placeholder_text, expected_path, currencies, html) VALUES ('" + pageUrl + "'",
      true
    );
    while (next.includes("INSERT INTO city_page_hotels (page_url, position, name, image_url, image_alt, chain_name, price_label, price_eth, price_btc, price_usdt, description, book_url, book_label) VALUES ('" + pageUrl + "'")) {
      next = removeSqlBlock(
        next,
        "INSERT INTO city_page_hotels (page_url, position, name, image_url, image_alt, chain_name, price_label, price_eth, price_btc, price_usdt, description, book_url, book_label) VALUES ('" + pageUrl + "'",
        false
      );
    }
    while (next.includes("INSERT INTO city_page_strings (page_url, lang, string_key, value) VALUES ('" + pageUrl + "'")) {
      next = removeSqlBlock(
        next,
        "INSERT INTO city_page_strings (page_url, lang, string_key, value) VALUES ('" + pageUrl + "'",
        false
      );
    }
  });
  return next;
}

function syncCityPagesSql(pages) {
  const sqlPath = path.join(root, 'docs/sql/city-pages.sql');
  let sql = fs.readFileSync(sqlPath, 'utf8');
  const pageUrls = pages.map((page) => page.country.page);
  sql = stripExistingCountrySql(sql, pageUrls);

  const pageBlock = pages.map((page) => pageInsert(page.country, page.hotels, page.html)).join('\n');
  const hotelBlock = pages.map((page) => hotelInserts(page.country, page.hotels)).join('');
  const stringBlock = pages.map((page) => stringInserts(page.country)).join('');

  const hotelsMarker = '\nINSERT INTO city_page_hotels ';
  const stringsMarker = '\nINSERT INTO city_page_strings ';
  const hotelsAt = sql.indexOf(hotelsMarker);
  const stringsAt = sql.indexOf(stringsMarker);
  if (hotelsAt < 0 || stringsAt < 0) {
    throw new Error('Could not find city_page_hotels or city_page_strings section');
  }

  sql = sql.slice(0, hotelsAt) + '\n' + pageBlock + sql.slice(hotelsAt);
  const stringsAtAfter = sql.indexOf(stringsMarker);
  sql = sql.slice(0, stringsAtAfter) + '\n' + hotelBlock + sql.slice(stringsAtAfter);
  if (!sql.endsWith('\n')) {
    sql += '\n';
  }
  sql += stringBlock;
  fs.writeFileSync(sqlPath, sql);
}

function loadCatalogFile() {
  const source = fs.readFileSync(path.join(root, 'assets/search-catalog.js'), 'utf8');
  const context = { window: {} };
  vm.runInNewContext(source, context);
  return context.window.SEARCH_CATALOG;
}

function writeCatalog(catalog) {
  const body = JSON.stringify(catalog, null, 2);
  fs.writeFileSync(
    path.join(root, 'assets/search-catalog.js'),
    'window.SEARCH_CATALOG = ' + body + ';\n'
  );
}

function syncSearchCatalog(countryCities) {
  const catalog = loadCatalogFile();
  const countryNames = new Set(countryCities.map((city) => city.name));
  catalog.cities = catalog.cities.filter((city) => !countryNames.has(city.name));
  catalog.cities = catalog.cities.concat(countryCities).sort((a, b) => {
    return a.name.localeCompare(b.name) || a.country.localeCompare(b.country);
  });
  writeCatalog(catalog);
}

function main() {
  const rendered = [];
  CountryStays.countries.forEach((country) => {
    if (regionSlug(country.name) !== country.id) {
      throw new Error('Country id/slug mismatch for ' + country.name);
    }
    const hotels = hotelsForCountry(country.name);
    const html = renderPage(country, hotels);
    const filePath = path.join(root, country.page);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, html);
    rendered.push({ country, hotels, html });
    console.log('wrote ' + country.page + ' (' + hotels.length + ' hotels)');
  });

  syncSearchCatalog(CountryStays.catalogCities());
  console.log('updated assets/search-catalog.js');

  syncCityPagesSql(rendered);
  console.log('updated docs/sql/city-pages.sql');

  const hotelSearch = renderHotelSearchSql(loadStaticCatalog(), placesWithoutPages);
  fs.writeFileSync(path.join(root, 'docs/sql/hotel-search.sql'), hotelSearch);
  console.log('updated docs/sql/hotel-search.sql');
}

main();
