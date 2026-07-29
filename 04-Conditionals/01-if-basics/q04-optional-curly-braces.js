/* =============================================================
   04-Conditionals / 01-if-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// Are curly braces required after an `if`? If a single statement works
// without them, why do experienced developers still always write them?

// ---- BEKKHA (Bangla) ----
// Curly brace optional, jodi if-er por MATRO EKTA statement thake.
// Brace chhara if sudhu tar por-er EK-TA statement-ke niye ney,
// line break ba indentation kono bhumika rakhe na.
// Tobu brace lekha uchit: pore aro ek line add korle bug hoy (Q05 dekho).
// Team codebase-e brace na dile review-e first comment ta oitai ashe.

// ---- CODE ----
const isLoggedIn = true;
const orderCount = 3;

if (isLoggedIn) console.log("Brace chhara ek line cholé");

if (isLoggedIn) {
  console.log("Brace diye ek line-o cholé, ar eta safe");
}

if (orderCount > 0)
  console.log("Next line-e likheo cholé, brace lage na");

console.log("Ei line if-er baire, sob somoy cholé");

// ---- OUTPUT ----
// Brace chhara ek line cholé
// Brace diye ek line-o cholé, ar eta safe
// Next line-e likheo cholé, brace lage na
// Ei line if-er baire, sob somoy cholé

// ---- UTTOR (short answer) ----
// Ek statement holé brace optional, kintu tobu sob somoy brace lekho.
// Karon pore ek line add korlei chup-chap bug dhuke jay.
