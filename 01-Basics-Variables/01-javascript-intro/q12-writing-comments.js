/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q12
   ============================================================= */

// ---- QUESTION ----
// What are the two comment styles in JavaScript, and what does the engine do
// with commented lines?

// ---- EXPLANATION ----
// There are two styles: // for a single line comment, and slash-star ...
// star-slash for multiple lines. The engine completely IGNORES comments --
// whatever you write there, no code runs. Multi-line comments cannot be
// nested (if there's another star-slash inside, the first one already
// ends the comment, then you get a SyntaxError).
// Write comments explaining WHY this code exists, not WHAT it does -- the
// code itself already shows that.

// ---- CODE ----
// This single line comment is ignored by the engine.
const discountPercent = 10; // trailing comments are allowed too

/*
  This whole block is ignored.
  console.log("this never prints");
*/

const originalPrice = 500;
const finalPrice = originalPrice - (originalPrice * discountPercent) / 100;

console.log("Original price:", originalPrice);
console.log("Discount percent:", discountPercent);
console.log("Final price:", finalPrice);

try {
  eval("/* outer /* inner */ */ 1");
} catch (thrownError) {
  console.log("Nested block comment threw:", thrownError.name);
}

// ---- OUTPUT ----
// Original price: 500
// Discount percent: 10
// Final price: 450
// Nested block comment threw: SyntaxError

// ---- ANSWER ----
// // is for a single line, slash-star block for multiple lines; comments
// are completely ignored by the engine and cannot be nested.
