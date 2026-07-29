/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you rewrite an `if / else if / else` chain as a nested ternary, and
// when should you go back to the `if` chain instead?

// ---- EXPLANATION ----
// Ternary form: `condition ? valueIfTrue : valueIfFalse`.
// To turn a chain into a ternary, put another ternary where the else would be.
// Two branches are fine as a ternary. Three or four branches become hard to read.
// A ternary is an EXPRESSION -- it produces a value, so it can be assigned directly to a const.
// if/else is a STATEMENT -- it doesn't produce a value, so you need to declare `let` first.

// ---- CODE ----
const examScore = 74;
console.log("examScore =", examScore);

let gradeFromChain;
if (examScore >= 90) {
  gradeFromChain = "A";
} else if (examScore >= 80) {
  gradeFromChain = "B";
} else if (examScore >= 70) {
  gradeFromChain = "C";
} else {
  gradeFromChain = "F";
}
console.log("if chain -> grade:", gradeFromChain);

const gradeFromTernary =
  examScore >= 90 ? "A" :
  examScore >= 80 ? "B" :
  examScore >= 70 ? "C" :
  "F";
console.log("ternary -> grade:", gradeFromTernary);

console.log("Are both the same:", gradeFromChain === gradeFromTernary);

const isPass = examScore >= 50 ? "pass" : "fail";
console.log("A simple ternary (2 branches) ->", isPass);

// ---- OUTPUT ----
// examScore = 74
// if chain -> grade: C
// ternary -> grade: C
// Are both the same: true
// A simple ternary (2 branches) -> pass

// ---- ANSWER ----
// To turn a chain into a ternary, chain another ternary where the else would go.
// A ternary is fine for two branches, beyond that it's better to go back to an if chain.
