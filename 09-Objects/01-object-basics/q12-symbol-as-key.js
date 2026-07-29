/* =============================================================
   09-Objects / 01-object-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// How is a Symbol key different from a normal string key?

// ---- BEKKHA (Bangla) ----
// Symbol() protibar ekdom unique value dey, tai duita symbol kokhono equal noy.
// Symbol key Object.keys(), JSON.stringify ba for-in kono tatei dekha jay na.
// Tai "hidden" ba internal metadata rakhar jonno symbol key use kora hoy.
// Dekhte hole Object.getOwnPropertySymbols() lagbe.

// ---- CODE ----
const internalId = Symbol("internalId");

const productItem = {
  title: "Keyboard",
  price: 900,
};
productItem[internalId] = "SKU-77";

console.log("normal keys =", Object.keys(productItem));
console.log("JSON-e ki ache =", JSON.stringify(productItem));
console.log("symbol diye pori =", productItem[internalId]);
console.log("symbol list =", Object.getOwnPropertySymbols(productItem).length);
console.log("duita symbol same? ->", Symbol("x") === Symbol("x"));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Symbol key unique ar normal listing/JSON-e lukono thake, tai metadata-r jonno bhalo.
