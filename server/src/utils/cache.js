const store = new Map();

const DEFAULT_TTL_MS = 5 * 60 * 1000; // 5 menit

export const memoryCache = {
  get(key) {
    const entry = store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      store.delete(key);
      return null;
    }
    return entry.value;
  },

  set(key, value, ttlMs = DEFAULT_TTL_MS) {
    store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs,
    });
  },

  del(key) {
    store.delete(key);
  },

  clear() {
    store.clear();
  },
};
