// A tiny in-memory cache with per-entry expiry. Everything is lost when the
// container restarts, which only costs a few Celina credits to refill.

export class TtlCache {
  #entries = new Map();

  constructor({ maxEntries = 5000 } = {}) {
    this.maxEntries = maxEntries;
  }

  get(key) {
    const entry = this.#entries.get(key);
    if (!entry) return undefined;
    if (entry.expires <= Date.now()) {
      this.#entries.delete(key);
      return undefined;
    }
    return entry.value;
  }

  /** ttlMs: milliseconds, or Infinity to keep until restart. 0 or less skips caching. */
  set(key, value, ttlMs) {
    if (!(ttlMs > 0)) return;
    this.#entries.delete(key);
    if (this.#entries.size >= this.maxEntries) {
      // Evict the oldest insertion. Good enough for a demo-sized cache.
      this.#entries.delete(this.#entries.keys().next().value);
    }
    this.#entries.set(key, { value, expires: Date.now() + ttlMs });
  }

  get size() {
    return this.#entries.size;
  }

  clear() {
    this.#entries.clear();
  }
}
