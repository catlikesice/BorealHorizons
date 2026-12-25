const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const { getCityPage, hotelsFor } = require('../lib/city-pages');
const { openSearchDatabase, search } = require('../lib/search-db');
const places = require('../lib/places-without-pages');

const root = path.join(__dirname, '..');

function loadCatalog() {
  const source = fs.readFileSync(path.join(root, 'assets/search-catalog.js'), 'utf8');
  const context = { window: {} };
  vm.runInNewContext(source, context);
  return context.window.SEARCH_CATALOG;
}

const DESTINATIONS = [
  {
    city: 'Selfoss',
    query: 'selfoss',
    url: 'html/cities/iceland/selfoss.html',
    hotels: ['Hotel Selfoss', 'South Iceland Hotel', 'Ölfusá Guesthouse']
  },
  {
    city: 'Vík',
    query: 'vik',
    url: 'html/cities/iceland/vík.html',
    hotels: ['Hotel Vík', 'Hotel Kría', 'Black Beach Guesthouse']
  },
  {
    city: 'Höfn',
    query: 'hofn',
    url: 'html/cities/iceland/höfn.html',
    hotels: ['Hotel Höfn', 'Hótel Jökull', 'Harbour House Höfn']
  },
  {
    city: 'Egilsstaðir',
    query: 'egilsstadir',
    url: 'html/cities/iceland/egilsstaðir.html',
    hotels: ['Icelandair Hotel Hérað', 'Hótel Valaskjálf', 'Lagarfljót Guesthouse']
  },
  {
    city: 'Húsavík',
    query: 'husavik',
    url: 'html/cities/iceland/húsavík.html',
    hotels: ['Fosshotel Húsavík', 'Hotel Húsavík', 'Árból Guesthouse']
  }
];

test('Selfoss, Vík, Höfn, Egilsstaðir, and Húsavík are on the HTML city list and in search', () => {
  const catalog = loadCatalog();
  const db = openSearchDatabase();

  DESTINATIONS.forEach((destination) => {
    const city = catalog.cities.find((item) => item.city === destination.city);
    assert.ok(city, destination.city);
    assert.equal(city.country, 'Iceland');
    assert.equal(city.url, destination.url);

    const hotels = catalog.hotels.filter((item) => item.city === destination.city);
    assert.deepEqual(Array.from(hotels, (hotel) => hotel.name), destination.hotels);
    hotels.forEach((hotel) => {
      assert.notEqual(hotel.url, destination.url);
      assert.equal(fs.existsSync(path.join(root, hotel.url)), true);
      const hotelHtml = fs.readFileSync(path.join(root, hotel.url), 'utf8');
      assert.match(hotelHtml, /class="hotel-detail"/);
      assert.match(hotelHtml, /site-preferences\.js/);
      assert.match(hotelHtml, /language-switcher|class="site-nav"/);
      assert.equal(hotel.country, 'Iceland');
    });

    const html = fs.readFileSync(path.join(root, destination.url), 'utf8');
    const page = getCityPage(destination.url);
    assert.ok(page, destination.url);
    assert.equal(html, page.html);
    assert.equal(page.city_name, destination.city);
    assert.equal(page.country, 'Iceland');
    assert.match(html, /name=["']viewport["']/);
    assert.match(html, new RegExp('data-city="' + destination.city + '"'));

    const stored = hotelsFor(destination.url);
    assert.equal(stored.length, destination.hotels.length);
    destination.hotels.forEach((name) => {
      assert.ok(stored.some((hotel) => hotel.name === name), name);
      assert.match(html, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    });

    const found = search(db, destination.query);
    assert.ok(found.cities.some((item) => item.name === destination.city), destination.query);
    destination.hotels.forEach((name) => {
      assert.ok(found.hotels.some((hotel) => hotel.name === name), name);
    });
  });
});

test('Iceland has a smaller but proportional set of places beside Scotland and Norway', () => {
  const catalog = loadCatalog();

  function placeCount(country) {
    const listed = catalog.cities.filter((city) => city.country === country && city.name !== country);
    const pageless = places.cities.filter((city) => city.country === country);
    return listed.length + pageless.length;
  }

  const scotland = placeCount('Scotland');
  const norway = placeCount('Norway');
  const iceland = placeCount('Iceland');
  const average = (scotland + norway) / 2;

  assert.ok(scotland >= 27, 'Scotland should keep its expanded place list');
  assert.ok(norway >= 27, 'Norway should keep its expanded place list');
  assert.equal(iceland, 16);
  assert.ok(iceland < scotland);
  assert.ok(iceland < norway);
  assert.ok(iceland >= Math.round(average / 2) - 1);
  assert.ok(iceland <= Math.round(average / 2) + 2);
});

test('Mývatn and Stykkishólmur are searchable Iceland stays without a city page', () => {
  const db = openSearchDatabase();
  const myvatn = search(db, 'myvatn');
  const stykkisholmur = search(db, 'stykkisholmur');

  assert.ok(myvatn.cities.some((item) => item.name === 'Mývatn' && item.country === 'Iceland'));
  assert.ok(myvatn.hotels.some((hotel) => hotel.name === 'Mývatn Lake Hotel'));
  assert.ok(stykkisholmur.cities.some((item) => item.name === 'Stykkishólmur' && item.country === 'Iceland'));
  assert.ok(stykkisholmur.hotels.some((hotel) => hotel.name === 'Hotel Egilsen'));

  ['html/cities/iceland/myvatn-lake-hotel.html', 'html/cities/iceland/hotel-egilsen.html'].forEach((url) => {
    assert.equal(fs.existsSync(path.join(root, url)), true, url);
    const html = fs.readFileSync(path.join(root, url), 'utf8');
    assert.match(html, /class="hotel-detail"/);
    assert.match(html, /site-preferences\.js/);
  });
});
