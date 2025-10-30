/**
 * Simple in-memory cache implementation with TTL
 */
class Cache {
  constructor() {
    this.store = new Map();
    this.ttl = 2 * 60 * 60 * 1000; // 2 hours in milliseconds
  }

  /**
   * Generate cache key from customer ID
   */
  generateKey(customerId) {
    return `orders:${customerId}`;
  }

  /**
   * Get value from cache
   */
  get(key) {
    const item = this.store.get(key);

    if (!item) {
      return null;
    }

    // Check if item has expired
    if (Date.now() > item.expiry) {
      this.store.delete(key);
      return null;
    }

    return item.value;
  }

  /**
   * Set value in cache with TTL
   */
  set(key, value) {
    const expiry = Date.now() + this.ttl;
    this.store.set(key, { value, expiry });
  }

  /**
   * Delete specific key from cache
   */
  delete(key) {
    this.store.delete(key);
  }

  /**
   * Clear all cache
   */
  clear() {
    this.store.clear();
  }

  /**
   * Get cache statistics
   */
  getStats() {
    return {
      size: this.store.size,
      ttl: this.ttl / 1000 / 60, // TTL in minutes
    };
  }

  /**
   * Clean up expired entries (can be called periodically)
   */
  cleanup() {
    const now = Date.now();
    let cleaned = 0;

    for (const [key, item] of this.store.entries()) {
      if (now > item.expiry) {
        this.store.delete(key);
        cleaned++;
      }
    }

    return cleaned;
  }
}

// Create singleton instance
const cache = new Cache();

// Run cleanup every hour
setInterval(() => {
  const cleaned = cache.cleanup();
  if (cleaned > 0) {
    console.log(`Cache cleanup: removed ${cleaned} expired entries`);
  }
}, 60 * 60 * 1000); // 1 hour

module.exports = cache;
