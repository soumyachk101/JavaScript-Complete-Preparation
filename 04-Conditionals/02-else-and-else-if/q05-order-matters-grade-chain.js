/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q05
   ============================================================= */

// ---- QUESTION ----
// Why does putting the smallest condition first in a grade `else if` chain
// give the wrong grade for every student?

// ---- EXPLANATION ----
// Order is everything in a chain. If you write `score >= 50` first, then
// even a student scoring 95 falls into that branch, because 95 >= 50 is true.
// Result: everyone gets "Pass (D)", A/B/C never print.
// Correct rule: order from largest to smallest (>= 90, >= 80, >= 70, >= 50).
// Reversing this creates an unreachable branch, but JS gives no error.

// ---- CODE ----
const studentScore = 95;
console.log("studentScore =", studentScore);

console.log("--- WRONG ORDER (smallest to largest) ---");
if (studentScore >= 50) {
  console.log("Grade D (pass)");
} else if (studentScore >= 70) {
  console.log("Grade C");
} else if (studentScore >= 80) {
  console.log("Grade B");
} else if (studentScore >= 90) {
  console.log("Grade A");
} else {
  console.log("Fail");
}

console.log("--- RIGHT ORDER (largest to smallest) ---");
if (studentScore >= 90) {
  console.log("Grade A");
} else if (studentScore >= 80) {
  console.log("Grade B");
} else if (studentScore >= 70) {
  console.log("Grade C");
} else if (studentScore >= 50) {
  console.log("Grade D (pass)");
} else {
  console.log("Fail");
}

// ---- OUTPUT ----
// studentScore = 95
// --- WRONG ORDER (smallest to largest) ---
// Grade D (pass)
// --- RIGHT ORDER (largest to smallest) ---
// Grade A

// ---- ANSWER ----
// Putting the smaller condition first traps everyone there, the higher grades never appear.
// A numeric chain should always be written from largest to smallest.
