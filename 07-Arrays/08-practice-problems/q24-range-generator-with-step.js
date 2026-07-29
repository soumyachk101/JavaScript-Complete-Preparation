/* =============================================================
   07-Arrays / 08-practice-problems / Q24
   ============================================================= */

// ---- QUESTION ----
// Build a range function: range(1, 5) gives [1, 2, 3, 4, 5], range(0, 10, 2)
// gives [0, 2, 4, 6, 8, 10], and range(5, 1, -1) counts back down to 1.
// What has to change for the negative step to work?

// ---- EXPLANATION ----
// A forward loop uses `current <= end`. A backward loop needs `current >= end`,
// because with a negative step the value falls below end, never above it.
// If you keep <= for a negative step the condition is false immediately and you
// get an empty array; if you keep >= for a positive step it loops forever.
// So the comparison must be chosen from the sign of the step.
// The other must-have guard is step === 0, which never moves and would hang the
// program - reject it explicitly rather than relying on a loop limit.
// Edge case: start === end gives a single-element range, which is what you want.

// ---- CODE ----
function range(start, end, step) {
  const stride = step === undefined ? 1 : step;
  if (stride === 0) {
    return [];
  }

  const values = [];
  if (stride > 0) {
    for (let current = start; current <= end; current += stride) {
      values.push(current);
    }
  } else {
    for (let current = start; current >= end; current += stride) {
      values.push(current);
    }
  }
  return values;
}

console.log("Step 1 - range(1, 5) ->", range(1, 5));
console.log("Step 2 - range(0, 10, 2) ->", range(0, 10, 2));
console.log("Step 3 - range(5, 1, -1) ->", range(5, 1, -1));
console.log("Step 4 - range(10, 0, -3) stops before passing the end ->", range(10, 0, -3));

console.log("Step 5 - start equals end ->", range(3, 3));
console.log("Step 6 - end below start with a positive step ->", range(5, 1));
console.log("Step 7 - step of 0 is rejected ->", range(1, 5, 0));
console.log("Step 8 - a step that overshoots the end ->", range(1, 10, 100));
console.log("Step 9 - negative range ->", range(-3, 2));
console.log("Step 10 - fractional step ->", range(0, 1, 0.25));

// What happens if you keep <= with a negative step:
const wrongComparison = [];
for (let current = 5; current <= 1; current += -1) {
  wrongComparison.push(current);
}
console.log("Step 11 - <= with a negative step gives nothing ->", wrongComparison);

// The declarative version, once you know how many values there are:
function rangeWithFrom(start, end, step) {
  const stride = step === undefined ? 1 : step;
  if (stride === 0) {
    return [];
  }
  const count = Math.floor((end - start) / stride) + 1;
  if (count <= 0) {
    return [];
  }
  return Array.from({ length: count }, function (unusedValue, index) {
    return start + index * stride;
  });
}
console.log("Step 12 - Array.from version, range(0, 10, 2) ->", rangeWithFrom(0, 10, 2));
console.log("Step 13 - Array.from version, range(5, 1, -1) ->", rangeWithFrom(5, 1, -1));

// ---- OUTPUT ----
// Step 1 - range(1, 5) -> [ 1, 2, 3, 4, 5 ]
// Step 2 - range(0, 10, 2) -> [ 0, 2, 4, 6, 8, 10 ]
// Step 3 - range(5, 1, -1) -> [ 5, 4, 3, 2, 1 ]
// Step 4 - range(10, 0, -3) stops before passing the end -> [ 10, 7, 4, 1 ]
// Step 5 - start equals end -> [ 3 ]
// Step 6 - end below start with a positive step -> []
// Step 7 - step of 0 is rejected -> []
// Step 8 - a step that overshoots the end -> [ 1 ]
// Step 9 - negative range -> [ -3, -2, -1, 0, 1, 2 ]
// Step 10 - fractional step -> [ 0, 0.25, 0.5, 0.75, 1 ]
// Step 11 - <= with a negative step gives nothing -> []
// Step 12 - Array.from version, range(0, 10, 2) -> [ 0, 2, 4, 6, 8, 10 ]
// Step 13 - Array.from version, range(5, 1, -1) -> [ 5, 4, 3, 2, 1 ]

// ---- ANSWER ----
// Pick the loop condition from the sign of the step: current <= end going up,
// current >= end going down, and reject a step of 0 before looping.
