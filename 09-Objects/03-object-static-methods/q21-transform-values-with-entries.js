/* =============================================================
   09-Objects / 03-object-static-methods / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you transform every value of an object while keeping the same keys?

// ---- EXPLANATION ----
// entries -> map -> fromEntries. Inside map, return [key, newValue].
// Since the key isn't changing, only the value, pass the key through unchanged.
// Forgetting to include the key would put an undefined key into the object.
// This is often called "mapValues" in other languages; JS has no built-in
// for it, so you write it yourself.

// ---- CODE ----
const priceInRupees = { pen: 20, book: 150, bag: 900 };

const priceWithGst = Object.fromEntries(
  Object.entries(priceInRupees).map(([itemName, price]) => [itemName, price * 1.18])
);
console.log("with GST =", priceWithGst);

const upperCaseKeys = Object.fromEntries(
  Object.entries(priceInRupees).map(([itemName, price]) => [itemName.toUpperCase(), price])
);
console.log("uppercase keys =", upperCaseKeys);

// ---- OUTPUT ----
// with GST = { pen: 23.599999999999998, book: 177, bag: 1062 }
// uppercase keys = { PEN: 20, BOOK: 150, BAG: 900 }

// ---- ANSWER ----
// entries -> map([k, v] -> [k, newV]) -> fromEntries transforms the values.
