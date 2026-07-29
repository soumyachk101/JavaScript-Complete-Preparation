/* =============================================================
   09-Objects / 01-object-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// How is a Symbol key different from a normal string key?

// ---- EXPLANATION ----
// Symbol() gives a completely unique value every time, so two symbols are never equal.
// A Symbol key doesn't show up in Object.keys(), JSON.stringify, or for-in.
// That's why symbol keys are used to store "hidden" or internal metadata.
// To see them, you need Object.getOwnPropertySymbols().

// ---- CODE ----
const internalId = Symbol("internalId");

const productItem = {
  title: "Keyboard",
  price: 900,
};
productItem[internalId] = "SKU-77";

console.log("normal keys =", Object.keys(productItem));
console.log("what's in JSON =", JSON.stringify(productItem));
console.log("reading via symbol =", productItem[internalId]);
console.log("symbol list =", Object.getOwnPropertySymbols(productItem).length);
console.log("are two symbols the same? ->", Symbol("x") === Symbol("x"));

// ---- OUTPUT ----
// normal keys = [ 'title', 'price' ]
// what's in JSON = {"title":"Keyboard","price":900}
// reading via symbol = SKU-77
// symbol list = 1
// are two symbols the same? -> false

// ---- ANSWER ----
// A Symbol key is unique and stays hidden from normal listing/JSON, which makes it good for metadata.
