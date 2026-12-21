/**
 * Country-wide accommodation landings for stays that sit outside a single
 * city listing. Hotels come from lib/places-without-pages.js. Shared by the
 * render script, tests, and search catalog wiring.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.CountryStays = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var countries = [
    {
      id: 'aland-islands',
      name: 'Åland Islands',
      page: 'html/cities/aland-islands/aland-islands.html',
      summary: 'Castle farms, fortress shores, and island stays beyond Mariehamn.'
    },
    {
      id: 'denmark',
      name: 'Denmark',
      page: 'html/cities/denmark/denmark.html',
      summary: 'Coast and countryside stays outside the main Danish city listings.'
    },
    {
      id: 'estonia',
      name: 'Estonia',
      page: 'html/cities/estonia/estonia.html',
      summary: 'Lake, manor, and pine-coast stays beyond the main Estonian towns.'
    },
    {
      id: 'faroe-islands',
      name: 'Faroe Islands',
      page: 'html/cities/faroe-islands/faroe-islands.html',
      summary: 'Village and island stays beyond Tórshavn.'
    },
    {
      id: 'finland',
      name: 'Finland',
      page: 'html/cities/finland/finland.html',
      summary: 'Lakeland and old-town stays outside the main Finnish city listings.'
    },
    {
      id: 'greenland',
      name: 'Greenland',
      page: 'html/cities/greenland/greenland.html',
      summary: 'Settlements and fjord stays beyond the main Greenland town listings.'
    },
    {
      id: 'iceland',
      name: 'Iceland',
      page: 'html/cities/iceland/iceland.html',
      summary: 'Fjord and highland stays outside the main Icelandic city listings.'
    },
    {
      id: 'latvia',
      name: 'Latvia',
      page: 'html/cities/latvia/latvia.html',
      summary: 'Regional stays outside the main Latvian city listings.'
    },
    {
      id: 'lithuania',
      name: 'Lithuania',
      page: 'html/cities/lithuania/lithuania.html',
      summary: 'Lagoon, spa, and lake stays beyond the main Lithuanian cities.'
    },
    {
      id: 'northeast-england',
      name: 'Northeast England',
      page: 'html/cities/northeast-england/northeast-england.html',
      summary: 'Coast and border stays outside the main Northeast England listings.'
    },
    {
      id: 'northwest-england',
      name: 'Northwest England',
      page: 'html/cities/northwest-england/northwest-england.html',
      summary: 'Lake and fell stays outside the main Northwest England listings.'
    },
    {
      id: 'norway',
      name: 'Norway',
      page: 'html/cities/norway/norway.html',
      summary: 'Lofoten, fjord, and Svalbard stays outside the main Norwegian city listings.'
    },
    {
      id: 'scotland',
      name: 'Scotland',
      page: 'html/cities/scotland/scotland.html',
      summary: 'Island and ferry-port stays outside the main Scottish city listings.'
    },
    {
      id: 'sweden',
      name: 'Sweden',
      page: 'html/cities/sweden/sweden.html',
      summary: 'Village and wilderness stays outside the main Swedish city listings.'
    }
  ];

  function byId(id) {
    return countries.find(function (country) {
      return country.id === id;
    }) || null;
  }

  function byName(name) {
    return countries.find(function (country) {
      return country.name === name;
    }) || null;
  }

  function byPage(pageUrl) {
    return countries.find(function (country) {
      return country.page === pageUrl;
    }) || null;
  }

  function catalogCities() {
    return countries.map(function (country) {
      return {
        type: 'city',
        name: country.name,
        city: country.name,
        country: country.name,
        url: country.page,
        description: 'Browse stays across ' + country.name + ' outside the main city listings.'
      };
    });
  }

  return {
    countries: countries,
    byId: byId,
    byName: byName,
    byPage: byPage,
    catalogCities: catalogCities
  };
});
