import assert from 'node:assert/strict';
import test from 'node:test';
import { getBreadcrumbs, getTreeNode, normalizeRoute, SITE_TREE } from './router';

test('normalizeRoute maps valid tree paths and strips trailing slashes', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/architecture/'), '/architecture');
  assert.equal(normalizeRoute('/benchmarks'), '/benchmarks');
  assert.equal(normalizeRoute('/demo/'), '/demo');
  assert.equal(normalizeRoute('/paper'), '/paper');
  assert.equal(normalizeRoute('/unknown-route'), '/');
});

test('getBreadcrumbs preserves Overview -> Child tree hierarchy', () => {
  assert.equal(getBreadcrumbs('/').length, 1);
  const paperCrumbs = getBreadcrumbs('/paper');
  assert.equal(paperCrumbs.length, 2);
  assert.equal(paperCrumbs[0].path, '/');
  assert.equal(paperCrumbs[1].path, '/paper');
  assert.equal(getTreeNode('/demo').label, 'CLI & Demo');
  assert.equal(SITE_TREE.length, 5);
});
