/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q10
   ============================================================= */

// ---- QUESTION ----
// Why does writing `18 <= userAge <= 60` NOT work as a range check in
// JavaScript, even though it never throws an error?

// ---- BEKKHA (Bangla) ----
// JS-e comparison operator bam theke dan-e ek ek kore cholé, math-er moto noy.
// `18 <= userAge <= 60` age hoy `(18 <= userAge)` -> ekta boolean (true/false).
// Tarpor hoy `true <= 60`, ekhane true coercion-e 1 hoye jay -> 1 <= 60 -> true.
// Tai userAge 5 holeo, 500 holeo result sob somoy true ase. Bug chup kore thake.
// Niche step by step print kore proman kortesi, ar shesh-e sothik way dekhachhi.

// ---- CODE ----
const userAge = 95;
console.log("userAge =", userAge);

const firstStep = 18 <= userAge;
console.log("Step 1 -> (18 <= userAge) =", firstStep);

const secondStep = firstStep <= 60;
console.log("Step 2 -> (firstStep <= 60) =", secondStep);

console.log("Number(true) =", Number(true), "Number(false) =", Number(false));

if (18 <= userAge <= 60) {
  console.log("BUG: chained compare bolche age 18-60 range-e ache");
} else {
  console.log("Ei else kokhono cholé na");
}

const correctCheck = userAge >= 18 && userAge <= 60;
console.log("Sothik check (&& diye) =", correctCheck);

// ---- OUTPUT ----
// userAge = 95
// Step 1 -> (18 <= userAge) = true
// Step 2 -> (firstStep <= 60) = true
// Number(true) = 1 Number(false) = 0
// BUG: chained compare bolche age 18-60 range-e ache
// Sothik check (&& diye) = false

// ---- UTTOR (short answer) ----
// `18 <= userAge <= 60` age boolean banay, tarpor boolean-ke number-e coerce kore.
// Tai result prai sob somoy true; sothik way holo `userAge >= 18 && userAge <= 60`.
