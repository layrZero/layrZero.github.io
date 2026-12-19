const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(file,'utf8');
const files = name => fs.readdirSync('docs/products/'+name)
  .filter(file => file.endsWith('.md')).map(file => 'docs/products/'+name+'/'+file);
const pages = [...files('registered-ra'), ...files('vyapar-sanket'), 'docs/products/imc/ra-execution.md'];

test('Registered RA and related user journeys are discoverable', () => {
  const nav = read('sidebars.ts');
  for (const page of pages) assert.ok(nav.includes(page.slice(5,-3)),page);
  for (const file of ['src/data/products.ts','docs/products/README.md','docusaurus.config.ts'])
    assert.ok(read(file).includes('/docs/products/registered-ra'),file);
  assert.ok(read('docusaurus.config.ts').includes('@docusaurus/theme-mermaid'));
});

test('Public user guides reference real files and omit private operations', () => {
  let diagrams = 0;
  for (const page of pages) {
    const body = read(page);
    assert.doesNotMatch(body,/robos\.app|AUTH_MAGIC_KEY|RA_ENTRY_SERVICE_KEY|devProfiles|registeredRaDevSignals|SECRET_CHANNEL_901|SECRET_MESSAGE_902|fixture-imc|Motilal Research|127\.0\.0\.1/i,page);
    for (const [,target] of body.matchAll(/\]\(([^)#]+)\)/g)) {
      if (target.startsWith('./') || target.startsWith('../'))
        assert.ok(fs.existsSync(path.resolve(path.dirname(page),target)),target);
      if (target.startsWith('/img/')) assert.ok(fs.existsSync('static'+target),target);
    }
    if (body.includes('```mermaid')) {
      diagrams++;
      assert.match(body,/role="region".+aria-label=.+tabIndex=\{0\}/);
    }
  }
  assert.ok(diagrams >= 6);
});
