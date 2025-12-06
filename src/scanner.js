import { getQuote as getJupiterQuote } from './connectors/jupiter.js';
import { getQuote as getOrcaQuote } from './connectors/orca.js';
import { getQuote as getRaydiumQuote } from './connectors/raydium.js';
import { getQuote as getMeteoraQuote } from './connectors/meteora.js';

const DEFAULT_CONNECTORS = [
  { id: 'jupiter', fn: getJupiterQuote },
  { id: 'orca', fn: getOrcaQuote },
  { id: 'raydium', fn: getRaydiumQuote },
  { id: 'meteora', fn: getMeteoraQuote }
];

export async function scanVenues({
  inputMint,
  outputMint,
  amountUi,
  slippageBps = 50,
  connectors = DEFAULT_CONNECTORS
}) {
  const params = { inputMint, outputMint, amountUi, slippageBps };

  const tasks = connectors.map(async c => {
    try {
      const quote = await c.fn(params);
      if (!quote) return null;
      return { ...quote, connectorId: c.id };
    } catch {
      return null;
    }
  });

  const results = await Promise.all(tasks);
  return results.filter(Boolean);
}
