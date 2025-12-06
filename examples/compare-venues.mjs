import Quantora, { scanVenues, sortRoutes } from '../src/index.js';

const params = {
  inputMint: 'So11111111111111111111111111111111111111112', // SOL
  outputMint: 'Es9vMFrzaCERJd9Y9ycYzaPTqk9HDC11FXGeUXrXe3', // USDT
  amountUi: 2,
  slippageBps: 75
};

function pad(str, len) {
  str = String(str);
  if (str.length >= len) return str;
  return str + ' '.repeat(len - str.length);
}

async function main() {
  console.log('Quantora — compare venues');
  console.log('Pair: SOL → USDT');
  console.log('Amount:', params.amountUi, 'SOL');
  console.log('Using connectors from Quantora SDK');
  console.log('---');

  const routes = await scanVenues(params);
  if (!routes.length) {
    console.log('No routes found.');
    return;
  }

  const sorted = sortRoutes(routes);
  const best = sorted[0];

  const header =
    pad('VENUE', 10) +
    pad('OUT', 16) +
    pad('PRICE_IMPACT', 16);

  console.log(header);
  console.log('-'.repeat(header.length));

  for (const r of sorted) {
    const row =
      pad(r.venue.toUpperCase(), 10) +
      pad(r.outAmountUi.toFixed(8), 16) +
      pad(
        r.priceImpactPct == null ? 'n/a' : r.priceImpactPct.toFixed(3) + '%',
        16
      );
    console.log(row);
  }

  console.log('---');
  console.log('Best venue:', best.venue);
  console.log('Best out:', best.outAmountUi.toFixed(8), 'USDT (approx)');
  console.log('---');
  console.log('Raw best object (debug):');
  console.dir(best, { depth: 3 });
}

main().catch(err => {
  console.error('Example failed:', err);
  process.exitCode = 1;
});
