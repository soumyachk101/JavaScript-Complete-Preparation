/* =============================================================
   04-Conditionals / 05-switch-statement / Q16
   ============================================================= */

// ---- QUESTION ----
// Must a `case` label be a literal value, or can it be a computed expression
// like a variable or a calculation?

// ---- BEKKHA (Bangla) ----
// Case label jekono expression hote pare -> variable, calculation, function call.
// Switch cholar somoy proti case-er expression evaluate kore, tar por === milay.
// Important: case-gulo upor theke niche ek ek kore evaluate hoy, sob age noy.
// Tai case-e function call rakhle sei function-er side effect-o cholte pare.

// ---- CODE ----
const baseLimit = 100;
function getBonusLimit() {
  console.log("  getBonusLimit() call holo");
  return baseLimit * 3;
}

const requestedLimit = 300;
console.log("requestedLimit =", requestedLimit);

switch (requestedLimit) {
  case baseLimit:
    console.log("baseLimit case match korlo");
    break;
  case baseLimit * 2:
    console.log("baseLimit * 2 case match korlo");
    break;
  case getBonusLimit():
    console.log("getBonusLimit() case match korlo ->", requestedLimit);
    break;
  default:
    console.log("kono case match koreni");
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Case-e literal chhara variable ba calculation-o dewa jay.
// Case gulo upor theke niche ek ek kore evaluate hoy, tar por === compare.
