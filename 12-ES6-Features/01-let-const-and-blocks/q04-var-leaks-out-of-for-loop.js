/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q04
   ============================================================= */

// ---- QUESTION ----
// Why is a for loop counter declared with var still readable after the loop
// finishes?

// ---- EXPLANATION ----
// The head of a for loop is part of the loop's own block, so a let counter is
// scoped to the loop and vanishes when the loop ends.
// A var counter is hoisted out to the enclosing function, so after the loop it
// still holds the value that finally failed the condition.
// That leftover name then collides with anything else called the same thing
// further down the function.
// ES6 let makes the counter private to the loop, which is what almost every
// loop actually wants.
// The trap is reusing the leaked counter by accident and reading a stale value.

// ---- CODE ----
const products = ["pen", "book", "lamp"];

for (var legacyIndex = 0; legacyIndex < products.length; legacyIndex++) {
  console.log("var loop step:", legacyIndex, products[legacyIndex]);
}
console.log("after the var loop, legacyIndex is:", legacyIndex);

for (let modernIndex = 0; modernIndex < products.length; modernIndex++) {
  console.log("let loop step:", modernIndex, products[modernIndex]);
}
try {
  console.log(modernIndex);
} catch (error) {
  console.log("after the let loop ->", error.constructor.name + ":", error.message);
}

// ---- OUTPUT ----
// var loop step: 0 pen
// var loop step: 1 book
// var loop step: 2 lamp
// after the var loop, legacyIndex is: 3
// let loop step: 0 pen
// let loop step: 1 book
// let loop step: 2 lamp
// after the let loop -> ReferenceError: modernIndex is not defined

// ---- ANSWER ----
// A var counter belongs to the whole function so it survives with its final
// value, while a let counter is scoped to the loop and is gone afterwards.
