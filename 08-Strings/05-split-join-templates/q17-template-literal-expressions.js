/* =============================================================
   08-Strings / 05-split-join-templates / Q17
   ============================================================= */

// ---- QUESTION ----
// What kinds of things can you put inside the ${ } of a template literal?

// ---- BEKKHA (Bangla) ----
// Backtick string-e ${ } er bhitore je kono EXPRESSION cholee - variable,
// mathematics, method call, even function call.
// Statement (if, for) chole na, karon segulo value return kore na.
// Final result-e sob kichhu String() diye convert hoye bose jay.

// ---- CODE ----
const itemPrice = 250;
const itemQuantity = 3;

function formatRupee(amount) {
  return "Rs " + amount.toFixed(2);
}

const billLine = `${itemQuantity} ta item, total ${formatRupee(itemPrice * itemQuantity)}`;

console.log("simple variable :", `price hocche ${itemPrice}`);
console.log("math bhitore    :", `total ${itemPrice * itemQuantity}`);
console.log("method call     :", `boro haate ${"soumya".toUpperCase()}`);
console.log("function call   :", billLine);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// ${ } er bhitore je kono expression cholee - variable, math, method ba function call.
