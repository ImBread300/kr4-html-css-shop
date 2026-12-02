import {test} from 'node:test';
import assert from 'node:assert/strict';
import {products, categories, filterProducts} from './products.js';

test('catalog retains nine products and the costume in second position', () => {
  assert.equal(products.length, 9);
  assert.equal(products[1].category, 'costumes');
  assert.equal(new Set(products.map(p => p.id)).size, 9);
  assert(products.every(p => categories[p.category]));
});

test('multiple categories are combined, prices use inclusive reduced amounts', () => {
  const selected = filterProducts(products, {categories: ['costumes', 'accessories'], from: '350', to: '700'});
  assert.deepEqual(selected.map(p => p.id), [7, 8]);
  const markdown = filterProducts(products, {categories: ['gas-masks'], from: '2100', to: '2100'});
  assert.equal(markdown[0].id, 5);
});

test('empty filters restore all items and unmatched prices return no items', () => {
  assert.equal(filterProducts(products, {categories: [], from: '', to: ''}).length, 9);
  assert.equal(filterProducts(products, {categories: [], from: '10000', to: ''}).length, 0);
});
