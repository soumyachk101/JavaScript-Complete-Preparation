/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q13
   ============================================================= */

// ---- QUESTION ----
// How can commenting out one line help you find which line is causing a wrong
// result?

// ---- BEKKHA (Bangla) ----
// Debug korar sob theke purono trick: sondeho-r line-take comment kore dao,
// tarpor output palto ki na dekho. Palte gele oi line-i doshi.
// Ekhane duita calculation ache -- ekta thik, ekta bhul (tax duibar lagano).
// Ei bhabe ek ek kore line off kore asol bhul-ta ber kora jay.

// ---- CODE ----
const itemPrice = 200;
const taxRate = 0.18;

let wrongTotal = itemPrice + itemPrice * taxRate;
wrongTotal = wrongTotal + itemPrice * taxRate; // suspicious line: tax added twice

let correctTotal = itemPrice + itemPrice * taxRate;
// correctTotal = correctTotal + itemPrice * taxRate;  <- kept commented out

console.log("Wrong total (tax applied twice):", wrongTotal);
console.log("Correct total (tax applied once):", correctTotal);
console.log("Difference caused by that one line:", wrongTotal - correctTotal);

// ---- OUTPUT ----
// Wrong total (tax applied twice): 272
// Correct total (tax applied once): 236
// Difference caused by that one line: 36

// ---- UTTOR (short answer) ----
// Sondeho-r line comment kore output-er porbirton dekho -- palte gele oi
// line-i bug.
