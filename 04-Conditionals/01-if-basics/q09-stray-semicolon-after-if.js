/* =============================================================
   04-Conditionals / 01-if-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What does an accidental semicolon do in `if (isReady); { ... }`, and why
// does the block still run even when the condition is false?

// ---- BEKKHA (Bangla) ----
// if (isReady); likhle semicolon-ta i if-er body hoye jay - ekta khali statement.
// Tar por-er curly brace block ekhon if-er sathe juktoi noy, seta ekta
// alada standalone block, tai sob somoy cholé.
// Kono error ba warning ashe na, tai eta khuje ber kora kothin.
// Rule: if-er bracket-er por kokhono semicolon dio na.

// ---- CODE ----
const isReady = false;
console.log("isReady =", isReady);

if (isReady);
{
  console.log("BUG: ei block sob somoy cholé, if-er sathe jog nei");
}

if (isReady) {
  console.log("Ei line chhapbe na, karon isReady false");
}

console.log("Shesh line");

// ---- OUTPUT ----
// isReady = false
// BUG: ei block sob somoy cholé, if-er sathe jog nei
// Shesh line

// ---- UTTOR (short answer) ----
// if (...) er por semicolon dile empty statement i body hoye jay.
// Por-er block tokhon swadhin block, condition nirbisheshe cholé.
