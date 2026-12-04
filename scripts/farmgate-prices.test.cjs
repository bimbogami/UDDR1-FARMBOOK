const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../farmbook/market-data.js');

test('all benchmarks carry valid prices, basis, periods, and official DA/PSA sources', () => {
  const keys = Object.keys(data.benchmarks);
  assert.ok(keys.length >= 12);
  for (const [key, b] of Object.entries(data.benchmarks)) {
    assert.ok(typeof b.name === 'string' && b.name.length > 0, key);
    assert.ok(Number.isFinite(b.price) && b.price > 0, key);
    assert.ok(['farmgate', 'retail'].includes(b.basis), key);
    assert.ok(typeof b.agency === 'string' && b.agency.length > 0, key);
    assert.ok(typeof b.area === 'string' && b.area.length > 0, key);
    assert.ok(typeof b.period === 'string' && b.period.length > 0, key);
    assert.match(b.source, /^https:\/\/(www\.da\.gov\.ph|psa\.gov\.ph)\//, key);
    if (b.report) assert.match(b.report, /^https:\/\/www\.da\.gov\.ph\//, key);
  }
  assert.equal(data.benchmarks.palay.source, 'https://psa.gov.ph/farmgate-prices-palay');
  assert.equal(data.benchmarks.bigas.source, 'https://www.da.gov.ph/price-monitoring/');
  assert.equal(data.benchmarks.malagkit.source, 'https://www.da.gov.ph/price-monitoring/');
});

test('seed Market Feed products match the expected PSA farmgate and DA retail benchmarks', () => {
  const byId = Object.fromEntries(data.listings.map(item => [item.id, item]));
  const expected = {
    palay: {key: 'palay', price: 21.27, basis: 'farmgate'},
    kamatis: {key: 'tomato', price: 38.19, basis: 'farmgate'},
    talong: {key: 'eggplant', price: 46.64, basis: 'farmgate'},
    baboy: {key: 'hog', price: 155.06, basis: 'farmgate'},
    bigas: {key: 'bigas', price: 49.68, basis: 'retail'},
    'need-bigas': {key: 'bigas', price: 49.68, basis: 'retail'},
    malagkit: {key: 'malagkit', price: 93.71, basis: 'retail'}
  };
  for (const [id, want] of Object.entries(expected)) {
    const match = data.benchmarkFor(byId[id]);
    assert.ok(match, id + ' should match a benchmark');
    assert.equal(match.key, want.key);
    assert.equal(match.price, want.price);
    assert.equal(match.basis, want.basis);
    assert.equal(match.comparable, true);
  }
  for (const id of ['tractor', 'tractorhire', 'ubeloan', 'piggery', 'ubejam', 'fertilizer', 'need-fertilizer']) {
    assert.equal(data.benchmarkFor(byId[id]), null, id + ' should not match a farmgate benchmark');
  }
});

test('user-posted crops, livestock, non-kg units, and non-product categories resolve safely', () => {
  const cases = [
    [{category: 'Crops', title: 'Palay', unit: 'kg'}, 'palay', true],
    [{category: 'Crops', title: 'Dried Palay', unit: 'kg'}, 'palay', true],
    [{category: 'Crops', title: 'Well-milled rice', unit: 'kg'}, 'bigas', true],
    [{category: 'Crops', title: 'Glutinous Rice', unit: 'kg'}, 'malagkit', true],
    [{category: 'Crops', title: 'Tomatoes', unit: 'kg'}, 'tomato', true],
    [{category: 'Crops', title: 'Eggplants', unit: 'kg'}, 'eggplant', true],
    [{category: 'Livestock', title: 'Live hogs', unit: 'kg'}, 'hog', true],
    [{category: 'Crops', title: 'Mais', unit: 'kg'}, 'corn', true],
    [{category: 'Crops', title: 'Red onion', unit: 'kg'}, 'onion', true],
    [{category: 'Crops', title: 'Saging', unit: 'kg'}, 'banana', true],
    [{category: 'Crops', title: 'Sweet potato', unit: 'kg'}, 'kamote', true],
    [{category: 'Crops', title: 'Kalabasa', unit: 'kg'}, 'squash', true],
    [{category: 'Crops', title: 'String beans', unit: 'kg'}, 'sitaw', true],
    [{category: 'Crops', title: 'Bigas', unit: 'sack'}, 'bigas', false],
    [{category: 'Livestock', title: 'Baboy', unit: 'head'}, 'hog', false]
  ];
  for (const [item, key, comparable] of cases) {
    const match = data.benchmarkFor(item);
    assert.ok(match, item.title);
    assert.equal(match.key, key);
    assert.equal(match.comparable, comparable);
  }
  assert.equal(data.benchmarkFor({category: 'Capital', title: 'Palay', unit: 'kg'}), null);
  assert.equal(data.benchmarkFor({category: 'Equipment', title: 'Bigas', unit: 'kg'}), null);
  assert.equal(data.benchmarkFor({category: 'Inputs', title: 'Organic fertilizer', unit: 'kg'}), null);
  assert.equal(data.benchmarkFor({category: 'Crops', title: 'Ube jam', unit: 'jar'}), null);
  assert.equal(data.benchmarkFor(null), null);
});
