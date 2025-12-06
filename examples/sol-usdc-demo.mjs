import Quantora from '../src/index.js';

const AMOUNT_DEFAULT = 0.5;

function parseAmountArg() {
  const arg = process.argv[2];
  if (!arg) return AMOUNT_DEFAULT;
  const num = Number(arg);
  if (!Number.isFinite(num) || num <= 0) return AMOUNT_DEFAULT;
  return num;
}

async function main() {
  const amount = parseAmountArg();

  const params = {
    inputMint: 'So11111111111111111111111111111111111111112', // SOL
    outputMint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // USDC
    amountUi: amount,
    slippageBps: 50
  };

  console.log('Quantora — SOL → USDC demo');
  console.log('Amount:', amount, 'SOL');
  console.log('---');

  const routes = await Quantora.scanVenues(params);
  if (!routes.length) {
    console.log('No routes found.');
    return;
  }

  const best = Quantora.getBestFromList(routes);

  console.log('Venues:');
  for (const r of routes) {
    console.log(
      `${r.venue}: ${r.outAmountUi.toFixed(6)} USDC (impact ${
        r.priceImpactPct == null ? 'n/a' : r.priceImpactPct.toFixed(3) + '%'
      })`
    );
  }

  console.log('---');
  console.log('Best route:', best.venue);
  console.log('Best out:', best.outAmountUi.toFixed(6), 'USDC');
  console.log('---');
  console.log('Run with custom amount:');
  console.log('  node examples/sol-usdc-demo.mjs 1.23');
}

main().catch(err => {
  console.error('Example failed:', err);
  process.exitCode = 1;
});
