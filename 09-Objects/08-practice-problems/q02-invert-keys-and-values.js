/* =============================================================
   09-Objects / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Write a function that swaps the keys and values of an object.

// ---- EXPLANATION ----
// Object.entries() gives [key, value] pairs; reversing each pair and feeding
// the result to Object.fromEntries() rebuilds the inverted object.
// The trap is that object keys are always strings, so a numeric value like 21
// comes back as the key "21", not the number 21.
// Inverting is only safe when the values are unique and are strings or numbers.

// ---- CODE ----
function invertObject(sourceObject) {
  return Object.fromEntries(
    Object.entries(sourceObject).map(([currentKey, currentValue]) => [currentValue, currentKey])
  );
}

const countryCapitals = { india: "Delhi", france: "Paris", japan: "Tokyo" };
const scoreTable = { soumya: 21, rahul: 35 };

console.log("entries =", Object.entries(countryCapitals));
console.log("inverted capitals =", invertObject(countryCapitals));
console.log("inverted scores =", invertObject(scoreTable));
console.log("key type after inverting a number =", typeof Object.keys(invertObject(scoreTable))[0]);

// ---- OUTPUT ----
// entries = [ [ 'india', 'Delhi' ], [ 'france', 'Paris' ], [ 'japan', 'Tokyo' ] ]
// inverted capitals = { Delhi: 'india', Paris: 'france', Tokyo: 'japan' }
// inverted scores = { '21': 'soumya', '35': 'rahul' }
// key type after inverting a number = string

// ---- ANSWER ----
// Map each entry to a reversed pair and rebuild with Object.fromEntries; note every new key becomes a string.
