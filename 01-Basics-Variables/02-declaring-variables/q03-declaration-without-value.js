/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q03
   ============================================================= */

// ---- QUESTION ----
// If you declare a variable with let but do not give it a value, what does it
// hold?

// ---- EXPLANATION ----
// If you don't give a value, JavaScript itself sets `undefined` -- that's
// not null, and not empty either. It means: "the box exists, but nothing
// has been put inside it".
// Common mistake: assuming undefined is 0 or "". Doing math with undefined
// gives NaN, and joining it with a string shows up as "undefined".

// ---- CODE ----
let selectedPaymentMode;
let deliveryNote;

console.log("selectedPaymentMode =", selectedPaymentMode);
console.log("typeof selectedPaymentMode =", typeof selectedPaymentMode);
console.log("Is it null?", selectedPaymentMode === null);
console.log("Is it undefined?", selectedPaymentMode === undefined);

console.log("Doing maths with it:", selectedPaymentMode + 10);
console.log("Joining it to text:", "Note: " + deliveryNote);

selectedPaymentMode = "UPI";
console.log("After assigning:", selectedPaymentMode);

// ---- OUTPUT ----
// selectedPaymentMode = undefined
// typeof selectedPaymentMode = undefined
// Is it null? false
// Is it undefined? true
// Doing maths with it: NaN
// Joining it to text: Note: undefined
// After assigning: UPI

// ---- ANSWER ----
// Without a value, a variable holds undefined -- not null or 0.
