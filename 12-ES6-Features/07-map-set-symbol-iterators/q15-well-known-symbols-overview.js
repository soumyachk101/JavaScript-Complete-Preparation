/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q15
   ============================================================= */

// ---- QUESTION ----
// What are "well-known symbols" like Symbol.iterator and Symbol.toPrimitive,
// and why do for...in and JSON.stringify skip symbol-keyed properties?

// ---- EXPLANATION ----
// Well-known symbols are built-in symbols the language itself defines to
// hook into core behavior - Symbol.iterator lets an object define how it's
// looped over, Symbol.toPrimitive lets it control how it's converted to a
// number/string. Because symbol-keyed properties are meant for this kind of
// internal/meta usage rather than everyday data, most everyday reflection
// tools quietly skip them: Object.keys, for...in, and JSON.stringify only
// ever see string keys. To actually see symbol keys you need the dedicated
// Object.getOwnPropertySymbols.

// ---- CODE ----
console.log("typeof Symbol.iterator:", typeof Symbol.iterator);
console.log("typeof Symbol.toPrimitive:", typeof Symbol.toPrimitive);

const brandedIdSymbol = Symbol("brandId");
const productRecord = {
  name: "Keyboard",
  price: 2500,
  [brandedIdSymbol]: "brand-77",
};

console.log("Object.keys:", Object.keys(productRecord));

const stringKeysFromForIn = [];
for (const key in productRecord) {
  stringKeysFromForIn.push(key);
}
console.log("for...in keys:", stringKeysFromForIn);

console.log("JSON.stringify:", JSON.stringify(productRecord));

const symbolKeys = Object.getOwnPropertySymbols(productRecord);
console.log("Object.getOwnPropertySymbols:", symbolKeys);
console.log("value via that symbol:", productRecord[symbolKeys[0]]);

// ---- OUTPUT ----
// typeof Symbol.iterator: symbol
// typeof Symbol.toPrimitive: symbol
// Object.keys: [ 'name', 'price' ]
// for...in keys: [ 'name', 'price' ]
// JSON.stringify: {"name":"Keyboard","price":2500}
// Object.getOwnPropertySymbols: [ Symbol(brandId) ]
// value via that symbol: brand-77

// ---- ANSWER ----
// Symbol.iterator and Symbol.toPrimitive are built-in hooks the language
// itself reads; symbol-keyed properties in general are invisible to
// Object.keys, for...in, and JSON.stringify, and only show up through
// Object.getOwnPropertySymbols.
