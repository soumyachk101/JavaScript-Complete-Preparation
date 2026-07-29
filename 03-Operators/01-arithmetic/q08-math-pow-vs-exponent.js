/* =============================================================
   03-Operators / 01-arithmetic / Q08
   ============================================================= */

// ---- QUESTION ----
// Is ** identical to Math.pow, and why does -2 ** 2 throw a SyntaxError?

// ---- EXPLANATION ----
// For numeric values ** and Math.pow return exactly the same result, so prefer
// ** for readability. Math.pow still helps when you need a function reference
// to pass to map or reduce.
// One real difference: JavaScript FORBIDS an unparenthesised unary minus on the
// left of **, because -2 ** 2 is ambiguous (is it -(2**2) or (-2)**2?).
// Math.pow(-2, 2) has no such problem, and (-2) ** 2 is the explicit fix.

// ---- CODE ----
console.log("2 ** 8            :", 2 ** 8);
console.log("Math.pow(2, 8)    :", Math.pow(2, 8));
console.log("same result?      :", 2 ** 8 === Math.pow(2, 8));

// The unary minus problem.
console.log("(-2) ** 2         :", (-2) ** 2);
console.log("-(2 ** 2)         :", -(2 ** 2));
console.log("Math.pow(-2, 2)   :", Math.pow(-2, 2));

// "-2 ** 2" is a SyntaxError, so it can only be reached through eval.
try {
  eval("-2 ** 2");
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// Math.pow is still useful as a first-class function.
const exponentsToApply = [1, 2, 3, 4];
console.log("2 to each power   :", exponentsToApply.map((currentExponent) => Math.pow(2, currentExponent)));

// ---- OUTPUT ----
// PENDING

// ---- ANSWER ----
// ** and Math.pow give the same numbers, but a bare unary minus before ** is a
// SyntaxError - write (-2) ** 2.
