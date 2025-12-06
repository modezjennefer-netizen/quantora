import Quantora from '../src/index.js';

const params = {
  inputMint: 'So11111111111111111111111111111111111111112', // SOL
  outputMint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // USDC
  amountUi: 1,
  slippageBps: 50
};

async function main() {
  console.log('Quantora — basic example');
  console.log('Pair:', 'SOL → USDC');
  console.log('Amount:', params.amountUi, 'SOL');
  console.log('---');

  const routes = await Quantora.scanVenues(params);

  if (!routes.length) {
    console.log('No routes found.');
    return;
  }

  const best = Quantora.getBestFromList(routes);

  console.log('All venues:');
  for (const r of routes) {
    console.log(
      `  - ${r.venue}: out = ${r.outAmountUi.toFixed(6)}, impact = ${
        r.priceImpactPct == null ? 'n/a' : r.priceImpactPct.toFixed(3) + '%'
      }`
    );
  }

  console.log('---');
  console.log('Best route:', best.venue);
  console.log('You receive:', best.outAmountUi.toFixed(6), 'USDC (approx)');
}

main().catch(err => {
  console.error('Example failed:', err);
  process.exitCode = 1;
});
