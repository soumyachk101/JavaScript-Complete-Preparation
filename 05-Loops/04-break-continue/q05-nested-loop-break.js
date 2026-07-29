/* =============================================================
   05-Loops / 04-break-continue / Q05
   ============================================================= */

// ---- QUESTION ----
// In a nested loop, which loop does `break` stop?

// ---- EXPLANATION ----
// Only the loop that break is written INSIDE stops. The outer loop keeps running.
// See below — the inner loop stops early every time, but the outer loop
// still runs all 3 times.

// ---- CODE ----
for (let outerIndex = 0; outerIndex < 3; outerIndex++) {
  console.log("outer round:", outerIndex);

  for (let innerIndex = 0; innerIndex < 5; innerIndex++) {
    if (innerIndex === 2) {
      console.log("  inner break at", innerIndex);
      break;
    }
    console.log("  inner:", innerIndex);
  }
}

// ---- OUTPUT ----
// outer round: 0
//   inner: 0
//   inner: 1
//   inner break at 2
// outer round: 1
//   inner: 0
//   inner: 1
//   inner break at 2
// outer round: 2
//   inner: 0
//   inner: 1
//   inner break at 2

// ---- ANSWER ----
// break only stops its own (nearest) loop.
