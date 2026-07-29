/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q07
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an arrow function with braces and one without?

// ---- EXPLANATION ----
// Without braces: n => n * 2 -> the value is automatically returned (implicit return).
// With braces: n => { n * 2 } -> this is now a body, so it needs an explicit "return".
// As soon as you add { }, the implicit return goes away - this is exactly where bugs happen.
// For a short transform, it's cleaner to not use braces at all.

// ---- CODE ----
const quantityList = [2, 4, 6];

const implicitReturn = quantityList.map((currentQuantity) => currentQuantity * 10);
const blockWithoutReturn = quantityList.map((currentQuantity) => { currentQuantity * 10; });
const blockWithReturn = quantityList.map((currentQuantity) => { return currentQuantity * 10; });

console.log("implicit return ->", implicitReturn);
console.log("brace but no return ->", blockWithoutReturn);
console.log("brace and return, both ->", blockWithReturn);

// ---- OUTPUT ----
// implicit return -> [ 20, 40, 60 ]
// brace but no return -> [ undefined, undefined, undefined ]
// brace and return, both -> [ 20, 40, 60 ]

// ---- ANSWER ----
// With braces you need an explicit return; without braces, the arrow returns the value itself.
