/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q02
   ============================================================= */

// ---- QUESTION ----
// What does "block scope" mean for a plain pair of curly braces?

// ---- EXPLANATION ----
// A block is any pair of curly braces, even a bare one that belongs to no if,
// loop or function at all.
// A let or const declared inside that block exists only until the closing
// brace, so the name is gone afterwards.
// var completely ignores plain blocks: it attaches to the nearest function or
// to the module, so it survives the closing brace.
// ES6 introduced block scope so you can carve out a short-lived name without
// wrapping code in a function.
// The trap is assuming braces alone create a scope - they only do for let and
// const.

// ---- CODE ----
const shopName = "Corner Books";

{
  let discountLabel = "seasonal";
  const discountPercent = 15;
  console.log("inside the block:", discountLabel, discountPercent, shopName);

  var escapedFromBlock = "var ignores plain blocks";
}

console.log("after the block, var survives:", escapedFromBlock);

try {
  console.log(discountLabel);
} catch (error) {
  console.log("after the block, let is gone ->", error.constructor.name + ":", error.message);
}

try {
  console.log(discountPercent);
} catch (error) {
  console.log("after the block, const is gone ->", error.constructor.name + ":", error.message);
}

// ---- OUTPUT ----
// inside the block: seasonal 15 Corner Books
// after the block, var survives: var ignores plain blocks
// after the block, let is gone -> ReferenceError: discountLabel is not defined
// after the block, const is gone -> ReferenceError: discountPercent is not defined

// ---- ANSWER ----
// Any pair of braces is a block, and let and const live only inside it, while
// var leaks straight past the closing brace.
