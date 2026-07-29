/* =============================================================
   04-Conditionals / 01-if-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the exact syntax of an `if` statement, and what kinds of things
// can you put inside the parentheses as the condition expression?

// ---- EXPLANATION ----
// Syntax: the `if` keyword, then parentheses, an expression inside the
// parentheses, then a block in curly braces. What's inside the parentheses
// is an expression - meaning something that evaluates to a value.
// A comparison (a > b), a variable (isMember), or a calculation
// (price + 300 > limit) can all be placed as the condition.
// JS first evaluates the expression, then converts it to a boolean to check it.

// ---- CODE ----
const totalPrice = 250;
const freeShippingLimit = 500;

console.log("totalPrice =", totalPrice);
console.log("Value of the condition expression:", totalPrice > freeShippingLimit);

if (totalPrice > freeShippingLimit) {
  console.log("This line won't print, 250 is never more than 500");
}

const isMember = true;
console.log("isMember =", isMember);

if (isMember) {
  console.log("Just a variable can be a condition too -> member discount");
}

console.log("A calculation is also a condition:", totalPrice + 300 > freeShippingLimit);

if (totalPrice + 300 > freeShippingLimit) {
  console.log("Adding 300 more gives free shipping");
}

// ---- OUTPUT ----
// totalPrice = 250
// Value of the condition expression: false
// isMember = true
// Just a variable can be a condition too -> member discount
// A calculation is also a condition: true
// Adding 300 more gives free shipping

// ---- ANSWER ----
// Syntax: if (expression) { block }. Any expression can go in the parentheses.
// JS evaluates the expression first, then judges it as a boolean.
