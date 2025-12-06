import { scanVenues } from './scanner.js';

export function sortRoutes(routes) {
  return [...routes].sort((a, b) => b.outAmountUi - a.outAmountUi);
}

export function getBestFromList(routes) {
  if (!routes || routes.length === 0) return null;
  return sortRoutes(routes)[0];
}

export async function getBestRoute(params) {
  const routes = await scanVenues(params);
  return getBestFromList(routes);
}
