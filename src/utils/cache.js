const store = new Map();

export function getCache(key) {
  const item = store.get(key);
  if (!item) return null;
  if (Date.now() > item.expireAt) {
    store.delete(key);
    return null;
  }
  return item.value;
}

export function setCache(key, value, ttlMs) {
  store.set(key, {
    value,
    expireAt: Date.now() + ttlMs
  });
}
