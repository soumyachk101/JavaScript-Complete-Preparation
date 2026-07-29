/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q05
   ============================================================= */

// ---- QUESTION ----
// Why do variable names matter so much, and what makes a good one?

// ---- EXPLANATION ----
// Code is read far more often than it is written. A name should say what the
// value IS, not what type it is: daysUntilExpiry beats d and beats numberVar.
// Booleans read best with an is/has/can prefix (isLoggedIn, hasDiscount), and
// arrays read best as plurals (userList, orderIds).
// A good name removes the need for a comment.

// ---- CODE ----
// Hard to read:
const d = 7;
const n = 1200;
const f = true;
console.log("unclear version:", d, n, f);

// Clear:
const daysUntilExpiry = 7;
const totalPriceInRupees = 1200;
const isPaymentComplete = true;
console.log("clear version:", daysUntilExpiry, totalPriceInRupees, isPaymentComplete);

if (isPaymentComplete && daysUntilExpiry > 0) {
  console.log("order is valid and paid");
}

// ---- OUTPUT ----
// unclear version: 7 1200 true
// clear version: 7 1200 true
// order is valid and paid

// ---- ANSWER ----
// Names should describe the value: is/has prefixes for booleans, plurals for
// collections, no single letters except loop counters.
