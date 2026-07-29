/* =============================================================
   06-Functions / 03-arrow-functions / Q03
   ============================================================= */

// ---- QUESTION ----
// When can you omit the parentheses around an arrow function's parameter?

// ---- BEKKHA (Bangla) ----
// Jodi exactly ekta simple parameter thake, tahole parentheses optional.
// `userName => ...` ar `(userName) => ...` duitai ek jinis.
// Kintu default value, rest param, ba destructuring thakle parentheses MUST.
// Common bug: duita param er khetre parens bad dile SyntaxError hoy.
// Team style guide onujayi onekei always parens rakhe -- eta safe habit.

// ---- CODE ----
const doubleAmount = amountValue => amountValue * 2;
const shoutLabel = (labelText) => labelText.toUpperCase();
const withDefaultTax = (taxRate = 5) => "tax rate is " + taxRate;
const firstItemOf = ([firstItem]) => firstItem;

console.log("no parens:", doubleAmount(21));
console.log("with parens:", shoutLabel("discount"));
console.log("default needs parens:", withDefaultTax());
console.log("destructuring needs parens:", firstItemOf(["pen", "book"]));

// ---- OUTPUT ----
// no parens: 42
// with parens: DISCOUNT
// default needs parens: tax rate is 5
// destructuring needs parens: pen

// ---- UTTOR (short answer) ----
// Ekta plain param hole parens baad deoa jay.
// Default, rest, ba destructuring hole parens obosshoi lagbe.
