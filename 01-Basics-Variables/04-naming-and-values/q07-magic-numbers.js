/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q07
   ============================================================= */

// ---- QUESTION ----
// What is a magic number and why should you name it?

// ---- EXPLANATION ----
// A magic number is a bare literal sitting in the middle of logic, like
// `if (userAge >= 18)` or `total * 0.18`, where the reader has to guess what
// it means.
// Naming it turns the guess into documentation and gives you one place to
// change it when the rule changes.

// ---- CODE ----
const userAge = 20;
const orderTotal = 1000;

// Magic numbers:
if (userAge >= 18) {
  console.log("magic version: allowed, but why 18?");
}
console.log("magic total:", orderTotal + orderTotal * 0.18);

// Named:
const LEGAL_ADULT_AGE = 18;
const GST_RATE = 0.18;

if (userAge >= LEGAL_ADULT_AGE) {
  console.log("named version: clearly an age check");
}
console.log("named total:", orderTotal + orderTotal * GST_RATE);

// ---- OUTPUT ----
// magic version: allowed, but why 18?
// magic total: 1180
// named version: clearly an age check
// named total: 1180

// ---- ANSWER ----
// An unexplained literal in the logic; name it as a constant so it documents
// itself and changes in one place.
