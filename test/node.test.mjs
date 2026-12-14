// Structural tests for the built node description (run `npm test`, which builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { AmazonScraperApi } = require('../dist/nodes/AmazonScraperApi/AmazonScraperApi.node.js');
const props = new AmazonScraperApi().description.properties;

const operationProp = (resource) =>
  props.find((p) => p.name === 'operation' && p.displayOptions?.show?.resource?.includes(resource));
const op = (resource, value) => operationProp(resource).options.find((o) => o.value === value);
const additional = (resource, operation) =>
  props.find(
    (p) =>
      p.name === 'additionalOptions' &&
      p.displayOptions.show.resource.includes(resource) &&
      p.displayOptions.show.operation.includes(operation),
  );

test('resources include Offer and Best Seller', () => {
  const resource = props.find((p) => p.name === 'resource');
  assert.deepEqual(resource.options.map((o) => o.value), ['bestSeller', 'batch', 'offer', 'product', 'search']);
});

test('Offer > Get Many calls GET /api/v1/amazon/offers', () => {
  const o = op('offer', 'getAll');
  assert.equal(o.routing.request.method, 'GET');
  assert.equal(o.routing.request.url, '/api/v1/amazon/offers');
  const opts = additional('offer', 'getAll').options.map((x) => x.routing.send.property).sort();
  assert.deepEqual(opts, ['all_pages', 'condition', 'max_pages', 'page', 'prime_only', 'zip_code']);
});

test('Offer simplify steps are conditional on the Simplify toggle', () => {
  for (const step of op('offer', 'getAll').routing.output.postReceive) {
    assert.equal(step.enabled, '={{ $parameter.simplify }}');
  }
});

test('Best Seller operations hit the chart and categories endpoints', () => {
  assert.equal(op('bestSeller', 'getChart').routing.request.url, '/api/v1/amazon/bestsellers');
  assert.equal(op('bestSeller', 'getCategories').routing.request.url, '/api/v1/amazon/bestsellers/categories');
});

test('Best Seller fields send domain, list, category and page', () => {
  const sent = (name) => props.find((p) => p.name === name && p.displayOptions?.show?.resource?.includes('bestSeller'));
  assert.equal(sent('list').routing.send.property, 'list');
  assert.equal(sent('category').routing.send.property, 'category');
  assert.equal(sent('page').routing.send.property, 'page');
  assert.deepEqual(sent('page').displayOptions.show.operation, ['getChart']);
  assert.deepEqual(sent('domain').displayOptions.show.operation, ['getChart', 'getCategories']);
});

test('zip_code is available on product and search', () => {
  for (const [resource, operation] of [['product', 'get'], ['search', 'search']]) {
    const z = additional(resource, operation).options.find((x) => x.name === 'zip_code');
    assert.ok(z, `${resource} should have zip_code`);
    assert.equal(z.routing.send.property, 'zip_code');
  }
});
