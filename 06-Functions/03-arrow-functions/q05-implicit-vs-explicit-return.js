/* =============================================================
   06-Functions / 03-arrow-functions / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an arrow function's implicit return and an explicit return with braces?

// ---- EXPLANATION ----
// Without braces in the body, it's an expression body -- the value returns automatically (implicit return).
// With braces `{}`, it's a block body -- if you don't write `return` yourself, undefined is returned.
// An arrow function can't mix implicit and explicit return at once.
// Common bug: writing `=> { value }` thinking the value returns, but actually undefined comes back.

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

// ---- ANSWER ----
// Without braces = auto return; with braces, you must write `return` yourself.
// Forgetting return with braces gives undefined as the result.
