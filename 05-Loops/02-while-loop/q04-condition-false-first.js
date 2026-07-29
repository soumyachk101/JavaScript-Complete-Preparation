/* =============================================================
   05-Loops / 02-while-loop / Q04
   ============================================================= */

// ---- QUESTION ----
// If the while condition is false at the start, how many times does the body run?

// ---- BEKKHA (Bangla) ----
// Ek bar-o na. while age check kore, tarpor body chalay (pre-test loop).
// Eta-i do-while-er sathe main parthokko — do-while onto ek bar chalabei.

// ---- CODE ----
let itemCount = 0;
let processedCount = 0;

while (itemCount > 0) {
  processedCount++;
  itemCount--;
}

console.log("body chollo:", processedCount, "bar");

// ---- OUTPUT ----
// body chollo: 0 bar

// ---- UTTOR (short answer) ----
// Ek bar-o cholé na — while age condition check kore.
