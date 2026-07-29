/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q18  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Predict the output of all four snippets before running the file:
//   1) reading a var before its declaration
//   2) reading a let before its declaration
//   3) a var declared inside an if, read after the if
//   4) a let shadowing an outer let inside a block

// ---- EXPLANATION ----
// Work through each one with the rules: var hoists as undefined, let sits in
// the TDZ, var ignores blocks, and a block-level let shadows without touching
// the outer value.
// Getting all four right means the scope model has clicked.

// ---- CODE ----
// 1) var before declaration
console.log("1)", typeof varBefore);
var varBefore = 1;

// 2) let before declaration
try {
  console.log(letBefore);
} catch (error) {
  console.log("2)", error.constructor.name);
}
let letBefore = 2;

// 3) var inside if, read after
if (true) {
  var leakedFromIf = "leaked";
}
console.log("3)", leakedFromIf);

// 4) shadowing
let statusLabel = "outer";
{
  let statusLabel = "inner";
}
console.log("4)", statusLabel);

// ---- OUTPUT ----
// 1) undefined
// 2) ReferenceError
// 3) leaked
// 4) outer

// ---- ANSWER ----
// undefined, ReferenceError, "leaked", "outer" - var hoists and leaks, let
// throws in the TDZ and shadows without changing the outer value.
