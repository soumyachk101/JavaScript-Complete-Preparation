/* =============================================================
   12-ES6-Features / 04-destructuring / Q23
   ============================================================= */

// ---- QUESTION ----
// What does destructuring give you when looping over a Map with for-of?

// ---- EXPLANATION ----
// A Map is iterable, and each step of that iteration produces a [key, value]
// pair - the same two-element shape Object.entries produces for plain objects.
// Destructuring that pair in the loop header, for (const [key, value] of
// someMap), names both halves in one place, exactly as it did for
// Object.entries earlier.
// This is not really new Map API knowledge - it is the same [key, value] array
// pattern applied to a different iterable source, which is the whole point of
// destructuring being shape-based rather than type-based.
// The trap is forgetting a Map keeps insertion order and its keys can be any
// type, not just strings - so, unlike Object.entries, a numeric key destructures
// back out as a real number, not a string.

// ---- CODE ----
const inventoryByProductId = new Map([
  [101, "Notebook"],
  [102, "Pen"],
  [103, "Eraser"],
]);

// old way - grab each entry as a two-element array, index into it
console.log("old way:");
for (const entry of inventoryByProductId) {
  console.log(" ", entry[0], "->", entry[1]);
}

// new way - destructure the [key, value] pair straight in the loop header
console.log("new way:");
for (const [productId, productName] of inventoryByProductId) {
  console.log(" ", productId, "->", productName);
}

// Map keys keep their original type - here, real numbers, not strings
for (const [productId] of inventoryByProductId) {
  console.log("key type:", typeof productId, productId);
  break;
}

// the same pattern destructures a single entry pulled out with .entries()
const [firstProductId, firstProductName] = [...inventoryByProductId][0];
console.log("first entry destructured:", firstProductId, firstProductName);

// ---- OUTPUT ----
// old way:
//   101 -> Notebook
//   102 -> Pen
//   103 -> Eraser
// new way:
//   101 -> Notebook
//   102 -> Pen
//   103 -> Eraser
// key type: number 101
// first entry destructured: 101 Notebook

// ---- ANSWER ----
// A Map yields [key, value] pairs when iterated, so for (const [key, value] of
// someMap) unpacks both in the loop header, just like Object.entries - except
// Map keys keep their original type instead of being converted to strings.
