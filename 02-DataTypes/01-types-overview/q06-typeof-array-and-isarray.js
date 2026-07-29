/* =============================================================
   02-DataTypes / 01-types-overview / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you check whether a value is an array?

// ---- EXPLANATION ----
// Not with typeof - arrays are objects, so typeof [] returns "object", the
// same as typeof {}.
// Use Array.isArray(value). It is built for exactly this and works even
// across iframes or module boundaries where instanceof can fail.

// ---- CODE ----
const priceList = [100, 200];
const userProfile = { name: "Soumya" };

console.log("typeof array :", typeof priceList);
console.log("typeof object:", typeof userProfile);
console.log("typeof cannot tell them apart");

console.log("Array.isArray(priceList):", Array.isArray(priceList));
console.log("Array.isArray(userProfile):", Array.isArray(userProfile));

// ---- OUTPUT ----
// typeof array : object
// typeof object: object
// typeof cannot tell them apart
// Array.isArray(priceList): true
// Array.isArray(userProfile): false

// ---- ANSWER ----
// Use Array.isArray() - typeof reports "object" for both arrays and objects.
