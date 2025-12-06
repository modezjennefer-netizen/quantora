export class QuantoraError extends Error {
  constructor(code, message, meta) {
    super(message);
    this.name = 'QuantoraError';
    this.code = code;
    this.meta = meta;
  }
}

export const ERROR_CODES = {
  INVALID_PARAMS: 'INVALID_PARAMS',
  QUOTE_FAILED: 'QUOTE_FAILED'
};
