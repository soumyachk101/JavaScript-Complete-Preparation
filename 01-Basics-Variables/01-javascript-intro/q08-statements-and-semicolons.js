/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q08
   ============================================================= */

// ---- QUESTION ----
// What is a statement in JavaScript, and can you put more than one statement on
// a single line?

// ---- BEKKHA (Bangla) ----
// Statement holo ekta purno kaj -- jemon ekta variable banano ba ekta log kora.
// Ek line-e ekadhik statement lekha jay, kintu tokhon majhe semicolon LAGBEI.
// Alada line-e likhle JavaScript nijei semicolon dhore ney (ASI), tai tokhon
// optional. Tobu semicolon deoa-r obhyash rakha bhalo, karon kichu case-e
// ASI bhul jaygay semicolon boshiye dey.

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

// ---- UTTOR (short answer) ----
// Ek statement = ek kaj; ek line-e onek statement dile semicolon lagbei,
// alada line-e ASI kaj chaliye dey.
