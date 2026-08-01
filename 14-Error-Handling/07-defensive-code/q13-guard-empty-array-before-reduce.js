/* =============================================================
   14-Error-Handling / 07-defensive-code / Q13
   ============================================================= */

// ---- QUESTION ----
// What happens when you call `.reduce()` on an empty array without an initial
// value, and how do you guard against it?

// ---- EXPLANATION ----
// `[].reduce((accumulator, item) => accumulator + item)` throws a TypeError -
// "Reduce of empty array with no initial value" - because reduce has nothing
// to use as the starting accumulator.
// Giving reduce an explicit initial value (`.reduce(fn, 0)`) avoids the crash,
// but only produces a MEANINGFUL result if you also decide what an empty
// input should mean for your specific calculation (zero total items, no
// average, and so on).
// The trap: an initial value silences the crash but can hide a real bug -
// always ask whether "empty input" should even be allowed at this call site.

// ---- CODE ----
function sumOrderTotals(orderTotals) {
  if (orderTotals.length === 0) {
    throw new Error("sumOrderTotals: orderTotals must not be empty");
  }
  return orderTotals.reduce((sum, total) => sum + total, 0);
}

console.log("sum:", sumOrderTotals([20, 30, 50]));

try {
  [].reduce((sum, total) => sum + total); // no initial value, no guard: crashes
} catch (error) {
  console.log("unguarded reduce threw:", error.message);
}

try {
  sumOrderTotals([]);
} catch (error) {
  console.log("guarded and rejected clearly:", error.message);
}

// ---- OUTPUT ----
// sum: 100
// unguarded reduce threw: Reduce of empty array with no initial value
// guarded and rejected clearly: sumOrderTotals: orderTotals must not be empty

// ---- ANSWER ----
// reduce on an empty array with no initial value throws; guard for the empty
// case explicitly rather than relying on reduce's own crash message.
