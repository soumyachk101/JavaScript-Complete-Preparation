/* =============================================================
   13-Async-Promises / 08-practice-async / Q19
   ============================================================= */

// ---- QUESTION ----
// If fetching a "nice to have" piece of data fails, how do you keep the rest
// of the program running with a sensible default instead of crashing?

// ---- EXPLANATION ----
// A `.catch` (or a try/catch around an `await`) placed right next to the risky
// call can return a fallback value instead of letting the rejection propagate.
// The caller then always receives a usable value, and never needs to know
// whether it came from the real source or from the fallback. This only
// belongs on genuinely optional data - failures that must stop the operation
// should still be allowed to reject.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => setTimeout(() => reject(new Error(errorMessage)), milliseconds));
}

function fetchRecommendedProducts() {
  return failAfter(20, "recommendations service is down");
}

async function loadRecommendationsWithFallback() {
  return fetchRecommendedProducts().catch((caughtError) => {
    console.log("recommendations failed, using fallback:", caughtError.message);
    return [];
  });
}

async function main() {
  const recommendations = await loadRecommendationsWithFallback();
  console.log("recommendations to show:", JSON.stringify(recommendations));
  console.log("page still renders with an empty list instead of crashing");
}

main();

// ---- OUTPUT ----
// recommendations failed, using fallback: recommendations service is down
// recommendations to show: []
// page still renders with an empty list instead of crashing

// ---- ANSWER ----
// Catch the failure right where it happens and return a default value, so a
// non-critical rejection degrades gracefully instead of breaking the caller.
