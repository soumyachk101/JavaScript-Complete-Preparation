/* =============================================================
   05-Loops / 01-for-loop / Q03
   ============================================================= */

// ---- QUESTION ----
// In what exact order do the parts of a for loop execute?

// ---- EXPLANATION ----
// The order is:
//   1) init (once)
//   2) condition check
//   3) body
//   4) update
//   5) condition check again ... repeats until the condition becomes false
// See it for yourself with the console.log calls below.

// ---- CODE ----
console.log("Before the loop");

for (let position = 1; console.log("  condition check, position =", position) || position <= 2; position++) {
  console.log("    body running, position =", position);
}

console.log("After the loop");

// ---- OUTPUT ----
// Before the loop
//   condition check, position = 1
//     body running, position = 1
//   condition check, position = 2
//     body running, position = 2
//   condition check, position = 3
// After the loop

// ---- ANSWER ----
// init -> condition -> body -> update -> condition -> body ... -> condition false.
