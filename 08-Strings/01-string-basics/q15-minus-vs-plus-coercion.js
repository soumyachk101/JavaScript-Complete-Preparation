/* =============================================================
   08-Strings / 01-string-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does "5" - 2 give a number but "5" + 2 gives a string?

// ---- BEKKHA (Bangla) ----
// - operator-er ekta-i kaj, math; tai duita side-ke number banie neya hoy.
// + operator-er duita kaj ache, ar string peleyi seta concatenation bole dhore.
// Tai "5" - 2 -> 3 (number) kintu "5" + 2 -> "52" (string).
// Trap holo: form ba input theke asha value string thake, tai total ber
// korte giye "10" + 5 = "105" hoye jay. Age Number() diye convert koro.

// ---- CODE ----
const quantityFromInput = "5";

console.log('"5" - 2 ->', quantityFromInput - 2, "| typeof ->", typeof (quantityFromInput - 2));
console.log('"5" + 2 ->', quantityFromInput + 2, "| typeof ->", typeof (quantityFromInput + 2));
console.log('"5" * 2 ->', quantityFromInput * 2);
console.log('"5" / 2 ->', quantityFromInput / 2);
console.log('"abc" - 2 ->', "abc" - 2);
console.log("thik upay ->", Number(quantityFromInput) + 2);

// ---- OUTPUT ----
// "5" - 2 -> 3 | typeof -> number
// "5" + 2 -> 52 | typeof -> string
// "5" * 2 -> 10
// "5" / 2 -> 2.5
// "abc" - 2 -> NaN
// thik upay -> 7

// ---- UTTOR (short answer) ----
// - always number-e convert kore, kintu + string pele concatenation kore.
