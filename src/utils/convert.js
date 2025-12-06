import { toBigIntAmount, fromBigIntAmount, roundTo } from './math.js';

export function uiToBase(amountUi, decimals) {
  return toBigIntAmount(amountUi, decimals);
}

export function baseToUi(amountBn, decimals) {
  return fromBigIntAmount(amountBn, decimals);
}

export function uiToUsd(amountUi, priceUsd) {
  if (!Number.isFinite(amountUi) || !Number.isFinite(priceUsd)) return 0;
  return roundTo(amountUi * priceUsd, 4);
}

export function usdToUi(usdAmount, priceUsd) {
  if (!Number.isFinite(usdAmount) || !Number.isFinite(priceUsd) || priceUsd === 0) return 0;
  return roundTo(usdAmount / priceUsd, 8);
}

export function bpsToPct(bps) {
  if (!Number.isFinite(bps)) return 0;
  return bps / 100;
}

export function pctToBps(pct) {
  if (!Number.isFinite(pct)) return 0;
  return Math.round(pct * 100);
}
