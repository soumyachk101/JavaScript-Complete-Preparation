/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q13
   ============================================================= */

// ---- QUESTION ----
// What does a .catch placed in the middle of a chain cover, and what does it
// miss?

// ---- EXPLANATION ----
// A .catch only sees rejections produced above it in the chain; anything that
// fails after it flows past and needs another handler further down.
// After a middle .catch runs, the chain is back on the success track, so the
// links below it continue normally.
// The trap is believing one .catch anywhere protects the entire chain - its
// position decides exactly which errors it can see.

// ---- CODE ----
Promise.resolve("initial data")
  .then(() => {
    console.log("early step throws");
    throw new Error("early failure");
  })
  .catch((caughtError) => {
    console.log("middle catch handled:", caughtError.message);
    return "recovered value";
  })
  .then((receivedValue) => {
    console.log("after the middle catch the value is:", receivedValue);
    console.log("late step throws");
    throw new Error("late failure");
  })
  .then(() => {
    console.log("this step is skipped");
  })
  .catch((caughtError) => {
    console.log("final catch handled:", caughtError.message);
    console.log("the middle catch never saw the late failure");
  });

// ---- OUTPUT ----
// early step throws
// middle catch handled: early failure
// after the middle catch the value is: recovered value
// late step throws
// final catch handled: late failure
// the middle catch never saw the late failure

// ---- ANSWER ----
// A middle .catch handles only the errors above it and then puts the chain
// back on the success track; later failures need a further .catch.
