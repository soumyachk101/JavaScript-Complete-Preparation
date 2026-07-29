/* =============================================================
   06-Functions / 07-recursion / Q02
   ============================================================= */

// ---- QUESTION ----
// Why is a base case required, and what happens when the recursion steps right past it?

// ---- EXPLANATION ----
// Without a base case, or if the base case is missed, recursion becomes infinite.
// Here we're decreasing by 2; starting from an even number reaches exactly 0.
// But starting from an odd number skips past 0 and goes to -1, -3, and so on.
// WHY: the base case condition must match the step of the recursion.
// Common bug: writing `=== 0` and drifting into negatives; writing `<= 0` would have been safe.

// ---- CODE ----
function reachZero(currentValue, safetySteps) {
  if (currentValue === 0) {
    console.log("base case hit at 0");
    return;
  }
  if (safetySteps === 0) {
    console.log("safety stop! base case never hit, currentValue = " + currentValue);
    return;
  }
  console.log("currentValue = " + currentValue);
  reachZero(currentValue - 2, safetySteps - 1);
}

console.log("--- start from 6 (even, base case works) ---");
reachZero(6, 10);
console.log("--- start from 5 (odd, base case skipped) ---");
reachZero(5, 4);

// ---- OUTPUT ----
// --- start from 6 (even, base case works) ---
// currentValue = 6
// currentValue = 4
// currentValue = 2
// base case hit at 0
// --- start from 5 (odd, base case skipped) ---
// currentValue = 5
// currentValue = 3
// currentValue = 1
// currentValue = -1
// safety stop! base case never hit, currentValue = -3

// ---- ANSWER ----
// The base case stops recursion, and it must match the step direction.
// Writing `<= 0` instead of `=== 0` would keep an odd start safe too.
