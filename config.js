const env = (name, def) => process.env[name] ?? def;

export const CONFIG = {
  jupiterQuoteUrl: env('JUPITER_QUOTE_URL', 'https://quote-api.jup.ag/v6/quote'),
  logLevel: env('QUANTORA_LOG_LEVEL', 'info')
};
