/* =============================================================
   04-Conditionals / 01-if-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the exact syntax of an `if` statement, and what kinds of things
// can you put inside the parentheses as the condition expression?

// ---- BEKKHA (Bangla) ----
// Syntax: if keyword, tarpor bracket, bracket-er bhitore ekta expression,
// tarpor curly brace diye block. Bracket-er bhitor-ta ekta expression -
// mane ja evaluate hoye ekta value dey.
// Comparison (a > b), variable (isMember), ba calculation (price + 300 > limit)
// sob i condition hisebe boshano jay.
// JS prothome expression-ta evaluate kore, tarpor boolean-e convert kore dekhe.

// ---- CODE ----
const totalPrice = 250;
const freeShippingLimit = 500;

console.log("totalPrice =", totalPrice);
console.log("Condition expression-er value:", totalPrice > freeShippingLimit);

if (totalPrice > freeShippingLimit) {
  console.log("Ei line chhapbe na, 250 kokhono 500-er beshi noy");
}

const isMember = true;
console.log("isMember =", isMember);

if (isMember) {
  console.log("Sudhu variable-o condition hote pare -> member discount");
}

console.log("Calculation-o condition hoy:", totalPrice + 300 > freeShippingLimit);

if (totalPrice + 300 > freeShippingLimit) {
  console.log("Aro 300 taka add korle free shipping");
}

// ---- OUTPUT ----
// totalPrice = 250
// Condition expression-er value: false
// isMember = true
// Sudhu variable-o condition hote pare -> member discount
// Calculation-o condition hoy: true
// Aro 300 taka add korle free shipping

// ----  (short answer) ----
// Syntax: if (expression) { block }. Bracket-e je kono expression cholé.
// JS expression-ta age evaluate kore, tarpor boolean hisebe judge kore.
