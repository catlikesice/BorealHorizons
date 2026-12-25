'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('repo identity files name Boreal Horizons and the existing site', () => {
  const agents = fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf8');
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const rule = fs.readFileSync(path.join(root, '.cursor/rules/boreal-horizons-identity.mdc'), 'utf8');

  assert.match(agents, /catlikesice\/BorealHorizons/);
  assert.match(agents, /Do not scaffold a new app/);
  assert.match(agents, /html\/cities\//);
  assert.match(readme, /Boreal Horizons/);
  assert.match(readme, /AGENTS\.md/);
  assert.match(rule, /alwaysApply: true/);
  assert.match(rule, /catlikesice\/BorealHorizons/);
});
