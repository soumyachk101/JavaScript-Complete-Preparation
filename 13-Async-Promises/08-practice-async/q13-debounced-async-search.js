/* =============================================================
   13-Async-Promises / 08-practice-async / Q13
   ============================================================= */

// ---- QUESTION ----
// While a user is still typing into a search box, how do you avoid firing an
// async search request for every single keystroke?

// ---- EXPLANATION ----
// Debouncing resets a timer on every call and only actually runs the wrapped
// function once no new call has arrived for the wait period. Each call clears
// whatever timer the previous call started, so only the last keystroke in a
// burst ever survives long enough to fire. Earlier calls resolve to nothing
// useful, which is fine because the UI only cares about the latest query.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function searchUsers(query) {
  return delay(15, "results for '" + query + "'");
}

function debounceAsync(asyncFn, waitMs) {
  let timerId = null;
  return function debounced(...args) {
    return new Promise((resolve) => {
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(() => {
        resolve(asyncFn(...args));
      }, waitMs);
    });
  };
}

async function main() {
  const debouncedSearch = debounceAsync(searchUsers, 30);

  console.log("typing: a");
  debouncedSearch("a");
  console.log("typing: ap");
  debouncedSearch("ap");
  console.log("typing: app");
  const finalSearchPromise = debouncedSearch("app");

  const result = await finalSearchPromise;
  console.log("search fired once, result:", result);
}

main();

// ---- OUTPUT ----
// typing: a
// typing: ap
// typing: app
// search fired once, result: results for 'app'

// ---- ANSWER ----
// Debouncing clears the previous timer on every call, so only the last call
// in a rapid burst survives to actually run the async work.
