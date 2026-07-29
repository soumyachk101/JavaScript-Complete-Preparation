/* =============================================================
   04-Conditionals / 05-switch-statement / Q18
   ============================================================= */

// ---- QUESTION ----
// What happens when you switch on NaN and one of the cases is also NaN?

// ---- BEKKHA (Bangla) ----
// NaN === NaN false, karon NaN nijer sathe-o soman noy.
// Switch === use kore, tai NaN kokhono case NaN-er sathe match korbe na.
// Result: sob somoy default cholé, ba kichhui cholé na.
// Fix: Number.isNaN(value) diye switch-er agei alada check koro.

// ---- CODE ----
const parsedPrice = Number("abc");
console.log("parsedPrice =", parsedPrice);
console.log("NaN === NaN ->", NaN === NaN);

switch (parsedPrice) {
  case NaN:
    console.log("NaN case match korlo");
    break;
  case 0:
    console.log("zero case match korlo");
    break;
  default:
    console.log("kono case match koreni -> default (NaN kokhono match kore na)");
}

// Right way: age NaN dhoro
if (Number.isNaN(parsedPrice)) {
  console.log("Number.isNaN() diye dhorlam -> input ta valid number noy");
} else {
  console.log("valid number:", parsedPrice);
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// NaN nijer sathe-o === noy, tai case NaN kokhono match kore na.
// Switch-er age Number.isNaN() diye check koro.
