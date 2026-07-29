/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you sort words so that upper and lower case are treated the same,
// using toLowerCase() inside the comparator?

// ---- EXPLANATION ----
// Lowercase both strings inside the comparator, then compare the lowered copies
// with < and > and return -1, 1 or 0. The array still keeps the original casing,
// because you only lowered the values used for the decision, not the elements.
// Trap 1: you cannot subtract strings - "b" - "a" is NaN, so the comparator must
// use explicit comparisons.
// Trap 2: names that differ only in case now tie, and thanks to stable sort they
// stay in their original relative order.

// ---- CODE ----
const teamNames = ["delta", "Alpha", "charlie", "bravo", "ALPHA", "Echo"];

console.log("Step 1 - original teamNames ->", teamNames);
console.log("Step 2 - default sort() splits the cases ->", [...teamNames].sort());

const caseInsensitive = [...teamNames].sort(function (firstName, secondName) {
  const loweredFirst = firstName.toLowerCase();
  const loweredSecond = secondName.toLowerCase();
  if (loweredFirst < loweredSecond) {
    return -1;
  }
  if (loweredFirst > loweredSecond) {
    return 1;
  }
  return 0;
});

console.log("Step 3 - case-insensitive sort ->", caseInsensitive);
console.log("Step 4 - original casing is untouched ->", caseInsensitive[0], caseInsensitive[1]);
console.log("Step 5 - why subtraction fails on strings ->", "bravo" - "alpha");

// ---- OUTPUT ----
// Step 1 - original teamNames -> [ 'delta', 'Alpha', 'charlie', 'bravo', 'ALPHA', 'Echo' ]
// Step 2 - default sort() splits the cases -> [ 'ALPHA', 'Alpha', 'Echo', 'bravo', 'charlie', 'delta' ]
// Step 3 - case-insensitive sort -> [ 'Alpha', 'ALPHA', 'bravo', 'charlie', 'delta', 'Echo' ]
// Step 4 - original casing is untouched -> Alpha ALPHA
// Step 5 - why subtraction fails on strings -> NaN

// ---- ANSWER ----
// Lower both sides inside the comparator and return -1 / 1 / 0; the elements keep
// their original casing while the ordering ignores it.
