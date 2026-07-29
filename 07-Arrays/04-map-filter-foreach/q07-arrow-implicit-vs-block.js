/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q07
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an arrow function with braces and one without?

// ---- BEKKHA (Bangla) ----
// Brace chhara arrow: n => n * 2 -> value ta automatic return hoy (implicit return).
// Brace dile: n => { n * 2 } -> eta ekta body, tai explicit "return" lagbe.
// Ek-ta { } bosano matroi implicit return chole jay - ei jaygay-i bug hoy.
// Chhoto transform hole brace na deoa-i porishkar.

// ---- CODE ----
const quantityList = [2, 4, 6];

const implicitReturn = quantityList.map((currentQuantity) => currentQuantity * 10);
const blockWithoutReturn = quantityList.map((currentQuantity) => { currentQuantity * 10; });
const blockWithReturn = quantityList.map((currentQuantity) => { return currentQuantity * 10; });

console.log("implicit return ->", implicitReturn);
console.log("brace kintu return nei ->", blockWithoutReturn);
console.log("brace ar return duitoi ->", blockWithReturn);

// ---- OUTPUT ----
// implicit return -> [ 20, 40, 60 ]
// brace kintu return nei -> [ undefined, undefined, undefined ]
// brace ar return duitoi -> [ 20, 40, 60 ]

// ---- UTTOR (short answer) ----
// Brace dile explicit return lagbe; brace chhara arrow nijei value return kore.
