/* =============================================================
   06-Functions / 07-recursion / Q17
   ============================================================= */

// ---- QUESTION ----
// Recursion and a loop give the same answer, so what does recursion actually cost?

// ---- EXPLANATION ----
// A loop reuses one stack frame, so its memory usage stays flat no matter how big n gets.
// Recursion pushes a new frame for every call, so memory grows with the depth of the recursion.
// That is why a loop can count to a million but plain recursion cannot - the stack runs out first.
// WHY: choose recursion when the data itself is nested (trees, folders), choose a loop for flat ranges.
// Common trap: assuming JavaScript optimises tail calls away - V8 does not, so the frames really pile up.

// ---- CODE ----
function sumRecursively(upperBound) {
  if (upperBound === 0) {
    return 0;
  }
  return upperBound + sumRecursively(upperBound - 1);
}

function sumIteratively(upperBound) {
  let runningTotal = 0;
  for (let currentValue = 1; currentValue <= upperBound; currentValue++) {
    runningTotal += currentValue;
  }
  return runningTotal;
}

const smallLimit = 1000;
console.log("recursive sum of 1.." + smallLimit + " =", sumRecursively(smallLimit));
console.log("iterative sum of 1.." + smallLimit + " =", sumIteratively(smallLimit));
console.log("same answer ->", sumRecursively(smallLimit) === sumIteratively(smallLimit));

const bigLimit = 200000;
console.log("iterative handles " + bigLimit + " fine =", sumIteratively(bigLimit));

try {
  sumRecursively(bigLimit);
  console.log("recursion also handled " + bigLimit);
} catch (caughtError) {
  console.log("recursion at " + bigLimit + " failed ->", caughtError.constructor.name);
}

// ---- OUTPUT ----
// recursive sum of 1..1000 = 500500
// iterative sum of 1..1000 = 500500
// same answer -> true
// iterative handles 200000 fine = 20000100000
// recursion at 200000 failed -> RangeError

// ---- ANSWER ----
// A loop uses one stack frame, recursion uses one per call, so recursion costs memory proportional to depth.
// Same answer, but only the loop survives very large inputs.
