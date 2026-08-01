/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q17
   ============================================================= */

// ---- QUESTION ----
// You have several ways to get the same data (a cache, a primary API, a
// backup API) - how do you try them in order and only fail once ALL of them
// have failed?

// ---- EXPLANATION ----
// A fallback chain tries each source in turn inside its own try/catch: on
// success it returns immediately, on failure it logs and moves on to the
// next source in the list.
// Only when every single source has been tried and failed does the chain
// throw - and that final error should summarise what every source reported,
// not just the last one, so the real cause is not lost.
// The trap: catching broadly and moving to the next source is only safe if
// each source's failure is genuinely recoverable by trying another one - a
// business-rule failure (like "invalid request") would fail identically at
// every source and just waste time.

// ---- CODE ----
function tryFallbackChain(sources) {
  const failures = [];
  for (const source of sources) {
    try {
      return source.fetch();
    } catch (error) {
      failures.push(`${source.name}: ${error.message}`);
      console.log(`fallback: ${source.name} failed, trying next source`);
    }
  }
  throw new Error(`all sources failed - ${failures.join(" | ")}`);
}

const cache = { name: "cache", fetch: () => { throw new Error("cache miss"); } };
const primaryApi = { name: "primaryApi", fetch: () => { throw new Error("503 unavailable"); } };
const backupApi = { name: "backupApi", fetch: () => "data from backup" };
const brokenBackupApi = { name: "backupApi", fetch: () => { throw new Error("timeout"); } };

console.log("result:", tryFallbackChain([cache, primaryApi, backupApi]));

try {
  tryFallbackChain([cache, primaryApi, brokenBackupApi]);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// fallback: cache failed, trying next source
// fallback: primaryApi failed, trying next source
// result: data from backup
// fallback: cache failed, trying next source
// fallback: primaryApi failed, trying next source
// fallback: backupApi failed, trying next source
// caught: all sources failed - cache: cache miss | primaryApi: 503 unavailable | backupApi: timeout

// ---- ANSWER ----
// Try each source in its own try/catch, return on the first success, and
// throw a combined error listing every failure only once all sources are exhausted.
