/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between one `else if` chain and several
// separate `if` statements written one after another?

// ---- BEKKHA (Bangla) ----
// Chain: sob branch ekta group, prothom true branch cholé, tarpor chain sesh.
// Alada if: prottekta nijer moto kore check hoy, ekadhik block cholte pare.
// Discount example-e alada if hole discount barbar apply hoye bhul dam ase.
// Chain hole sudhu ek bar discount bose, seta-i thik behaviour.
// Rule: mutually exclusive case hole chain, independent check hole alada if.

// ---- CODE ----
const orderTotal = 5000;
console.log("orderTotal =", orderTotal);

let chainDiscount = 0;
if (orderTotal >= 5000) {
  chainDiscount = 20;
} else if (orderTotal >= 2000) {
  chainDiscount = 10;
} else if (orderTotal >= 1000) {
  chainDiscount = 5;
}
console.log("Chain diye discount percent:", chainDiscount);

let separateDiscount = 0;
if (orderTotal >= 5000) {
  separateDiscount = 20;
}
if (orderTotal >= 2000) {
  separateDiscount = 10;
}
if (orderTotal >= 1000) {
  separateDiscount = 5;
}
console.log("Alada if diye discount percent:", separateDiscount);

console.log("Alada if-e shesh matching if-ta age-r value overwrite kore diyeche");

// ---- OUTPUT ----
// orderTotal = 5000
// Chain diye discount percent: 20
// Alada if diye discount percent: 5
// Alada if-e shesh matching if-ta age-r value overwrite kore diyeche

// ---- UTTOR (short answer) ----
// Chain-e ekta branch cholé; alada if-e prottekta check hoy, ekadhik cholte pare.
// Mutually exclusive case-e sob somoy else if chain use koro.
