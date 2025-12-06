export function toBigIntAmount(amountUi, decimals) {
  if (!Number.isFinite(amountUi)) throw new Error('amountUi must be number');
  if (!Number.isInteger(decimals) || decimals < 0) throw new Error('decimals must be non-negative integer');
  const factor = 10 ** decimals;
  return BigInt(Math.round(amountUi * factor));
}

export function fromBigIntAmount(amountBn, decimals) {
  if (typeof amountBn !== 'bigint') throw new Error('amountBn must be bigint');
  if (!Number.isInteger(decimals) || decimals < 0) throw new Error('decimals must be non-negative integer');
  const factor = 10 ** decimals;
  return Number(amountBn) / factor;
}

export function roundTo(value, digits = 6) {
  if (!Number.isFinite(value)) return 0;
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}

export function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function sum(list) {
  return list.reduce((acc, x) => acc + x, 0);
}

export function average(list) {
  if (!list.length) return 0;
  return sum(list) / list.length;
}

export function pctDiff(a, b) {
  if (!Number.isFinite(a) || a === 0) return 0;
  return ((b - a) / a) * 100;
}
