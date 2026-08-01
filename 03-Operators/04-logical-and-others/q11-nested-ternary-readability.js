/* =============================================================
   03-Operators / 04-logical-and-others / Q11
   ============================================================= */

// ---- QUESTION ----
// Why do nested ternaries hurt readability, and how should they be written?

// ---- EXPLANATION ----
// A ternary can be nested inside either branch to express more than two
// outcomes, but the result reads like a puzzle: without careful formatting it is
// hard to tell which condition maps to which value.
// The exact same logic written as if/else if/else, or as a lookup table for
// discrete cases, reads top-to-bottom without any guessing.
// If a nested ternary is unavoidable, put each branch on its own line and
// parenthesize the nested part so the grouping is visible at a glance.
// More than one level of nesting is a strong signal to switch to if/else.

// ---- CODE ----
function gradeLabel(score) {
  // Hard to scan: which branch belongs to which condition?
  return score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
}
console.log(gradeLabel(95));
console.log(gradeLabel(85));
console.log(gradeLabel(72));
console.log(gradeLabel(40));

// Same rule, formatted so the structure is visible.
function gradeLabelFormatted(score) {
  return score >= 90
    ? "A"
    : score >= 80
    ? "B"
    : score >= 70
    ? "C"
    : "F";
}
console.log(gradeLabelFormatted(85));

// The clearer equivalent for anything beyond one condition.
function gradeLabelReadable(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
}
console.log(gradeLabelReadable(85));
console.log("same result:", gradeLabel(85) === gradeLabelReadable(85));

// ---- OUTPUT ----
// A
// B
// C
// F
// B
// B
// same result: true

// ---- ANSWER ----
// Nested ternaries pack multiple conditions into one hard-to-scan expression;
// prefer if/else once there is more than one condition to express.
