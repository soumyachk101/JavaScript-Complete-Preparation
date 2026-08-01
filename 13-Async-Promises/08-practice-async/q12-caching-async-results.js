/* =============================================================
   13-Async-Promises / 08-practice-async / Q12
   ============================================================= */

// ---- QUESTION ----
// If the same async lookup is requested twice with the same key, how do you
// avoid doing the expensive work again the second time?

// ---- EXPLANATION ----
// A Map keyed by the lookup argument stores the promise itself, not just the
// resolved value. Storing the promise (rather than waiting for it and storing
// the value) means even a second call that arrives before the first one
// finishes reuses the same in-flight promise instead of starting a duplicate
// fetch. The trap is caching only after awaiting, which still lets concurrent
// callers race past the empty cache and trigger duplicate work.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function createAsyncCache(fetcher) {
  const cache = new Map();
  return function getCached(key) {
    if (cache.has(key)) {
      console.log("cache hit for", key);
      return cache.get(key);
    }
    console.log("cache miss for", key, "- fetching");
    const resultPromise = fetcher(key);
    cache.set(key, resultPromise);
    return resultPromise;
  };
}

let fetchCount = 0;
function fetchUserProfile(userId) {
  fetchCount += 1;
  return delay(20, "profile-" + userId);
}

async function main() {
  const getUserProfile = createAsyncCache(fetchUserProfile);

  const firstCallResult = await getUserProfile(7);
  console.log("first call result :", firstCallResult);

  const secondCallResult = await getUserProfile(7);
  console.log("second call result:", secondCallResult);

  console.log("underlying fetch ran exactly once:", fetchCount === 1);
}

main();

// ---- OUTPUT ----
// cache miss for 7 - fetching
// first call result : profile-7
// cache hit for 7
// second call result: profile-7
// underlying fetch ran exactly once: true

// ---- ANSWER ----
// Cache the promise (not just the resolved value) in a Map keyed by the
// argument, so repeated calls with the same key reuse the same work.
