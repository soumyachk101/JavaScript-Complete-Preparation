/* =============================================================
   06-Functions / 03-arrow-functions / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an arrow function's implicit return and an explicit return with braces?

// ---- BEKKHA (Bangla) ----
// Body te braces na dile seta expression body -- value automatic return hoy (implicit return).
// Braces `{}` dile seta block body -- tumi nije `return` na likhle undefined return hobe.
// Ekta arrow e ek shathe implicit ar explicit duita rakha jay na.
// Common bug: `=> { value }` likhe bhaba je value return hobe, kintu ashole undefined ashe.

// ---- CODE ----
const implicitTotal = (itemPrice, itemCount) => itemPrice * itemCount;
const explicitTotal = (itemPrice, itemCount) => {
  return itemPrice * itemCount;
};
const brokenTotal = (itemPrice, itemCount) => {
  itemPrice * itemCount;
};

console.log("implicit return:", implicitTotal(50, 3));
console.log("explicit return:", explicitTotal(50, 3));
console.log("braces without return (bug):", brokenTotal(50, 3));

// ---- OUTPUT ----
// implicit return: 150
// explicit return: 150
// braces without return (bug): undefined

// ---- UTTOR (short answer) ----
// Braces chara = auto return, braces dile nijer hate `return` likhte hobe.
// Braces diye return bhule gele result undefined ashe.
