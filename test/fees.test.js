import assert from 'assert';
import {
  toBigIntAmount,
  fromBigIntAmount,
  roundTo,
  clamp,
  sum,
  average,
  pctDiff
} from '../src/utils/math.js';
import {
  uiToBase,
  baseToUi,
  uiToUsd,
  usdToUi,
  bpsToPct,
  pctToBps
} from '../src/utils/convert.js';

(function testBigIntConvert() {
  const ui = 1.234567;
  const bn = toBigIntAmount(ui, 6);
  const back = fromBigIntAmount(bn, 6);
  assert(Math.abs(back - ui) < 1e-6);
})();

(function testUiBaseHelpers() {
  const ui = 10;
  const bn = uiToBase(ui, 9);
  const back = baseToUi(bn, 9);
  assert(Math.abs(back - ui) < 1e-6);
})();

(function testUsdConversion() {
  const ui = 2.5;
  const price = 4;
  const usd = uiToUsd(ui, price);
  assert.strictEqual(usd, 10);
  const backUi = usdToUi(10, price);
  assert(Math.abs(backUi - ui) < 1e-8);
})();

(function testRoundClamp() {
  assert.strictEqual(roundTo(1.23456789, 4), 1.2346);
  assert.strictEqual(clamp(5, 0, 10), 5);
  assert.strictEqual(clamp(-1, 0, 10), 0);
  assert.strictEqual(clamp(99, 0, 10), 10);
})();

(function testAggregates() {
  const list = [1, 2, 3, 4];
  assert.strictEqual(sum(list), 10);
  assert.strictEqual(average(list), 2.5);
})();

(function testPctDiff() {
  const d = pctDiff(100, 110);
  assert(Math.abs(d - 10) < 1e-9);
})();

(function testBpsPct() {
  const pct = bpsToPct(150);
  assert.strictEqual(pct, 1.5);
  const bps = pctToBps(1.5);
  assert.strictEqual(bps, 150);
})();
