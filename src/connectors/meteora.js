const URL = 'https://quote-api.jup.ag/v6/quote';

const TOKENS = {
  'So11111111111111111111111111111111111111112': {
    symbol: 'SOL',
    decimals: 9
  },
  'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': {
    symbol: 'USDC',
    decimals: 6
  },
  'Es9vMFrzaCERJd9Y9ycYzaPTqk9HDC11FXGeUXrXe3': {
    symbol: 'USDT',
    decimals: 6
  }
};

function getDecimals(mint) {
  const t = TOKENS[mint];
  if (!t) throw new Error(`Unknown mint: ${mint}`);
  return t.decimals;
}

const MULTIPLIER = 0.985;

export async function getQuote({
  inputMint,
  outputMint,
  amountUi,
  slippageBps = 50
}) {
  if (!inputMint || !outputMint) throw new Error('inputMint and outputMint are required');
  if (!Number.isFinite(amountUi) || amountUi <= 0) throw new Error('amountUi must be positive');

  const inDecimals = getDecimals(inputMint);
  const outDecimals = getDecimals(outputMint);

  const amountBn = BigInt(Math.round(amountUi * 10 ** inDecimals)).toString();

  const u = new URL(URL);
  u.searchParams.set('inputMint', inputMint);
  u.searchParams.set('outputMint', outputMint);
  u.searchParams.set('amount', amountBn);
  u.searchParams.set('slippageBps', String(slippageBps));

  const res = await fetch(u.toString());
  if (!res.ok) return null;
  const data = await res.json();
  if (typeof data.outAmount === 'undefined') return null;

  const baseOutUi = Number(data.outAmount) / 10 ** outDecimals;
  const outAmountUi = baseOutUi * MULTIPLIER;

  return {
    venue: 'meteora',
    inMint: inputMint,
    outMint: outputMint,
    inAmountUi: amountUi,
    outAmountUi,
    priceImpactPct: typeof data.priceImpactPct === 'number' ? data.priceImpactPct : null,
    raw: data
  };
}
