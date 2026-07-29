/* =============================================================
   04-Conditionals / 01-if-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the classic missing-braces bug, where a second indented line
// after an `if` runs even when the condition is false?

// ---- BEKKHA (Bangla) ----
// Brace chhara if sudhu prothom statement-take control kore.
// Ditiyo line dekhte indented lagle-o setar sathe if-er kono somporko nei.
// JS indentation porena, tai second line SOB SOMOY cholé - eta silent bug.
// Niche hasCoupon false, tobu "discount 50 taka" line ta chhape.
// Solution ekta i: sob somoy curly brace lekho.

// ---- CODE ----
const hasCoupon = false;
console.log("hasCoupon =", hasCoupon);

// Bhul way: brace nei
if (hasCoupon)
  console.log("WRONG: coupon apply hoyeche");
  console.log("WRONG: discount 50 taka bad gelo");

// Thik way: brace ache
if (hasCoupon) {
  console.log("RIGHT: coupon apply hoyeche");
  console.log("RIGHT: discount 50 taka bad gelo");
}

console.log("Shesh line");

// ---- OUTPUT ----
// hasCoupon = false
// WRONG: discount 50 taka bad gelo
// Shesh line

// ---- UTTOR (short answer) ----
// Brace chhara if-er por-er ditiyo line if-er bhitore noy, tai sob somoy cholé.
// Indentation JS-er kachhe kichhu noy, brace i asol.
