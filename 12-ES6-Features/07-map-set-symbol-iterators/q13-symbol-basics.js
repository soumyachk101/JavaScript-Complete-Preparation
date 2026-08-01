/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q13
   ============================================================= */

// ---- QUESTION ----
// What is a Symbol, and how can it be used as a non-colliding object
// property key?

// ---- EXPLANATION ----
// Symbol("description") creates a new primitive value of type "symbol" -
// the description is just a debugging label, it plays no part in equality
// or lookup. Because every symbol is its own unique value, using one as an
// object property key guarantees that key can never accidentally collide
// with a string key or another symbol, which is handy for adding metadata
// to an object without risking a name clash with regular properties.

// ---- CODE ----
const idSymbol = Symbol("unique id");
console.log("typeof idSymbol:", typeof idSymbol);
console.log("idSymbol.toString():", idSymbol.toString());
console.log("idSymbol.description:", idSymbol.description);

const userRecord = {
  name: "Priya",
  [idSymbol]: "user-8842",
};

console.log("access via symbol key:", userRecord[idSymbol]);
console.log("regular keys still work:", userRecord.name);
console.log("Object.keys sees only string keys:", Object.keys(userRecord));

// ---- OUTPUT ----
// typeof idSymbol: symbol
// idSymbol.toString(): Symbol(unique id)
// idSymbol.description: unique id
// access via symbol key: user-8842
// regular keys still work: Priya
// Object.keys sees only string keys: [ 'name' ]

// ---- ANSWER ----
// Symbol("label") makes a unique primitive; used as a computed property key
// ([symbol]: value) it can never collide with a string-named property.
