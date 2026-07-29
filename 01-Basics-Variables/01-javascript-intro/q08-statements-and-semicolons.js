/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q08
   ============================================================= */

// ---- QUESTION ----
// What is a statement in JavaScript, and can you put more than one statement on
// a single line?

// ---- EXPLANATION ----
// A statement is one complete action -- like creating a variable or writing
// a log. You can write more than one statement on a single line, but then
// a semicolon is REQUIRED between them. On separate lines, JavaScript
// inserts the semicolon itself (ASI), so it's optional there. Still, it's
// good practice to always add semicolons, because in some cases ASI puts
// the semicolon in the wrong place.

// ---- CODE ----
let itemCount = 2; let unitPrice = 50; let totalPrice = itemCount * unitPrice;
console.log("Three statements on one line gave totalPrice =", totalPrice);

let deliveryCharge = 30
let grandTotal = totalPrice + deliveryCharge
console.log("Without semicolons it still worked, grandTotal =", grandTotal);

const isEmptyStatementLegal = true;;
console.log("An extra semicolon is just an empty statement:", isEmptyStatementLegal);

// ---- OUTPUT ----
// Three statements on one line gave totalPrice = 100
// Without semicolons it still worked, grandTotal = 130
// An extra semicolon is just an empty statement: true

// ---- ANSWER ----
// One statement = one action; writing many statements on one line requires
// semicolons, while separate lines let ASI take care of it.
