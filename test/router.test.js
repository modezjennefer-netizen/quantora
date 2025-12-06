import assert from 'assert';
import { sortRoutes, getBestFromList } from '../src/router.js';

(function testSortRoutes() {
  const routes = [
    { venue: 'A', outAmountUi: 1.1 },
    { venue: 'B', outAmountUi: 1.5 },
    { venue: 'C', outAmountUi: 0.9 }
  ];

  const sorted = sortRoutes(routes);
  assert.strictEqual(sorted[0].venue, 'B');
  assert.strictEqual(sorted[1].venue, 'A');
  assert.strictEqual(sorted[2].venue, 'C');
})();

(function testGetBestFromList() {
  const routes = [
    { venue: 'jupiter', outAmountUi: 2.0 },
    { venue: 'orca', outAmountUi: 1.95 },
    { venue: 'raydium', outAmountUi: 1.9 }
  ];

  const best = getBestFromList(routes);
  assert(best);
  assert.strictEqual(best.venue, 'jupiter');
  assert.strictEqual(best.outAmountUi, 2.0);

  const none = getBestFromList([]);
  assert.strictEqual(none, null);
})();
