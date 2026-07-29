/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q04
   ============================================================= */

// ---- QUESTION ----
// Can renaming and a default value be combined in one destructuring entry?

// ---- EXPLANATION ----
// Yes - the full form is "key: newName = fallback". Read it as: take this key,
// call it this, and if it is undefined use this instead.
// The default is attached to the NEW name, not the original key.
// Common trap: writing "key = fallback: newName" is a syntax error, and the
// default expression is evaluated lazily - only when the value is actually missing.

// ---- CODE ----
const orderRecord = { qty: 3, cur: "INR" };

const {
  qty: quantity = 1,
  cur: currencyCode = "USD",
  disc: discountPercent = 0,
} = orderRecord;

console.log("quantity:", quantity);
console.log("currencyCode:", currencyCode);
console.log("discountPercent (was missing):", discountPercent);

// The default expression runs only when needed.
function buildFallbackLabel() {
  console.log("fallback function actually ran");
  return "no-label";
}

const { lbl: presentLabel = buildFallbackLabel() } = { lbl: "gift-order" };
console.log("presentLabel:", presentLabel);

const { lbl: absentLabel = buildFallbackLabel() } = {};
console.log("absentLabel:", absentLabel);

// ---- OUTPUT ----
// quantity: 3
// currencyCode: INR
// discountPercent (was missing): 0
// presentLabel: gift-order
// fallback function actually ran
// absentLabel: no-label

// ---- ANSWER ----
// Yes, use "key: newName = fallback"; the default belongs to the new name and
// its expression is evaluated only when the value is undefined.
