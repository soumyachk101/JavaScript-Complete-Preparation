/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between Promise.reject(error) and throw error inside
// an async function?

// ---- EXPLANATION ----
// Inside an async function both produce a rejected promise with the same
// reason, so the caller cannot tell them apart. throw is usually clearer
// because it also stops the rest of the function body immediately.
// return Promise.reject(error) only stops the function because of the return.
// The real trap is a bare Promise.reject(...) that is neither returned nor
// awaited: the function keeps going and the rejection escapes unhandled.

// ---- CODE ----
async function throwStyle(shouldFail) {
  if (shouldFail) {
    throw new Error("throw style failure");
  }
  return "throw style ok";
}

async function rejectStyle(shouldFail) {
  if (shouldFail) {
    return Promise.reject(new Error("reject style failure"));
  }
  return "reject style ok";
}

(async function main() {
  console.log("throwStyle returns a promise:", throwStyle(false) instanceof Promise);
  console.log("rejectStyle returns a promise:", rejectStyle(false) instanceof Promise);

  try {
    await throwStyle(true);
  } catch (error) {
    console.log("caught from throwStyle:", error.message);
  }

  try {
    await rejectStyle(true);
  } catch (error) {
    console.log("caught from rejectStyle:", error.message);
  }

  console.log("caller cannot tell them apart:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Both reject the returned promise identically; throw is preferred because it
// also aborts the remaining function body on its own.
