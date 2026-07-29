/* =============================================================
   05-Loops / 06-nested-loops / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you flatten a 2D array with nested loops, and how does that compare to
// the built-in .flat() method?

// ---- EXPLANATION ----
// Flattening means copying every value out of the inner arrays into one single
// flat list, which a nested loop does naturally: outer over rows, inner over items.
// The built-in .flat() does exactly the same job in one call, and .flat(depth)
// can go deeper than one level when the arrays are nested further down.
// Writing the loop version is worth understanding because it shows the work
// .flat() performs, but in real code the one-line method is the better choice.

// ---- CODE ----
const scoreMatrix = [
  [10, 20],
  [30, 40, 50],
  [60],
];

const manuallyFlattened = [];
for (const currentRow of scoreMatrix) {
  for (const currentScore of currentRow) {
    manuallyFlattened.push(currentScore);
  }
}

const builtInFlattened = scoreMatrix.flat();

console.log("manual loop:", manuallyFlattened.join(", "));
console.log("using flat():", builtInFlattened.join(", "));
console.log("same result:", manuallyFlattened.join(",") === builtInFlattened.join(","));

// ---- OUTPUT ----
// manual loop: 10, 20, 30, 40, 50, 60
// using flat(): 10, 20, 30, 40, 50, 60
// same result: true

// ---- ANSWER ----
// A nested loop pushing each inner item into one list flattens the array, and
// .flat() produces the identical result in a single call.
