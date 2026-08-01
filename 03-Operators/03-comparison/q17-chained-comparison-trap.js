/* =============================================================
   03-Operators / 03-comparison / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does 3 > 2 > 1 evaluate to false?

// ---- EXPLANATION ----
// JavaScript has no chained comparison. The operators are left-associative, so
// 3 > 2 > 1 groups as (3 > 2) > 1.
// (3 > 2) is the BOOLEAN true, and comparing a boolean with a number converts it
// to 1, so the expression becomes 1 > 1, which is false.
// Even worse, 1 < 2 < 3 is true - not because the chain works, but because
// (1 < 2) is true, which becomes 1, and 1 < 3 is true. The right answer for the
// wrong reason is the hardest bug to spot.
// Write range checks explicitly with &&.

// ---- CODE ----
console.log("3 > 2 > 1        :", 3 > 2 > 1);
console.log("(3 > 2) > 1      :", (3 > 2) > 1);
console.log("Number(true) > 1 :", Number(true) > 1);

console.log("1 < 2 < 3        :", 1 < 2 < 3);
console.log("3 < 2 < 1        :", 3 < 2 < 1);
console.log("(3 < 2) < 1      :", (3 < 2) < 1);

// Range check the wrong way and the right way.
function isTeenagerBuggy(userAge) {
  return 13 <= userAge <= 19;
}
function isTeenagerCorrect(userAge) {
  return userAge >= 13 && userAge <= 19;
}

for (const userAge of [10, 15, 30, 99]) {
  console.log(
    "age", String(userAge).padStart(2),
    "| buggy:", String(isTeenagerBuggy(userAge)).padEnd(5),
    "| correct:", isTeenagerCorrect(userAge)
  );
}

// ---- OUTPUT ----
// 3 > 2 > 1        : false
// (3 > 2) > 1      : false
// Number(true) > 1 : false
// 1 < 2 < 3        : true
// 3 < 2 < 1        : true
// (3 < 2) < 1      : true
// age 10 | buggy: true  | correct: false
// age 15 | buggy: true  | correct: true
// age 30 | buggy: true  | correct: false
// age 99 | buggy: true  | correct: false

// ---- ANSWER ----
// Comparisons chain left to right and produce a boolean that is then coerced to
// 0 or 1, so write range checks as "low <= value && value <= high".
