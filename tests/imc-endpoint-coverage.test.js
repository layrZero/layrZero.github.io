const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const routes = require('../static/imc-endpoint-contract.json').public;
const pages = require('../static/imc-endpoint-pages.json').pages;
const read = file => fs.readFileSync(path.join(__dirname, '../docs/products/imc/api-documentation/v1', file), 'utf8');
const key = row => row.method + ' ' + row.path;
const classes = {
  'Entry or modification, one parent meter': 'Entry or modification.',
  'Management and reconciliation, no usage': 'Management or reconciliation.',
  'Ordinary usage': 'Metered request.',
  'Unmetered namespace': 'Unmetered request.',
};

function checkFields(fields, text, route) {
  for (const [name, spec] of Object.entries(fields || {})) {
    assert.match(text, new RegExp('\\b' + name + '\\b'), route + ' missing ' + name);
    checkFields(spec.fields || spec.items?.fields, text, route);
  }
}

test('IMC field references and usage policies agree with the snapshot', () => {
  const guide = read('execution-and-usage.md');
  const index = new Map(pages.map(row => [key(row), row.page]));
  assert.equal(index.size, pages.length);
  assert.deepEqual(routes.map(key).sort(), [...index.keys()].sort());
  for (const route of routes) {
    const file = index.get(key(route));
    const text = read(file);
    checkFields(route.request_fields, text, key(route));
    assert.ok(text.includes('**Usage.** ' + classes[route.usage_class]), file);
    assert.ok(text.includes('execution-and-usage.md'), file);
    const group = guide.split('### ').find(part => part.startsWith(route.usage_class + ' ('));
    const link = '| ' + route.method + ' | [`' + route.path.slice('/api/v1'.length) + '`](./' + file + ') |';
    assert.ok(group?.includes(link), link);
    assert.equal(guide.split(link).length, 2);
    if (route.usage_class.startsWith('Entry')) assert.match(text, /X-Layr0-Signal-Id/);
  }
});

test('Protected margin and CLOSE evidence are documented', () => {
  const margin = routes.find(r => r.path === '/api/v1/margin');
  assert.deepEqual(margin.request_fields.protected_entry, {type:'Boolean', required:false, default:false});
  const text = read('accounts-api/margin.md');
  assert.match(text, /"protected_entry":\s*true/);
  assert.match(text, /MARKET_CLOSED/);
  assert.match(text, /MARKET_STATUS_UNAVAILABLE/);
  assert.match(read('orders-api/protectedorderbook.md'), /ra_close_evidence/);
});
