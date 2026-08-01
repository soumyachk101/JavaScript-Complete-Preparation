/* =============================================================
   13-Async-Promises / 08-practice-async / Q24
   ============================================================= */

// ---- QUESTION ----
// How do retry, timeout and caching combine into one small utility that makes
// a flaky, slow, repeatedly-called operation reliable and cheap to reuse?

// ---- EXPLANATION ----
// The three ideas stack cleanly: caching wraps the outermost call so a
// repeated key skips work entirely; underneath a cache miss, retry gives a
// failing attempt another chance; and underneath each attempt, timeout stops
// any single try from hanging forever. Because the cache stores the promise
// returned by the retry-plus-timeout logic, a second call for the same key
// reuses the exact same in-flight or settled work instead of repeating it.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => setTimeout(() => reject(new Error(errorMessage)), milliseconds));
}

function withTimeout(taskPromise, timeoutMs, timeoutMessage) {
  let timerId;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error(timeoutMessage)), timeoutMs);
  });
  return Promise.race([taskPromise, timeoutPromise]).finally(() => clearTimeout(timerId));
}

async function withRetry(operation, maxAttempts) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (caughtError) {
      lastError = caughtError;
      console.log("  retry: attempt " + attempt + " failed:", caughtError.message);
    }
  }
  throw lastError;
}

function withCache(fetcher) {
  const cache = new Map();
  return function getCached(key) {
    if (cache.has(key)) {
      console.log("  cache: hit for", key);
      return cache.get(key);
    }
    console.log("  cache: miss for", key);
    const resultPromise = fetcher(key);
    cache.set(key, resultPromise);
    return resultPromise;
  };
}

function createResilientFetcher(rawFetcher, options) {
  return withCache((key) =>
    withRetry(() => withTimeout(rawFetcher(key), options.timeoutMs, "request timed out"), options.retries)
  );
}

let callCount = 0;
function unreliableFetch(key) {
  callCount += 1;
  if (callCount === 1) {
    return failAfter(5, "transient failure");
  }
  return delay(5, "data for " + key);
}

async function main() {
  const resilientFetch = createResilientFetcher(unreliableFetch, { retries: 3, timeoutMs: 100 });

  console.log("call 1:");
  const firstResult = await resilientFetch("resource-A");
  console.log("  result:", firstResult);

  console.log("call 2 (same key):");
  const secondResult = await resilientFetch("resource-A");
  console.log("  result:", secondResult);

  console.log("underlying fetch attempts:", callCount);
}

main();

// ---- OUTPUT ----
// call 1:
//   cache: miss for resource-A
//   retry: attempt 1 failed: transient failure
//   result: data for resource-A
// call 2 (same key):
//   cache: hit for resource-A
//   result: data for resource-A
// underlying fetch attempts: 2

// ---- ANSWER ----
// Cache the promise produced by retry-wrapped, timeout-wrapped calls: a miss
// pays for reliability once, and every later call for the same key is free.
