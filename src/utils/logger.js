const LEVELS = ['debug', 'info', 'warn', 'error'];

function shouldLog(level, current) {
  return LEVELS.indexOf(level) >= LEVELS.indexOf(current);
}

const CURRENT = process.env.QUANTORA_LOG_LEVEL || 'info';

export const logger = {
  debug(...args) {
    if (shouldLog('debug', CURRENT)) console.debug('[quantora]', ...args);
  },
  info(...args) {
    if (shouldLog('info', CURRENT)) console.info('[quantora]', ...args);
  },
  warn(...args) {
    if (shouldLog('warn', CURRENT)) console.warn('[quantora]', ...args);
  },
  error(...args) {
    if (shouldLog('error', CURRENT)) console.error('[quantora]', ...args);
  }
};
