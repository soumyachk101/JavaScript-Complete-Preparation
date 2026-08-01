/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q20
   ============================================================= */

// ---- QUESTION ----
// Given several rejecting promises and one resolving one, how does
// `Promise.any()` pick a result, and what happens when EVERY promise
// rejects?

// ---- EXPLANATION ----
// `Promise.any()` resolves as soon as the FIRST promise fulfills, ignoring
// rejections from the others entirely - the opposite priority of
// `Promise.all()`. If every single promise rejects, `Promise.any()` itself
// rejects, but not with a single error - it rejects with an `AggregateError`
// whose `.errors` array contains every individual rejection reason, so you
// don't lose information about what went wrong.

// ---- CODE ----
const slowFailingMirror = Promise.reject(new Error("mirror A down"));
const anotherFailingMirror = Promise.reject(new Error("mirror B down"));
const workingMirror = Promise.resolve("data from mirror C");

(async () => {
  const firstSuccess = await Promise.any([
    slowFailingMirror,
    anotherFailingMirror,
    workingMirror,
  ]);
  console.log("Promise.any resolves with first success ->", firstSuccess);

  try {
    await Promise.any([
      Promise.reject(new Error("mirror A down")),
      Promise.reject(new Error("mirror B down")),
      Promise.reject(new Error("mirror C down")),
    ]);
  } catch (error) {
    console.log("all rejected, error is AggregateError?", error instanceof AggregateError);
    console.log(
      "individual reasons ->",
      error.errors.map((individualError) => individualError.message)
    );
  }
})();

// ---- OUTPUT ----
// Promise.any resolves with first success -> data from mirror C
// all rejected, error is AggregateError? true
// individual reasons -> [ 'mirror A down', 'mirror B down', 'mirror C down' ]

// ---- ANSWER ----
// `Promise.any()` resolves with the first fulfillment and ignores earlier
// rejections; if all reject, it rejects with an AggregateError listing every reason in `.errors`.
