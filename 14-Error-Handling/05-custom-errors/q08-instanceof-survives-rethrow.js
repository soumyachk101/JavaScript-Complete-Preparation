/* =============================================================
   14-Error-Handling / 05-custom-errors / Q08
   ============================================================= */

// ---- QUESTION ----
// If an inner catch block rethrows an error, does the outer catch still see the
// original custom type?

// ---- EXPLANATION ----
// `throw error` rethrows the very same object - no copy is made - so its
// prototype chain, name and custom fields all survive the trip upwards.
// This is what lets a middle layer log an error, decide it cannot handle it,
// and pass it on without the top layer losing any type information.
// The trap: `throw new Error(error.message)` is NOT a rethrow. It builds a
// fresh plain Error and the custom type is gone. Rethrow the object itself.

// ---- CODE ----
class QuotaExceededError extends Error {
  constructor(message, limitPerHour) {
    super(message);
    this.name = "QuotaExceededError";
    this.limitPerHour = limitPerHour;
  }
}

function callRateLimitedApi() {
  throw new QuotaExceededError("too many requests", 100);
}

function middleLayerThatRethrows() {
  try {
    callRateLimitedApi();
  } catch (error) {
    console.log("middle layer saw:", error.name);
    throw error; // same object goes up
  }
}

function middleLayerThatReplaces() {
  try {
    callRateLimitedApi();
  } catch (error) {
    throw new Error(error.message); // type thrown away
  }
}

try {
  middleLayerThatRethrows();
} catch (error) {
  console.log("after rethrow, still QuotaExceededError?", error instanceof QuotaExceededError);
  console.log("after rethrow, limitPerHour:", error.limitPerHour);
}

try {
  middleLayerThatReplaces();
} catch (error) {
  console.log("after replace, still QuotaExceededError?", error instanceof QuotaExceededError);
  console.log("after replace, limitPerHour:", error.limitPerHour);
  console.log("after replace, name:", error.name);
}

// ---- OUTPUT ----
// middle layer saw: QuotaExceededError
// after rethrow, still QuotaExceededError? true
// after rethrow, limitPerHour: 100
// after replace, still QuotaExceededError? false
// after replace, limitPerHour: undefined
// after replace, name: Error

// ---- ANSWER ----
// `throw error` passes the identical object on, so instanceof and custom fields
// survive; wrapping the message in a new Error destroys both.
