/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q17
   ============================================================= */

// ---- QUESTION ----
// What is the difference between returning a fallback from .catch and
// rethrowing the error?

// ---- EXPLANATION ----
// Returning a value marks the failure as handled: the next .then runs with
// that value and the caller never learns anything went wrong.
// Rethrowing (or returning Promise.reject) keeps the chain on the error track
// so an outer handler can log or report the failure.
// The trap is a "logging only" catch that forgets to rethrow - it silently
// turns a real failure into a successful chain resolved with undefined.

// ---- CODE ----
function runWithFallback() {
  return Promise.reject(new Error("configuration file missing"))
    .catch((caughtError) => {
      console.log("[fallback] catch saw:", caughtError.message);
      return { source: "defaults" };
    })
    .then((loadedConfig) => {
      console.log("[fallback] chain continued with:", JSON.stringify(loadedConfig));
    });
}

function runWithRethrow() {
  return Promise.reject(new Error("configuration file missing"))
    .catch((caughtError) => {
      console.log("[rethrow] catch logged:", caughtError.message);
      throw caughtError;
    })
    .then(() => {
      console.log("[rethrow] this step is skipped");
    })
    .catch((caughtError) => {
      console.log("[rethrow] outer catch still sees:", caughtError.message);
    });
}

function runWithSilentCatch() {
  return Promise.reject(new Error("configuration file missing"))
    .catch((caughtError) => {
      console.log("[silent] catch only logged:", caughtError.message);
    })
    .then((receivedValue) => {
      console.log("[silent] chain looks successful, value is:", receivedValue);
    });
}

(async function main() {
  await runWithFallback();
  console.log("----");
  await runWithRethrow();
  console.log("----");
  await runWithSilentCatch();
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// [fallback] catch saw: configuration file missing
// [fallback] chain continued with: {"source":"defaults"}
// ----
// [rethrow] catch logged: configuration file missing
// [rethrow] outer catch still sees: configuration file missing
// ----
// [silent] catch only logged: configuration file missing
// [silent] chain looks successful, value is: undefined

// ---- ANSWER ----
// Returning from .catch resumes the success track with that value, while
// rethrowing keeps the chain rejected so outer handlers still see the error.
