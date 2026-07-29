/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q04
   ============================================================= */

// ---- QUESTION ----
// In an `if / else if` chain, if two conditions are both true, which branch
// actually runs?

// ---- EXPLANATION ----
// In a chain, only the FIRST matching branch runs, the rest are skipped.
// Here score = 95, so both `score >= 90` and `score >= 80` are true.
// But `>= 90` comes first, so it runs, and the chain ends right there.
// To prove it, below we check the same condition again with separate `if`s.
// With separate ifs, both run; with a chain, only one runs.

// ---- CODE ----
const examScore = 95;
console.log("examScore =", examScore);

if (examScore >= 90) {
  console.log("Chain branch 1: grade A");
} else if (examScore >= 80) {
  console.log("Chain branch 2: grade B");
} else {
  console.log("Chain branch 3: grade C");
}

console.log("Are both conditions true:", examScore >= 90, examScore >= 80);

console.log("Now with separate ifs:");
if (examScore >= 90) {
  console.log("Separate if 1 ran");
}
if (examScore >= 80) {
  console.log("Separate if 2 ran");
}

// ---- OUTPUT ----
// examScore = 95
// Chain branch 1: grade A
// Are both conditions true: true true
// Now with separate ifs:
// Separate if 1 ran
// Separate if 2 ran

// ---- ANSWER ----
// In a chain, only the block of the first true condition runs, the rest are skipped.
// With separate ifs, each condition is checked independently.
