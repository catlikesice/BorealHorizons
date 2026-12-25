const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const CountryStays = require('../assets/country-stays');
const places = require('../lib/places-without-pages');
const { getCityPage, hotelsFor, listCityPages } = require('../lib/city-pages');

const root = path.join(__dirname, '..');

function loadCatalog() {
  const source = fs.readFileSync(path.join(root, 'assets/search-catalog.js'), 'utf8');
  const context = { window: {} };
  vm.runInNewContext(source, context);
  return context.window.SEARCH_CATALOG;
}

test('every catalog country has a country stays landing page', () => {
  const catalog = loadCatalog();
  assert.equal(CountryStays.countries.length, 14);

  CountryStays.countries.forEach((country) => {
    const filePath = path.join(root, country.page);
    assert.equal(fs.existsSync(filePath), true, country.page + ' should exist');
    const html = fs.readFileSync(filePath, 'utf8');
    const page = getCityPage(country.page);
    assert.ok(page, country.page + ' should be stored in SQL');
    assert.equal(html, page.html);
    assert.equal(page.city_name, country.name);
    assert.equal(page.country, country.name);
    assert.match(html, /name=["']viewport["']/);
    assert.match(html, /country-stays-intro/);
    assert.match(html, new RegExp('data-city="' + country.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"'));
    assert.match(html, /Available Hotels across/);

    const city = catalog.cities.find((item) => item.name === country.name && item.country === country.name);
    assert.ok(city, country.name + ' should be a searchable country destination');
    assert.equal(city.url, country.page);
    assert.match(city.description, /outside the main city listings/);
  });
});

test('country stays pages list pageless-place hotels for that country', () => {
  CountryStays.countries.forEach((country) => {
    const expected = places.hotels
      .filter((hotel) => hotel.country === country.name)
      .map((hotel) => hotel.name)
      .sort();
    const hotels = hotelsFor(country.page);
    assert.equal(hotels.length, expected.length, country.name);
    assert.deepEqual(hotels.map((hotel) => hotel.name).sort(), expected);

    const html = getCityPage(country.page).html;
    if (!expected.length) {
      assert.match(html, /country-stays-empty/);
      return;
    }
    expected.forEach((name) => {
      assert.match(html, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    });
    hotels.forEach((hotel) => {
      assert.ok(hotel.book_url);
      assert.equal(fs.existsSync(path.join(root, hotel.book_url)), true, hotel.book_url);
      assert.ok(hotel.chain_name, hotel.name + ' should show its place name');
    });
  });
});

test('Scotland country stays include island and ferry-port hotels', () => {
  const hotels = hotelsFor('html/cities/scotland/scotland.html');
  assert.ok(hotels.length >= 13);
  assert.ok(hotels.some((hotel) => hotel.name === 'Skye Cuillin Hotel'));
  assert.ok(hotels.some((hotel) => hotel.name === 'Bowmore Harbour Hotel'));
  assert.ok(listCityPages().some((page) => page.page_url === 'html/cities/scotland/scotland.html'));
});

test('Norway country stays include Lofoten, fjord, and harbour hotels', () => {
  const hotels = hotelsFor('html/cities/norway/norway.html');
  assert.ok(hotels.length >= 16);
  assert.ok(hotels.some((hotel) => hotel.name === 'Lofoten Rorbu Hotel'));
  assert.ok(hotels.some((hotel) => hotel.name === 'Geiranger Fjord Hotel'));
  assert.ok(hotels.some((hotel) => hotel.name === 'Ny-Ålesund Polar Lodge'));
  assert.ok(listCityPages().some((page) => page.page_url === 'html/cities/norway/norway.html'));
});

test('Iceland country stays include lake and Snæfellsnes hotels', () => {
  const hotels = hotelsFor('html/cities/iceland/iceland.html');
  assert.ok(hotels.length >= 2);
  assert.ok(hotels.some((hotel) => hotel.name === 'Mývatn Lake Hotel'));
  assert.ok(hotels.some((hotel) => hotel.name === 'Hotel Egilsen'));
  assert.ok(listCityPages().some((page) => page.page_url === 'html/cities/iceland/iceland.html'));
});
