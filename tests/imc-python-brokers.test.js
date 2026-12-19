const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '../docs/products/imc', file), 'utf8');
const pages = require('../static/imc-endpoint-pages.json').pages;

test('Python index and individual examples cover every IMC method', () => {
  const index = read('python-sdk.md');
  for (const {page, method, path: url} of pages) {
    const text = read('api-documentation/v1/' + page);
    assert.ok(index.includes('[`' + method + ' ' + url.slice(8) + '`](./api-documentation/v1/' + page + ')'), page);
    assert.match(text, /```python\r?\n[\s\S]*?client\.\w+\(/, page);
    assert.ok(text.includes('Python walkthrough'), page);
  }
});

test('Hosted broker guides have distinct callbacks and correctly attributed videos', () => {
  const videos = {dhan: null, fyers: '6AX6DnkHp4o', upstox: '-tfhSbrqRQ0', zerodha: 'zOK8EYgVqRw'};
  const directory = read('connect-brokers/brokers/README.md');
  for (const [broker, video] of Object.entries(videos)) {
    const text = read('connect-brokers/brokers/' + broker + '.md');
    for (const value of ['138.2.67.17', 'https://imc.layr0.org/' + broker + '/callback']) {
      assert.ok(text.includes(value) && directory.includes(value), broker);
    }
    assert.ok(text.includes('Continue to Broker Login') && text.includes('API Secret'));
    if (video) {
      assert.ok(text.includes('<YouTube id="' + video + '"'));
      assert.ok(text.includes('watch?v=' + video));
    }
    assert.ok(!text.includes('nGa2wxfq9Fc'));
  }
});
