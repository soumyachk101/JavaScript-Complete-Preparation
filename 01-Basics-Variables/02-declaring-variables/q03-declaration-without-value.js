/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q03
   ============================================================= */

// ---- QUESTION ----
// If you declare a variable with let but do not give it a value, what does it
// hold?

// ---- BEKKHA (Bangla) ----
// Value na dile JavaScript nijei `undefined` bosay -- eta null noy, khali-o noy.
// Mane: "box ta ache, kintu bhitore kichu rakha hoy ni".
// Common bhul: undefined ke 0 ba "" bhebe neoa. undefined-er sathe onko korle
// NaN ase, ar string-e jorle "undefined" lekha uthe ase.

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

// ---- UTTOR (short answer) ----
// Value na dile variable-e undefined thake -- null ba 0 noy.
