/* =============================================================
   12-ES6-Features / 03-template-literals / Q05
   ============================================================= */

// ---- QUESTION ----
// What kinds of code can you put between the braces of a ${...} placeholder?

// ---- EXPLANATION ----
// A placeholder accepts any expression - something that evaluates to a value.
// Arithmetic, method calls, property chains, comparisons and the ternary
// operator all qualify, and the final value is converted to a string.
// Statements are not expressions, so if, for, while and a bare variable
// declaration are syntax errors inside a placeholder.
// The trap is cramming logic into the text; if the expression stops fitting on
// one comfortable line, compute it into a named variable first.

// ---- CODE ----
const basePrice = 200;
const taxRate = 0.18;
const isMember = true;
const tags = ["new", "sale"];

console.log(`arithmetic: ${basePrice * (1 + taxRate)}`);
console.log(`rounded   : ${(basePrice * (1 + taxRate)).toFixed(2)}`);
console.log(`method call: ${tags.join(", ").toUpperCase()}`);
console.log(`comparison : ${basePrice > 100}`);
console.log(`ternary    : ${isMember ? "member price" : "guest price"}`);

const discountedPrice = isMember ? basePrice * 0.9 : basePrice;
console.log(`named variable keeps it readable: ${discountedPrice.toFixed(2)}`);

// ---- OUTPUT ----
// arithmetic: 236
// rounded   : 236.00
// method call: NEW, SALE
// comparison : true
// ternary    : member price
// named variable keeps it readable: 180.00

// ---- ANSWER ----
// Any expression works - arithmetic, method calls, ternaries - but never a
// statement such as if or for.
