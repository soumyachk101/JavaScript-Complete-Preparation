/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q10
   ============================================================= */

// ---- QUESTION ----
// Why does writing `18 <= userAge <= 60` NOT work as a range check in
// JavaScript, even though it never throws an error?

// ---- EXPLANATION ----
// In JS, comparison operators evaluate left to right, one at a time, not like math notation.
// `18 <= userAge <= 60` first becomes `(18 <= userAge)` -> a boolean (true/false).
// Then it becomes `true <= 60`, and here true is coerced to 1 -> `1 <= 60` -> true.
// So even if userAge is 5 or 500, the result is almost always true. The bug hides silently.
// Below, we print each step to prove this, and show the correct way at the end.

// ---- CODE ----
const userAge = 95;
console.log("userAge =", userAge);

const firstStep = 18 <= userAge;
console.log("Step 1 -> (18 <= userAge) =", firstStep);

const secondStep = firstStep <= 60;
console.log("Step 2 -> (firstStep <= 60) =", secondStep);

console.log("Number(true) =", Number(true), "Number(false) =", Number(false));

if (18 <= userAge <= 60) {
  console.log("BUG: the chained compare says age is in the 18-60 range");
} else {
  console.log("This else never runs");
}

const correctCheck = userAge >= 18 && userAge <= 60;
console.log("Correct check (using &&) =", correctCheck);

// ---- OUTPUT ----
// userAge = 95
// Step 1 -> (18 <= userAge) = true
// Step 2 -> (firstStep <= 60) = true
// Number(true) = 1 Number(false) = 0
// BUG: the chained compare says age is in the 18-60 range
// Correct check (using &&) = false

// ---- ANSWER ----
// `18 <= userAge <= 60` first produces a boolean, then coerces that boolean to a number.
// So the result is almost always true; the correct way is `userAge >= 18 && userAge <= 60`.
