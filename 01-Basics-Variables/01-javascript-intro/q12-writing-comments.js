/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q12
   ============================================================= */

// ---- QUESTION ----
// What are the two comment styles in JavaScript, and what does the engine do
// with commented lines?

// ---- BEKKHA (Bangla) ----
// Duita style: // single line comment, ar slash-star ... star-slash multi line.
// Engine comment purota IGNORE kore -- ekhane jai likho, kono code chole na.
// Multi-line comment nest kora jay na (bhitore aro ekta star-slash dile
// prothom-tai comment sesh kore dey, tarpor SyntaxError).
// Comment ta lekho KENO ei code, KI kore ta noy -- code nijei ki bole dey.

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

// ---- UTTOR (short answer) ----
// // ek line-er jonno, slash-star block-er jonno; comment engine sompurno
// ignore kore ar nest kora jay na.
