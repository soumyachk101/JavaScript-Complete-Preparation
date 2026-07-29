/* =============================================================
   08-Strings / 05-split-join-templates / Q17
   ============================================================= */

// ---- QUESTION ----
// What kinds of things can you put inside the ${ } of a template literal?

// ---- EXPLANATION ----
// Inside ${ } of a backtick string, any EXPRESSION works — a variable,
// math, a method call, even a function call.
// A statement (if, for) doesn't work, because those don't return a value.
// Everything in the final result gets converted with String().

// ---- CODE ----
const itemPrice = 250;
const itemQuantity = 3;

function formatRupee(amount) {
  return "Rs " + amount.toFixed(2);
}

const billLine = `${itemQuantity} items, total ${formatRupee(itemPrice * itemQuantity)}`;

console.log("simple variable :", `the price is ${itemPrice}`);
console.log("math inside    :", `total ${itemPrice * itemQuantity}`);
console.log("method call     :", `uppercase ${"soumya".toUpperCase()}`);
console.log("function call   :", billLine);

// ---- OUTPUT ----
// simple variable : the price is 250
// math inside    : total 750
// method call     : uppercase SOUMYA
// function call   : 3 items, total Rs 750.00

// ---- ANSWER ----
// Any expression works inside ${ } — a variable, math, a method or function call.
