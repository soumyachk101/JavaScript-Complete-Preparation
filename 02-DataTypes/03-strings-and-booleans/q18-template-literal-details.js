/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q18
   ============================================================= */

// ---- QUESTION ----
// What can you put inside the ${ } of a template literal?

// ---- EXPLANATION ----
// Any EXPRESSION - a variable, arithmetic, a function call, a ternary, even a
// nested template literal. What you cannot put there is a statement like if or
// for, because those produce no value.
// Whatever the expression evaluates to is converted to a string automatically.

// ---- CODE ----
const userName = "Soumya";
const itemCount = 3;
const priceList = [100, 200, 300];

function calculateTotal(prices) {
  return prices.reduce((sum, price) => sum + price, 0);
}

console.log(`Hello ${userName}`);
console.log(`Next year count: ${itemCount + 1}`);
console.log(`Total: ${calculateTotal(priceList)}`);
console.log(`Status: ${itemCount > 0 ? "has items" : "empty"}`);
console.log(`Nested: ${`inner ${userName.toUpperCase()}`}`);
console.log(`Object converts too: ${{ a: 1 }}`);

// ---- OUTPUT ----
// Hello Soumya
// Next year count: 4
// Total: 600
// Status: has items
// Nested: inner SOUMYA
// Object converts too: [object Object]

// ---- ANSWER ----
// Any expression - variables, maths, function calls, ternaries, nested
// templates - but not statements like if or for.
